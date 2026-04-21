using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using VendorHub.Data;
using VendorHub.DTOs.Admin;
using VendorHub.Models;
using VendorHub.Models.Enums;

namespace VendorHub.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Admin")]
    public class AdminController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AdminController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("users")]
        public async Task<IActionResult> GetAllUsers()
        {
            var adminId = User.FindFirstValue("UserId");
            var adminName = User.FindFirstValue(ClaimTypes.Name);
            var adminRole = User.FindFirstValue(ClaimTypes.Role);

            Console.WriteLine($"Admin {adminName} (ID: {adminId}) is viewing all users.");

            var users = await _context.Users.ToListAsync();
            return Ok(new { message = "Users retrieved successfully", data = users });
        }


        [HttpGet("vendors/pending")]
        public async Task<IActionResult> GetPendingVendors() 
        {
            var pendingVendors = await _context.Users.
                Where(u => u.Role == UserRole.Vendor && u.IsActive && !u.IsApproved).
                ToListAsync();
            return Ok(new { message = "Users retrieved successfully", data = pendingVendors });

        }

        [HttpPut("users/{id}/approval")]
        public async Task<IActionResult> UpdateVendorApproval(int id, [FromBody] AdminActionDto request)
        {
            var user = await _context.Users.FindAsync(id);

            if (user == null)
                return NotFound(new { message = "User not found" });

            if (user.Role != UserRole.Vendor)
                return BadRequest(new { message = "Only vendor accounts can be approved/rejected." });

            // Prevent changing if already processed (optional business logic)
            if (user.IsApproved)
                return BadRequest(new { message = "Vendor is already approved." });

            // Perform action based on DTO
            if (request.Action.ToLower() == "approve")
            {
                user.IsApproved = true;
                user.UpdatedAt = DateTime.UtcNow;
            }
            else if (request.Action.ToLower() == "reject")
            {
                // Rejecting means deactivating the account
                user.IsActive = false;
                user.UpdatedAt = DateTime.UtcNow;
            }
            else
            {
                return BadRequest(new { message = "Invalid action. Use 'approve' or 'reject'." });
            }

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = $"Vendor has been {request.Action.ToLower()}d.",
                userId = user.Id
            });
        }

        [HttpPut("users/{id}/status")]
        public async Task<IActionResult> UpdateUserStatus(int id, [FromBody] AdminActionDto request)
        {
            var user = await _context.Users.FindAsync(id);

            if (user == null)
                return NotFound(new { message = "User not found" });

            // SECURITY CHECK: Prevent admin from deactivating themselves!
            var currentAdminId = User.FindFirstValue("UserId");
            if (user.Id.ToString() == currentAdminId)
            {
                return BadRequest(new { message = "You cannot deactivate your own account." });
            }

            if (request.Action.ToLower() == "activate")
            {
                user.IsActive = true;
                user.UpdatedAt = DateTime.UtcNow;
            }
            else if (request.Action.ToLower() == "deactivate")
            {
                user.IsActive = false;
                user.UpdatedAt = DateTime.UtcNow;
            }
            else
            {
                return BadRequest(new { message = "Invalid action. Use 'activate' or 'deactivate'." });
            }

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = $"User account has been {request.Action.ToLower()}d.",
                userId = user.Id
            });
        }

    }
}
