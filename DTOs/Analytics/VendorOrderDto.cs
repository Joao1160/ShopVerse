namespace VendorHub.DTOs.Analytics
{
    public class VendorOrderDto
    {
        public int OrderId { get; set; }
        public DateTime OrderDate { get; set; }
        public string CustomerName { get; set; } = string.Empty;
        public List<VendorOrderItemDto> Items { get; set; } = new();
        public decimal VendorTotal { get; set; } // Only this vendor's items total
    }
}
