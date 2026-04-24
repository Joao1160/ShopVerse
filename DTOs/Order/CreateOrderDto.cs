namespace VendorHub.DTOs.Order
{
    public class CreateOrderDto
    {
        public List<OrderItemRequestDto> Items { get; set; } = new List<OrderItemRequestDto>();
    }
}
