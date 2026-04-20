using System.ComponentModel.DataAnnotations;

namespace VendorHub.DTOs.Admin
{
    public class AdminActionDto
    {
        [Required(ErrorMessage = "Action is required")]
        public string Action { get; set; } = string.Empty; // "approve", "reject", "activate", "deactivate"
    }
}
