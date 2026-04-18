using VendorHub.Models.Enums;

namespace VendorHub.DTOs.Auth
{
    public class AuthResponseDto
    {
        public int Id { get; set; }
        public string FullName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Role { get; set; } = string.Empty;
        public string Token { get; set; } = string.Empty;

        //public static implicit operator AuthResponseDto(AuthResponseDto v)
        //{
        //    throw new NotImplementedException();
        //}
        //public string TokenType { get; set; } = "Bearer";
    }
}
