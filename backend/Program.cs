using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using System.IdentityModel.Tokens.Jwt;
using System.Text;
using VendorHub.Data;
using VendorHub.Hubs;
using VendorHub.Interfaces;
using VendorHub.Models.Enums;
using VendorHub.Services;

var builder = WebApplication.CreateBuilder(args);

// ============================================
// 1. Add Services to the Container
// ============================================

// Database
builder.Services.AddDbContext<AppDbContext>(options =>
options.UseMySql(builder.Configuration.GetConnectionString("DefaultConnection"),
        ServerVersion.AutoDetect(builder.Configuration.GetConnectionString("DefaultConnection"))));

// JWT Service
builder.Services.AddScoped<IJwtService, JwtService>();

// Notification Service
builder.Services.AddScoped<NotificationService>();

// SignalR
builder.Services.AddSignalR();


// Authentication
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = builder.Configuration["Jwt:Issuer"],
        ValidAudience = builder.Configuration["Jwt:Audience"],
        IssuerSigningKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]!)
        ),
        ClockSkew = TimeSpan.Zero
    };


    options.Events = new JwtBearerEvents
    {

        OnTokenValidated = async context =>
        {
            // Get Database context
            var dbContext = context.HttpContext.RequestServices.GetRequiredService<AppDbContext>();

            // Get the Token's unique ID (JTI)
            var jti = context.Principal?.FindFirst(JwtRegisteredClaimNames.Jti)?.Value;

            if (!string.IsNullOrEmpty(jti))
            {
                // Check if this JTI is in the revoked list
                var isRevoked = await dbContext.RevokedTokens
                    .AnyAsync(rt => rt.TokenId == jti);

                if (isRevoked)
                {
                    // Token is logged out, reject request immediately
                    context.Fail("This token has been revoked (Logged out).");
                }
            }


            var userIdClaim = context.Principal?.FindFirst("UserId")?.Value;
            if (!string.IsNullOrEmpty(userIdClaim))
            {
                // Parse User ID
                if (!int.TryParse(userIdClaim, out int userId))
                {
                    context.Fail("Invalid User ID in token.");
                    return;
                }

                var userStatus = await dbContext.Users
                .Where(u => u.Id == userId)
                .Select(u => new { u.IsActive, u.IsApproved, u.Role })
                .FirstOrDefaultAsync();

                if (userStatus == null)
                {
                    context.Fail("User not found.");
                    return;
                }

                if (!userStatus.IsActive)
                {
                    context.Fail("Your account has been deactivated.");
                    return;
                }

                if (userStatus.Role == UserRole.Vendor && !userStatus.IsApproved)
                {
                    context.Fail("Vendor account is not yet approved by Admin.");
                    return;
                }
            }

        },
        OnMessageReceived = context =>
        {
            var accessToken = context.Request.Query["access_token"];
            var path = context.HttpContext.Request.Path;

            if (!string.IsNullOrEmpty(accessToken)
                && path.StartsWithSegments("/hubs/notification"))
            {
                context.Token = accessToken;
            }

            return Task.CompletedTask;
        }
    };

});




// Authorization
builder.Services.AddAuthorization(options =>
{
    // 1. Define Policies for Vendor Actions
    options.AddPolicy("CanCreateProduct", policy =>
        policy.RequireClaim("Permission", VendorHub.Models.Constants.Permissions.CreateProduct));

    options.AddPolicy("CanUpdateProduct", policy =>
        policy.RequireClaim("Permission", VendorHub.Models.Constants.Permissions.UpdateProduct));

    options.AddPolicy("CanDeleteProduct", policy =>
        policy.RequireClaim("Permission", VendorHub.Models.Constants.Permissions.DeleteProduct));
});

// Controllers (with Enum string converter)
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.Converters.Add(new System.Text.Json.Serialization.JsonStringEnumConverter());
    });

builder.Services.AddEndpointsApiExplorer();

// Swagger (with JWT Support) 
builder.Services.AddSwaggerGen(c =>
{
    c.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Description = "Enter 'Bearer' [space] and then your token. \r\n\rExample: \"Bearer eyJhbGciOiJIUzI1...\"",
        In = ParameterLocation.Header,
        Type = SecuritySchemeType.ApiKey,
        Scheme = "Bearer"
    });

    c.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type = ReferenceType.SecurityScheme,
                    Id = "Bearer"
                }
            },
            Array.Empty<string>()
        }
    });
});

// <--- 1. ADDED CORS SERVICE HERE
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend",
        policy =>
        {
            policy.WithOrigins("http://localhost:3000")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

// ============================================
// 2. Build the App
// ============================================
var app = builder.Build();

// ============================================
// 3. Configure the HTTP Pipeline
// ============================================

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// ORDER MATTERS!
// <--- 2. ADDED CORS MIDDLEWARE HERE (Must be before Auth)
app.UseCors("AllowFrontend");

app.UseAuthentication();
app.UseAuthorization();


app.UseStaticFiles();

app.MapControllers();
// map singalr hub
app.MapHub<NotificationHub>("/hubs/notification");


// ============================================
// 4. Run the App
// ============================================

// <--- 3. ADDED AUTO MIGRATION HERE (Before app.Run)
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.Migrate();
}

app.Run();