import axiosInstance from './axiosInstance.js'

/**
 * GET /api/vendoranalytics/summary
 *   Returns: { message, data: { totalSales, totalOrders, totalItemsSold } }
 *
 * GET /api/vendoranalytics/orders
 *   Returns: { message, data: [{ orderId, orderDate, customerName, items:[{productName,quantity,unitPrice,subtotal}], vendorTotal }] }
 *
 * GET /api/vendoranalytics/best-products
 *   Returns: { message, data: [{ productId, productName, quantitySold, revenue }] }
 */

export const vendorAnalyticsApi = {

  getSummary: () =>
    axiosInstance.get('/vendoranalytics/summary'),

  getOrders: () =>
    axiosInstance.get('/vendoranalytics/orders'),

  getBestProducts: () =>
    axiosInstance.get('/vendoranalytics/best-products'),
}
