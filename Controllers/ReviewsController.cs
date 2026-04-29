using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using VendorHub.Data;
using VendorHub.DTOs.Review;
using VendorHub.Models;

namespace VendorHub.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class ReviewsController : ControllerBase
    {
        private readonly AppDbContext _context;
        
        public ReviewsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("product/{productId}")]
        public async Task<IActionResult> CreateReview(int productId, [FromBody] CreateReviewDto request)

        {
            var userClaims = User.FindFirstValue("UserId");

            if (userClaims == null)
            {
                return Unauthorized("User ID claim is missing.");
            }
            if (!int.TryParse(userClaims, out int userId))
            {
                return Unauthorized("Invalid User ID.");
            }

            var product = await _context.Products.FindAsync(productId);
            if (product == null)
                { return NotFound(new { message = "Product not found." }); }

            var existingReview = await _context.Reviews
               .AnyAsync(r => r.UserId == userId && r.ProductId == productId);

            if (existingReview)
                { return BadRequest(new { message = "You have already reviewed this product." }); }
            
            var review = new Review
            {
                UserId = userId,
                ProductId = productId,
                Rating = request.Rating,
                Comment = request.Comment
            };

            _context.Reviews.Add(review);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Review submitted successfully", data = review });
        }



        [HttpGet("product/{productId}")]
        [AllowAnonymous] 
        public async Task<IActionResult> GetProductReviews(int productId)
        {
            var reviews = await _context.Reviews
                .Where(r => r.ProductId == productId)
                .Include(r => r.User) 
                .OrderByDescending(r => r.CreatedAt)
                .Select(r => new
                {
                    r.Id,
                    r.Rating,
                    r.Comment,
                    r.CreatedAt,
                    ReviewerName = r.User.FullName,
                    ReviewerId = r.User.Id
                })
                .ToListAsync();

            return Ok(new { count = reviews.Count, data = reviews });
        }
    }
}
