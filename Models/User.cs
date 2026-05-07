using Microsoft.AspNetCore.Identity;
using System.ComponentModel.DataAnnotations;
using VendorHub.Models.Enums;

namespace VendorHub.Models
{
    public class User
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string FullName { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        [MaxLength(150)]
        public string Email { get; set; } = string.Empty;

        [Required]
        [MaxLength(255)]
        public string PasswordHash { get; set; } = string.Empty;

        [Required]
        public UserRole Role { get; set; } = UserRole.Customer;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime? UpdatedAt { get; set; }

        public bool IsActive { get; set; } = true;

        public bool IsApproved { get; set; } = false;

        public virtual ICollection<UserPermission> UserPermissions { get; set; } = new List<UserPermission>();

    }
}
