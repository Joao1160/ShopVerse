using System.ComponentModel.DataAnnotations;

namespace VendorHub.Models
{
    public class UserPermission
    {
        [Key]
        public int Id { get; set; }

        public int UserId { get; set; }
        public User User { get; set; } = null!;

        [MaxLength(100)]
        public string PermissionName { get; set; } = string.Empty;
    }
}