    using VendorHub.Models.Enums;

    namespace VendorHub.DTOs.Product
    {
        public class ProductResponseDto
        {
            public int Id { get; set; }
            public string Name { get; set; } = string.Empty;
            public string? Description { get; set; }
            public decimal Price { get; set; }
            public int StockQuantity { get; set; }
            public string? ImageUrl { get; set; }
            public string? Category { get; set; }
            public int ViewCount { get; set; }

        // JsonStringEnumConverter (added in Program.cs) will turn this into "Pending"
        public ProductStatus Status { get; set; }

            public int UserId { get; set; }
            public DateTime CreatedAt { get; set; }
        }
    }
