using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using VendorHub.Data;
using VendorHub.DTOs.Product;
using VendorHub.Models;
using VendorHub.Models.Enums;

namespace VendorHub.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Vendor")]
    public class ProductsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ProductsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("my-products")]
        public async Task<IActionResult> GetMyProducts()
        {
            // 1. Get UserId from JWT token (STRING format)
            var userIdClaim = User.FindFirstValue("UserId");

            if (userIdClaim == null)
                return Unauthorized(new { message = "Invalid token." });

            // 2. Parse to int
            var userId = int.Parse(userIdClaim);

            // 3. Fetch ONLY this vendor's products
            var products = await _context.Products
                .Where(p => p.UserId == userId)
                .Select(p => new ProductResponseDto
                {
                    Id = p.Id,
                    Name = p.Name,
                    Description = p.Description,
                    Price = p.Price,
                    StockQuantity = p.StockQuantity,
                    ImageUrl = p.ImageUrl,
                    Status = p.Status,
                    UserId = p.UserId,
                    CreatedAt = p.CreatedAt
                })
                .ToListAsync();

            return Ok(new { message = "Your products retrieved", data = products });
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetProductById(int id)
        {
                var userIdClaim = User.FindFirstValue("UserId");

                if (userIdClaim == null)
                    return Unauthorized(new { message = "Invalid token." });

                // 2. Parse to int
                var userId = int.Parse(userIdClaim);

            var product = await _context.Products
                .FirstOrDefaultAsync(p => p.Id == id && p.UserId == userId);
            if (product == null)
                return NotFound(new { message = "Product not found." });

            return Ok(new { message = "Product retrieved", data = product });
        }

        [HttpPost]
        public async Task<IActionResult> CreateProduct([FromBody] CreateProductDto request)
        {
            var userIdClaim = User.FindFirstValue("UserId");

            if (userIdClaim == null)
                return Unauthorized(new { message = "Invalid token." });

            
            var userId = int.Parse(userIdClaim);

            
            var product = new Product
            {
                Name = request.Name,
                Description = request.Description,
                Price = request.Price,
                StockQuantity = request.StockQuantity,
                ImageUrl = request.ImageUrl,
                Status = ProductStatus.Pending, 
                UserId = userId                 
            };

            
            _context.Products.Add(product);
            await _context.SaveChangesAsync();

            
            return CreatedAtAction(
                nameof(GetProductById),
                new { id = product.Id },
                new { message = "Product created successfully. It is pending admin approval.", data =product }
            );
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateProduct(int id, [FromBody] UpdateProductDto request)
        {
            var userIdClaim = User.FindFirstValue("UserId");

            if (userIdClaim == null)
                return Unauthorized(new { message = "Invalid token." });


            var userId = int.Parse(userIdClaim);


            var product = await _context.Products
                .FirstOrDefaultAsync(p => p.Id == id && p.UserId == userId);

            if (product == null)
                return NotFound(new { message = "Product not found or you don't own it." });

           
            product.Name = request.Name;
            product.Description = request.Description;
            product.Price = request.Price;
            product.StockQuantity = request.StockQuantity;
            product.ImageUrl = request.ImageUrl;
            product.UpdatedAt = DateTime.UtcNow;

            if (product.Status == ProductStatus.Approved)
            {
                product.Status = ProductStatus.Pending;
            }

            
            await _context.SaveChangesAsync();

            return Ok(new { message = "Product updated successfully", data = product });
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProduct(int id)
        {
            var userIdClaim = User.FindFirstValue("UserId");

            if (userIdClaim == null)
                return Unauthorized(new { message = "Invalid token." });


            var userId = int.Parse(userIdClaim);

            var product = await _context.Products
                .FirstOrDefaultAsync(p => p.Id == id && p.UserId == userId);

            if (product == null)
                return NotFound(new { message = "Product not found or you don't own it." });

            _context.Products.Remove(product);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Product deleted successfully" });
        }


        [HttpGet("browse")]
        [AllowAnonymous] 
        public async Task<IActionResult> BrowseProducts()
        {
            var products = await _context.Products
                .Where(p => p.Status == ProductStatus.Approved) 
                .Include(p => p.User) 
                .OrderByDescending(p => p.CreatedAt)
                .Select(p => new
                {
                    p.Id,
                    p.Name,
                    p.Description,
                    p.Price,
                    p.StockQuantity,
                    p.ImageUrl,
                    VendorName = p.User.FullName 
                })
                .ToListAsync();

            return Ok(new { message = "Available products", data = products });
        }
    }
}
