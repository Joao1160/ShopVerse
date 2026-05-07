using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.SignalR;
using System.Security.Claims;



namespace VendorHub.Hubs
{
    [Authorize]
    public class NotificationHub : Hub
    {
        public override async Task OnConnectedAsync()
        {
            var userIdClaim = Context.User?.FindFirstValue("UserId");
            var roleClaim = Context.User?.FindFirst(ClaimTypes.Role);

            if (userIdClaim == null || roleClaim == null)
            {
                Context.Abort();
                return ;
            }
            if (!int.TryParse(userIdClaim, out int userId))
            {
                Context.Abort();
                return;
            }

            if (roleClaim.Value == "Vendor")
            {
                var groupName = $"vendor-{userId}";
                await Groups.AddToGroupAsync(Context.ConnectionId, groupName);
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
