import { io } from 'socket.io-client'
import { store } from '../store/index.js'
import { addNotification, setConnected } from '../store/slices/notificationsSlice.js'
import { fetchNotifications } from '../store/slices/notificationsSlice.js'

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000'

let socket = null

export const connectSocket = (userId) => {
  if (socket?.connected) return socket

  socket = io(SOCKET_URL, {
    auth:  { token: localStorage.getItem('sv_token') },
    query: { userId },
    transports:           ['websocket'],
    reconnection:         true,
    reconnectionAttempts: 5,
    reconnectionDelay:    1000,
  })

  socket.on('connect', () => {
    store.dispatch(setConnected(true))
    // On connect, load notification history from API for vendors
    const role = store.getState().auth.user?.role
    if (role === 'vendor') store.dispatch(fetchNotifications())
  })

  socket.on('disconnect', () => {
    store.dispatch(setConnected(false))
  })

  // Real-time new notification pushed from server
  socket.on('notification', (data) => {
    store.dispatch(addNotification({
      id:        data.id ?? Date.now(),
      title:     data.title     || 'Notification',
      message:   data.message   || '',
      type:      data.type      || 'General',
      isRead:    false,
      createdAt: data.createdAt || new Date().toISOString(),
    }))
  })

  // New order event → vendor notification
  socket.on('order:new', (data) => {
    store.dispatch(addNotification({
      id:        Date.now(),
      title:     'New Order!',
      message:   `Order #${data.orderId} received — $${data.totalAmount}`,
      type:      'Order',
      isRead:    false,
      createdAt: new Date().toISOString(),
    }))
  })

  return socket
}

export const disconnectSocket = () => {
  if (socket) { socket.disconnect(); socket = null }
}

export const getSocket = () => socket
