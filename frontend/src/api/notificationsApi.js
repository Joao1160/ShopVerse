import axiosInstance from './axiosInstance.js'

/**
 * GET   /api/notifications
 *   Needs Role=Vendor
 *   Returns: { message, data: [{ id, userId, title, message, isRead, createdAt, type }] }
 *
 * PATCH /api/notifications/{id}/read
 *   Returns: { message: "Marked as read" }
 */

export const notificationsApi = {

  getAll: () =>
    axiosInstance.get('/notifications'),

  markRead: (id) =>
    axiosInstance.patch(`/notifications/${id}/read`),
}
