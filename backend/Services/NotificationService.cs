using Microsoft.AspNetCore.SignalR;
using System.Text.Json;
using VendorHub.Data;
using VendorHub.DTOs.Notification;
using VendorHub.Hubs;
using VendorHub.Models;

namespace VendorHub.Services
{
    public class NotificationService
    {
        private readonly IHubContext<NotificationHub> _hubContext;
        private readonly AppDbContext _context;

        public NotificationService(IHubContext<NotificationHub> hubContext, AppDbContext context)
        {
            _hubContext = hubContext;
            _context = context;
        }

        public async Task NotifyVendor(int vendorId, OrderNotificationDto notification)
        {
            var dbNotification = new Notification
            {
                UserId = vendorId,
                Payload = JsonSerializer.Serialize(notification),
                CreatedAt = DateTime.UtcNow
            };

            _context.Notifications.Add(dbNotification);
            await _context.SaveChangesAsync();


            var groupName = $"vendor-{vendorId}";
            await _hubContext
                .Clients
                .Group(groupName)
                .SendAsync("ReceiveOrderNotification", notification);
        }
    }
}
