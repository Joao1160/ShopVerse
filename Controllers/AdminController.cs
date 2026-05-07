using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using VendorHub.Data;
using VendorHub.DTOs.Admin;
using VendorHub.Models;
using VendorHub.Models.Constants;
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

        
        [HttpGet("products")]
        public async Task<IActionResult> GetAllProducts([FromQuery] string? status)
        {
            var query = _context.Products.AsQueryable();

            // FILTER LOGIC: If status is provided, filter by it
            if (!string.IsNullOrWhiteSpace(status))
            {
                // Matches "Pending", "Approved", "Rejected" (case-insensitive)
                if (Enum.TryParse<ProductStatus>(status, true, out var parsedStatus))
                {
                    query = query.Where(p => p.Status == parsedStatus);
                }
                else
                {
                    return BadRequest(new { message = "Invalid status. Use: Pending, Approved, or Rejected" });
                }
            }

            var products = await query
                .Include(p => p.User) // We want to see the Vendor's name!
                .OrderByDescending(p => p.CreatedAt)
                .Select(p => new
                {
                    p.Id,
                    p.Name,
                    p.Price,
                    p.StockQuantity,
                    Status = p.Status.ToString(),
                    VendorName = p.User.FullName,
                    VendorEmail = p.User.Email,
                    p.CreatedAt
                })
                .ToListAsync();

            return Ok(new { message = "Products retrieved", data = products });
        }


        [HttpPut("products/{id}/status")]
        public async Task<IActionResult> UpdateProductStatus(int id, [FromBody] AdminActionDto request)
        {
            var product = await _context.Products.FindAsync(id);

            if (product == null)
                return NotFound(new { message = "Product not found" });

            
            if (product.Status != ProductStatus.Pending)
            {
                return BadRequest(new { message = $"Product is already {product.Status}. You can only modify pending products." });
            }

            if (request.Action.ToLower() == "approve")
            {
                product.Status = ProductStatus.Approved;
                product.UpdatedAt = DateTime.UtcNow;
            }
            else if (request.Action.ToLower() == "reject")
            {
                product.Status = ProductStatus.Rejected;
                product.UpdatedAt = DateTime.UtcNow;
            }
            else
            {
                return BadRequest(new { message = "Invalid action. Use 'approve' or 'reject'." });
            }

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = $"Product '{product.Name}' has been {request.Action.ToLower()}d.",
                newStatus = product.Status.ToString()
            });
        }




        // permission control 
        [HttpPost("users/{id}/permissions")]
        public async Task<IActionResult> GrantPermission(int id, [FromBody] string permissionName)
        {
            // 1. Validate User
            var user = await _context.Users.FindAsync(id);
            
            if (user == null) return NotFound(new { message = "User not found" });
            if (user.Role == UserRole.Vendor) return NotFound(new { message = "User not Vendor" });

            // 2. Validate Permission Name (Optional safety check)
            var validPermissions = new[] {
        Permissions.CreateProduct,
        Permissions.UpdateProduct,
        Permissions.DeleteProduct
            };

            if (!validPermissions.Contains(permissionName))
                return BadRequest(new { message = "Invalid permission name." });

            // 3. Check if already exists
            var existing = await _context.UserPermissions
                .FirstOrDefaultAsync(up => up.UserId == id && up.PermissionName == permissionName);

            if (existing != null)
                return BadRequest(new { message = "User already has this permission." });

            // 4. Grant Permission
            _context.UserPermissions.Add(new UserPermission
            {
                UserId = id,
                PermissionName = permissionName
            });

            await _context.SaveChangesAsync();

            return Ok(new { message = $"Permission '{permissionName}' granted to {user.FullName}" });
        }

        [HttpDelete("users/{id}/permissions/{permissionName}")]
        public async Task<IActionResult> RevokePermission(int id, string permissionName)
        {
            var userPermission = await _context.UserPermissions
                .FirstOrDefaultAsync(up => up.UserId == id && up.PermissionName == permissionName);

            if (userPermission == null)
                return NotFound(new { message = "Permission not found for this user." });

            _context.UserPermissions.Remove(userPermission);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Permission revoked successfully." });
        }

    }
}
