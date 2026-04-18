using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using VendorHub.Interfaces;
using VendorHub.Models;

namespace VendorHub.Services
{
    public class JwtService : IJwtService
    {
        private readonly IConfiguration _configuration;

        public JwtService(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public string GenerateToken(User user)
        {
            // Step 1: Read settings from appsettings.json
            var key = _configuration["Jwt:Key"];
            var issuer = _configuration["Jwt:Issuer"];
            var audience = _configuration["Jwt:Audience"];
            var expirationMinutes = int.Parse(_configuration["Jwt:ExpirationInMinutes"] ?? "60");

            // Step 2: Create the security key (converts string to bytes)
            var securityKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(key));

            // Step 3: Create signing credentials (algorithm + key)
            var credentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);

            // Step 4: Define claims (data inside the token)
            var claims = new[]
            {
                // Standard claims
                new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
                new Claim(JwtRegisteredClaimNames.Email, user.Email),
                new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString()), // Unique token ID

                // Custom claims
                new Claim(ClaimTypes.Name, user.FullName),
                new Claim(ClaimTypes.Role, user.Role.ToString()),
                new Claim("UserId", user.Id.ToString())
            };

            // Step 5: Create the token
            var token = new JwtSecurityToken(
                issuer: issuer,
                audience: audience,
                claims: claims,
                expires: DateTime.UtcNow.AddMinutes(expirationMinutes),
                signingCredentials: credentials
            );

            // Step 6: Convert token to string
            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}
