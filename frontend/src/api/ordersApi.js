import axiosInstance from './axiosInstance.js'

/**
 * POST /api/orders
 * Body: { items: [{ productId, quantity }] }
 * Returns: { message, data: { orderId, totalAmount } }
 *
 * GET /api/orders/my-orders
 * Returns: [{ id, orderDate, totalAmount, items: [{ name, quantity, unitPrice, total }] }]
 * ملحوظة: الـ response مصفوفة مباشرة مش غلفانها في data
 */

export const ordersApi = {

  create: (items) =>
    axiosInstance.post('/orders', { items }),

  // response شكله: مصفوفة أوردرات مباشرة (مش داخل data object)
  getMyOrders: () =>
    axiosInstance.get('/orders/my-orders'),
}
