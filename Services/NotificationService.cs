using Microsoft.AspNetCore.SignalR;
using VendorHub.DTOs.Notification;
using VendorHub.Hubs;

namespace VendorHub.Services
{
    public class NotificationService
    {
        private readonly IHubContext<NotificationHub> _hubContext;

        public NotificationService(IHubContext<NotificationHub> hubContext)
        {
            _hubContext = hubContext;
        }

        public async Task NotifyVendor(int vendorId, OrderNotificationDto notification)
        {
            var groupName = $"vendor-{vendorId}";
            await _hubContext
                .Clients
                .Group(groupName)
                .SendAsync("ReceiveOrderNotification", notification);
        }
    }
}
