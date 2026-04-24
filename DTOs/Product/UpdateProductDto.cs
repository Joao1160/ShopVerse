using System.ComponentModel.DataAnnotations;

namespace VendorHub.DTOs.Product
{
    public class UpdateProductDto
    {
        [Required]
        [MaxLength(150)]
        public string Name { get; set; } = string.Empty;

        [MaxLength(1000)]
        public string? Description { get; set; }

        [Required]
        [Range(0.01, 99999999.99)]
        public decimal Price { get; set; }

        [Required]
        [Range(0, int.MaxValue)]
        public int StockQuantity { get; set; }

        [Url]
        public string? ImageUrl { get; set; }

        [MaxLength(50)]
        public string? Category { get; set; }
    }
}
