import axiosInstance from './axiosInstance.js'

/**
 * GET    /api/favorites
 *   Returns: { message, data: [ ...full product DTOs ] }
 *
 * POST   /api/favorites/{productId}
 *   Returns: { message: "Added to Favorites" }
 *   Errors:  404 if product not found
 *            400 "Product is exist" if already favorited
 *
 * DELETE /api/favorites/{productId}
 *   Returns: { message: "Removed from favorites" }
 *   Errors:  404 if not in favorites
 */

export const favoritesApi = {

  getAll: () =>
    axiosInstance.get('/favorites'),

  add: (productId) =>
    axiosInstance.post(`/favorites/${productId}`),

  remove: (productId) =>
    axiosInstance.delete(`/favorites/${productId}`),
}
