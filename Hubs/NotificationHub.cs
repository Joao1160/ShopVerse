using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using VendorHub.Data;



namespace VendorHub.Hubs
{
    [Authorize]
    public class NotificationHub : Hub
    {

        private readonly AppDbContext _context;

        
        public NotificationHub(AppDbContext context)
        {
            _context = context;
        }
        public override async Task OnConnectedAsync()
        {
            var userIdClaim = Context.User?.FindFirstValue("UserId");
            var roleClaim = Context.User?.FindFirst(ClaimTypes.Role);

            if (userIdClaim == null || roleClaim == null || !int.TryParse(userIdClaim, out int userId))
            {
                Context.Abort();
                return ;
            }

            if (roleClaim.Value == "Vendor")
            {
                var groupName = $"vendor-{userId}";
                await Groups.AddToGroupAsync(Context.ConnectionId, groupName);
            }
            
            
            if (roleClaim.Value == "Vendor")
            {
                var unreadNotifications = await _context.Notifications
                    .Where(n => n.UserId == userId && !n.IsRead)
                    .OrderByDescending(n => n.CreatedAt)
                    .ToListAsync();

                foreach (var notification in unreadNotifications)
                {
                    await Clients.Caller.SendAsync("ReceiveSync", notification);
                }
            }

            await base.OnConnectedAsync();

        }


        public override async Task OnDisconnectedAsync(Exception? exception)
        {
            // SignalR automatically removes connection from all groups
            // No manual cleanup needed
            await base.OnDisconnectedAsync(exception);
        }


    }
}
