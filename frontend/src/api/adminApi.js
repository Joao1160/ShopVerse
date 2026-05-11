import axiosInstance from './axiosInstance.js'

/**
 * GET  /api/admin/users
 * GET  /api/admin/vendors/pending
 * PUT  /api/admin/users/{id}/approval   body: { action: "approve"|"reject" }
 * PUT  /api/admin/users/{id}/status     body: { action: "activate"|"deactivate" }
 * GET  /api/admin/products?status=
 * PUT  /api/admin/products/{id}/status  body: { action: "approve"|"reject" }
 *
 * ── NEW: Permissions ─────────────────────────────────────
 * POST   /api/admin/users/{id}/permissions
 *   Body: "CreateProduct" | "UpdateProduct" | "DeleteProduct"   (raw string)
 *   Returns: { message }
 *
 * DELETE /api/admin/users/{id}/permissions/{permissionName}
 *   Returns: { message: "Permission revoked successfully." }
 */

export const PERMISSIONS = {
  CREATE_PRODUCT: 'create_product',
  UPDATE_PRODUCT: 'update_product',
  DELETE_PRODUCT: 'delete_product',
}

export const adminApi = {

  getUsers: () =>
    axiosInstance.get('/admin/users'),

  getPendingVendors: () =>
    axiosInstance.get('/admin/vendors/pending'),

  vendorApproval: (id, action) =>
    axiosInstance.put(`/admin/users/${id}/approval`, { action }),

  userStatus: (id, action) =>
    axiosInstance.put(`/admin/users/${id}/status`, { action }),

  getProducts: (status) =>
    axiosInstance.get('/admin/products', {
      params: status ? { status } : {},
    }),

  productStatus: (id, action) =>
    axiosInstance.put(`/admin/products/${id}/status`, { action }),

  // ── Permissions ──────────────────────────────────────
  // Body is a raw string, not a JSON object
  grantPermission: (vendorId, permissionName) =>
    axiosInstance.post(
      `/admin/users/${vendorId}/permissions`,
      JSON.stringify(permissionName),   // raw string body
      { headers: { 'Content-Type': 'application/json' } }
    ),

  revokePermission: (vendorId, permissionName) =>
    axiosInstance.delete(`/admin/users/${vendorId}/permissions/${permissionName}`),
}
