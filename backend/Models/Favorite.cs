using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace VendorHub.Models
{
    public class Favorite
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public int UserId { get; set; }
        [ForeignKey("UserId")]
        public User User { get; set; } = null!;

        [Required]
        public int productId { get; set; }
        [ForeignKey("productId")]
        public Product Product { get; set; } = null!;


        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
