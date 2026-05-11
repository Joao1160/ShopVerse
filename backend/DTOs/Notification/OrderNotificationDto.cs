namespace VendorHub.DTOs.Notification
{
    public class OrderNotificationDto
    {
        public int OrderId { get; set; }
        public int CustomerId { get; set; }
        public decimal TotalAmount { get; set; }
        public DateTime OrderDate { get; set; }
        public List<NotificationItemDto> Items { get; set; } = new();
    }
}
