using VendorHub.Models;

namespace VendorHub.Interfaces
{
    public interface IJwtService
    {
        string GenerateToken(User user);
    }
}
