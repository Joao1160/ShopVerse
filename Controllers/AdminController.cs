using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using VendorHub.Data;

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
        }
}
