using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using VendorHub.Models.Enums;

namespace VendorHub.Models
{
    public class Product
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(150)]
        public string Name { get; set; } = string.Empty;

        [MaxLength(1000)]
        public string? Description { get; set; }

        [Required]
        [Column(TypeName = "decimal(10,2)")] // Ensures accurate money format in MySQL
        public decimal Price { get; set; }

        [Required]
        public int StockQuantity { get; set; }

        [MaxLength(255)]
        public string? ImageUrl { get; set; }

        [Required]
        public ProductStatus Status { get; set; } = ProductStatus.Pending;

        [MaxLength(50)]
        public string? Category { get; set; }

        public int ViewCount { get; set; } = 0;

        // Foreign Key: Links product to the Vendor (User)
        [Required]
        public int UserId { get; set; }

        // Navigation Property
        [ForeignKey("UserId")]
        public User User { get; set; } = null!;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? UpdatedAt { get; set; }
    }
}
