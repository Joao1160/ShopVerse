import axiosInstance from './axiosInstance.js'

export const productsApi = {

  // ── Public (no auth) ─────────────────────────────────

  // GET /api/products/browse?search=&category=&minPrice=&maxPrice=
  // Returns: [{ id, name, price, imageUrl }]  (simplified for performance)
  browse: (params = {}) => {
    const q = {}
    if (params.search)   q.search   = params.search
    if (params.category) q.category = params.category
    if (params.minPrice) q.minPrice = params.minPrice
    if (params.maxPrice) q.maxPrice = params.maxPrice
    return axiosInstance.get('/products/browse', { params: q })
  },

  // GET /api/products/{id}  – now AllowAnonymous, increments viewCount
  // Returns: { id, name, price, stockQuantity, imageUrl, category, viewCount, vendorName }
  getById: (id) =>
    axiosInstance.get(`/products/${id}`),

  // Reviews
  getReviews: (productId) =>
    axiosInstance.get(`/reviews/product/${productId}`),

  addReview: (productId, body) =>
    axiosInstance.post(`/reviews/product/${productId}`, {
      rating:  body.rating,
      comment: body.comment,
    }),

  // ── Vendor (needs permission) ─────────────────────────

  getMyProducts: () =>
    axiosInstance.get('/products/my-products'),

  // POST needs CanCreateProduct permission
  create: (data) =>
    axiosInstance.post('/products', {
      name:          data.name,
      description:   data.description,
      price:         Number(data.price),
      stockQuantity: Number(data.stockQuantity),
      imageUrl:      data.imageUrl,
      category:      data.category,
    }),

  // PUT needs CanUpdateProduct permission
  update: (id, data) =>
    axiosInstance.put(`/products/${id}`, {
      name:          data.name,
      description:   data.description,
      price:         Number(data.price),
      stockQuantity: Number(data.stockQuantity),
      imageUrl:      data.imageUrl,
      category:      data.category,
    }),

  // DELETE needs CanDeleteProduct permission
  delete: (id) =>
    axiosInstance.delete(`/products/${id}`),

  // ── Admin ─────────────────────────────────────────────

  adminGetAll: (status) =>
    axiosInstance.get('/admin/products', {
      params: status ? { status } : {},
    }),

  adminUpdateStatus: (id, action) =>
    axiosInstance.put(`/admin/products/${id}/status`, { action }),
}
