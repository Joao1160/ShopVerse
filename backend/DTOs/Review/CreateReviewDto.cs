using System.ComponentModel.DataAnnotations;

namespace VendorHub.DTOs.Review
{
    public class CreateReviewDto
    {
        [Required]
        [Range(1, 5, ErrorMessage = "Rating must be between 1 and 5")]
        public int Rating { get; set; }

        [MaxLength(5000)]
        public string? Comment { get; set; }
    }
}
