using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using VendorHub.Data;
using VendorHub.DTOs.Analytics;
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace VendorHub.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Vendor")]
    public class VendorAnalyticsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public VendorAnalyticsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("summary")]
        public async Task<IActionResult> GetSummary()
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

            var myProducts = await _context.Products
                .Where(p => p.UserId == userId)
                .Select(p => p.Id)
                .ToListAsync();

            if (!myProducts.Any())
            {
                return Ok(new { 
                    message = "No products found for this vendor.", 
                    data = new SummaryDto
                    {
                        TotalSales = 0,
                        TotalOrders = 0,
                        TotalItemsSold = 0
                    } });
            }

            var myOrderItems = _context.OrderItems
                .Where(oi => myProducts.Contains(oi.ProductId));

            var totalSales = await myOrderItems
               .SumAsync(oi => oi.Quantity * oi.UnitPrice);
            var totalOrders = await myOrderItems
                .Select(oi => oi.OrderId)
                .Distinct()
                .CountAsync();

            var totalItemsSold = await myOrderItems
                .SumAsync(oi => oi.Quantity);

            var data = new SummaryDto
            {
                TotalSales = totalSales,
                TotalOrders = totalOrders,
                TotalItemsSold = totalItemsSold
            };

            return Ok(new
            {
                message = "Analytics summary",
                data
            });
        }


        [HttpGet("orders")]
        public async Task<IActionResult> GetOrders()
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

            var myProducts = await _context.Products
                .Where(p => p.UserId == userId)
                .Select(p => p.Id)
                .ToListAsync();

            if (!myProducts.Any())
            {
                return Ok(new
                {
                    message = "No products found for this vendor."
                });
            }

            var orders = await _context.Orders
                .Where(o => o.OrderItems.Any(oi => myProducts.Contains(oi.ProductId)))
                .Include(o => o.User)
                .Include(o=> o.OrderItems)
                .ThenInclude(o => o.Product)
                .ToListAsync();

            var result = orders.Select(o => new VendorOrderDto
            {
                OrderId = o.Id,
                OrderDate = o.OrderDate,
                CustomerName = o.User.FullName,
                Items = o.OrderItems
                    .Where(oi => myProducts.Contains(oi.ProductId))
                    .Select(oi => new VendorOrderItemDto
                    {
                        ProductName = oi.Product.Name,
                        Quantity = oi.Quantity,
                        UnitPrice = oi.UnitPrice,
                        Subtotal = oi.Quantity * oi.UnitPrice
                    })
                    .ToList(),
                VendorTotal = o.OrderItems
                    .Where(oi => myProducts.Contains(oi.ProductId))
                    .Sum(oi => oi.Quantity * oi.UnitPrice)
            }).ToList();

            return Ok(new { message = "Orders retrieved", data = result });
        }


        [HttpGet("best-products")]
        public async Task<IActionResult> GetBestProducts()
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

            var myProducts = await _context.Products
                .Where(p => p.UserId == userId)
                .Select(p => p.Id)
                .ToListAsync();

            if (!myProducts.Any())
            {
                return Ok(new
                {
                    message = "No products found for this vendor."
                });
            }

            var bestProducts = await _context.OrderItems
                .Where(oi => myProducts.Contains(oi.ProductId))
                .GroupBy(oi => new { oi.ProductId, oi.Product.Name })
                .Select(g => new BestProductDto
                {
                    ProductId = g.Key.ProductId,
                    ProductName = g.Key.Name,
                    QuantitySold = g.Sum(oi => oi.Quantity),
                    Revenue = g.Sum(oi => oi.Quantity * oi.UnitPrice)
                })
                .OrderByDescending(p => p.QuantitySold) 
                .ToListAsync();
            return Ok(new { message = "Best selling products", data = bestProducts });
        }


    }
}
