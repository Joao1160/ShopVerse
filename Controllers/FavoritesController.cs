using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using VendorHub.Data;
using VendorHub.DTOs.Favorites;
using VendorHub.DTOs.Product;
using VendorHub.Models;

namespace VendorHub.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize] // Only logged-in users (Customers) can manage favorites
    public class FavoritesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public FavoritesController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetMyFavorite()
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

            var favorites = await _context.Favorites
                .Where(f => f.UserId == userId)
                .Include(f => f.Product)
                .ThenInclude(p => p.User)
                .Select(f => new FavoritesResponseDto
                {
                    Id = f.Product.Id,
                    Name = f.Product.Name,
                    Description = f.Product.Description,
                    Price = f.Product.Price,
                    StockQuantity = f.Product.StockQuantity,
                    ImageUrl = f.Product.ImageUrl,
                    Category = f.Product.Category,
                    UserId = f.Product.UserId,
                    CreatedAt = f.Product.CreatedAt

                }).ToListAsync();


            return Ok(new { message = "Your favorites retrieved", data = favorites });
        }


        [HttpPost("{productId}")]
        public async Task<IActionResult> AddToFavorites(int productId) 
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
            {
                return NotFound(new { message = "Product not Found" });
            }

            var existingFavorite = await _context.Favorites
                .FirstOrDefaultAsync(f => f.UserId == userId && f.productId == productId);
            
            if (existingFavorite != null)
            {
                return BadRequest(new { message = "Product is exist" });
            }

            var favorite = new Favorite
            {
                productId = productId,
                UserId= userId
            };

            _context.Favorites.Add(favorite);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Added to Favorites"});
        }


        [HttpDelete("{productId}")]
        public async Task<IActionResult> RemoveFromFavorites(int productId) 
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


            var favorite = await _context.Favorites
                .FirstOrDefaultAsync(f => f.UserId == userId && f.productId == productId);

            if (favorite == null)
            {
                return NotFound(new { message = "Favorite not found." });
            }

            _context.Favorites.Remove(favorite);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Removed from favorites" });
        }

    }
}
