using System.ComponentModel.DataAnnotations;

namespace VendorHub.Models
{
    public class RevokedToken
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(200)] // Holds the JTI (unique ID of the token)
        public string TokenId { get; set; } = string.Empty;

        public DateTime RevokedAt { get; set; } = DateTime.UtcNow;
    }
}