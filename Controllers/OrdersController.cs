using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using System.Security.Cryptography.Xml;
using VendorHub.Data;
using VendorHub.DTOs.Order;
using VendorHub.Models;

namespace VendorHub.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize] // Only logged-in users (Customers) can buy
    public class OrdersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public OrdersController(AppDbContext context)
        { 
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> CreateOrder([FromBody] CreateOrderDto createOrder)
        {
            var userClaims = User.FindFirstValue("UserId");

            if (userClaims == null) {
                return Unauthorized("User ID claim is missing.");
            }
            if (!int.TryParse(userClaims, out int userId)) {
                return Unauthorized("Invalid User ID.");
            }

            if (createOrder.Items == null || !createOrder.Items.Any()) {
                return BadRequest("Order must contain at least one item.");
            }

            using var transaction = await _context.Database.BeginTransactionAsync();

            try 
            {
                var orderItems = new List<OrderItem>();
                decimal totalAmount = 0;

                foreach (var item in createOrder.Items) 
                {
                    var product = await _context.Products.FindAsync(item.ProductId);
                    if (product == null)
                    {
                        await transaction.RollbackAsync();
                        return BadRequest(new { Message = $"Product With ID {item.ProductId} not found." });
                    }

                    if (product.StockQuantity < item.Quantity)
                    {
                        await transaction.RollbackAsync();
                        return BadRequest(new { Message = $"Not enough stock for product {product.Name} Available:{product.StockQuantity}" });
                    }

                    product.StockQuantity -= item.Quantity;

                    var orderItem = new OrderItem
                    {
                        ProductId = item.ProductId,
                        Quantity = item.Quantity,
                        UnitPrice = product.Price
                    };
                    orderItems.Add(orderItem);
                    totalAmount += (item.Quantity * product.Price);
                }

                if (!orderItems.Any())
                {
                    await transaction.RollbackAsync();
                    return BadRequest("Order must contain at least one valid item.");
                }

                var order = new Order
                {
                    UserId = userId,
                    TotalAmount = totalAmount,
                    OrderItems = orderItems
                };

                _context.Orders.Add(order);
                await _context.SaveChangesAsync();

                await transaction.CommitAsync();

                return Ok(new { message = "Order placed successfully", data = new { orderId = order.Id, totalAmount } });
            }
            catch (Exception ex) 
            {
                await transaction.RollbackAsync();
                return StatusCode(500, new { message = "An error occurred while processing your order.", error = ex.Message });
            }
        }

        [HttpGet("my-orders")]
        public async Task<IActionResult> GetMyOrders()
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

            var orders = await _context.Orders
                .Where(o => o.UserId == userId)
                .Include(o => o.OrderItems)
                .ThenInclude(oi => oi.Product)
                .Select(o => new
                {
                    o.Id,
                    o.OrderDate,
                    o.TotalAmount,
                    Items = o.OrderItems.Select(oi => new
                    {
                        oi.Product.Name,
                        oi.Quantity,
                        oi.UnitPrice,
                        Total = oi.Quantity * oi.UnitPrice
                    })
                })
                .ToListAsync();

            return Ok(orders);
        }

    }
}
