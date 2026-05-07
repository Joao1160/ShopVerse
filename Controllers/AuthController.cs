using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.IdentityModel.Tokens.Jwt;
using VendorHub.Data;
using VendorHub.DTOs.Auth;
using VendorHub.Interfaces;
using VendorHub.Models;
using VendorHub.Models.Enums;

namespace VendorHub.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IJwtService _jwtService;

        public AuthController(AppDbContext context, IJwtService jwtService)
        {
            _context = context;
            _jwtService = jwtService;
        }

        // ============================================
        // POST: api/auth/register
        // ============================================
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterRequestDto request)
        {
            // Step 1: Check if email already exists
            var existingUser = await _context.Users
                .FirstOrDefaultAsync(u => u.Email == request.Email.ToLower());

            if (existingUser != null)
            {
                return BadRequest(new { message = "Email already registered" });
            }

            // Step 2: Create new user
            var user = new User
            {
                FullName = request.FullName.Trim(),
                Email = request.Email.ToLower().Trim(),
                PasswordHash = HashPassword(request.Password),
                Role = request.Role,
                CreatedAt = DateTime.UtcNow,

                IsActive = true,
                IsApproved = request.Role != UserRole.Vendor
            };

            // Step 3: Save to database
            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            // Step 4: Generate JWT token
            var token = _jwtService.GenerateToken(user);

            // Step 5: Return response
            var response = new AuthResponseDto
            {
                Id = user.Id,
                FullName = user.FullName,
                Email = user.Email,
                Role = user.Role.ToString(),
                Token = token
            };

            return CreatedAtAction(
                nameof(Register),
                new { id = user.Id },
                new { message = "Registration successful", data = response }
            );
        }

        // ============================================
        // POST: api/auth/login
        // ============================================
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequestDto request)
        {
            // Step 1: Find user by email
            var user = await _context.Users
                .FirstOrDefaultAsync(u => u.Email == request.Email.ToLower());

            // Step 2: Check if user exists
            if (user == null)
            {
                return Unauthorized(new { message = "Invalid email or password" });
            }

            // Step 3: Verify password
            bool isPasswordValid = VerifyPassword(request.Password, user.PasswordHash);

            if (!isPasswordValid)
            {
                return Unauthorized(new { message = "Invalid email or password" });
            }

            if (!user.IsActive)
            {
                return Unauthorized(new { message = "Account is deactivated. Contact support." });
            }

            if (user.Role == UserRole.Vendor && !user.IsApproved)
            {
                return Unauthorized(new { message = "Vendor account is pending admin approval." });
            }

            // Step 4: Generate JWT token
            var token = _jwtService.GenerateToken(user);

            // Step 5: Return response
            var response = new AuthResponseDto
            {
                Id = user.Id,
                FullName = user.FullName,
                Email = user.Email,
                Role = user.Role.ToString(),
                Token = token
            };

            return Ok(new { message = "Login successful", data = response });
        }

        // ============================================
        // Helper Methods
        // ============================================

        private string HashPassword(string password)
        {
            // BCrypt automatically generates a salt and includes it in the hash
            // The work factor (12) determines how slow the hash is (higher = more secure)
            return BCrypt.Net.BCrypt.HashPassword(password, workFactor: 12);
        }

        private bool VerifyPassword(string password, string passwordHash)
        {
            // BCrypt extracts the salt from the hash and uses it to verify
            return BCrypt.Net.BCrypt.Verify(password, passwordHash);
        }





        [HttpPost("logout")]
        [Authorize] // User must be logged in to logout
        public async Task<IActionResult> Logout()
        {
            // 1. Get the Token ID (JTI) from the current user's claims
            var jti = User.FindFirst(JwtRegisteredClaimNames.Jti)?.Value;

            if (string.IsNullOrEmpty(jti))
            {
                return BadRequest(new { message = "Invalid token structure." });
            }

            // 2. Check if this token is already revoked (prevents duplicates)
            var alreadyRevoked = await _context.RevokedTokens
                .AnyAsync(rt => rt.TokenId == jti);

            if (alreadyRevoked)
            {
                return Ok(new { message = "Token already revoked." });
            }

            // 3. Add to RevokedTokens table
            var revokedToken = new RevokedToken
            {
                TokenId = jti,
                RevokedAt = DateTime.UtcNow
            };

            _context.RevokedTokens.Add(revokedToken);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Logged out successfully. Token is now invalid." });
        }
    }    
}
