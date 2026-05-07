using System.ComponentModel.DataAnnotations;

namespace VendorHub.Models
{
    public class Notification
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public int UserId { get; set; } // The Vendor receiving the notification

        // The actual data (JSON string)
        // We store it as text so we don't need complex DB relationships
        public string Payload { get; set; } = string.Empty;

        public bool IsRead { get; set; } = false;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}