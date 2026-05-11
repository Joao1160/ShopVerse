import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { notificationsApi } from '../../api/notificationsApi.js'

/**
 * Backend notification shape:
 * {
 *   id, userId, isRead, createdAt,
 *   payload: JSON string with { OrderId, CustomerId, TotalAmount, OrderDate, Items:[{ProductName,Quantity,UnitPrice,Subtotal}] }
 * }
 *
 * We parse payload and build a flat { title, message } for the UI.
 */
const parseNotification = (n) => {
  let parsed = null
  try {
    if (n.payload) parsed = JSON.parse(n.payload)
  } catch { /* payload not JSON, ignore */ }

  // Build human-readable title + message from payload
  const title   = parsed
    ? `New Order #${parsed.OrderId}`
    : (n.title ?? 'Notification')

  const message = parsed
    ? `$${Number(parsed.TotalAmount ?? 0).toFixed(2)} — ${
        (parsed.Items || []).map(i => `${i.ProductName} x${i.Quantity}`).join(', ')
      }`
    : (n.message ?? '')

  return {
    id:        n.id,
    userId:    n.userId,
    isRead:    n.isRead   ?? false,
    createdAt: n.createdAt ?? new Date().toISOString(),
    type:      parsed ? 'Order' : 'General',
    orderId:   parsed?.OrderId,
    total:     parsed?.TotalAmount,
    items:     parsed?.Items ?? [],
    title,
    message,
    raw:       n,   // keep original
  }
}

// ── thunks ────────────────────────────────────────────────

export const fetchNotifications = createAsyncThunk(
  'notifications/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const res = await notificationsApi.getAll()
      // { message, data: [...] }
      const arr = res?.data ?? res ?? []
      const list = Array.isArray(arr) ? arr : []
      return list.map(parseNotification)
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed')
    }
  }
)

export const markNotificationRead = createAsyncThunk(
  'notifications/markRead',
  async (id, { rejectWithValue }) => {
    try {
      await notificationsApi.markRead(id)
      return id
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed')
    }
  }
)

// ── slice ─────────────────────────────────────────────────

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: {
    items:       [],
    unreadCount: 0,
    connected:   false,
    loading:     false,
  },
  reducers: {
    // Socket real-time push
    addNotification: (state, action) => {
      const n = parseNotification({
        ...action.payload,
        id:        action.payload.id ?? Date.now(),
        isRead:    false,
        createdAt: action.payload.createdAt ?? new Date().toISOString(),
      })
      // Avoid duplicates
      if (!state.items.find(x => x.id === n.id)) {
        state.items.unshift(n)
        state.unreadCount += 1
      }
    },

    markAllRead: (state) => {
      state.items.forEach(n => { n.isRead = true })
      state.unreadCount = 0
    },

    setConnected: (state, action) => { state.connected = action.payload },

    clearNotifications: (state) => {
      state.items = []; state.unreadCount = 0
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.pending,   (s) => { s.loading = true })
      .addCase(fetchNotifications.fulfilled, (s, a) => {
        s.loading     = false
        s.items       = a.payload
        s.unreadCount = a.payload.filter(n => !n.isRead).length
      })
      .addCase(fetchNotifications.rejected,  (s) => { s.loading = false })

      .addCase(markNotificationRead.fulfilled, (s, a) => {
        const n = s.items.find(n => n.id === a.payload)
        if (n && !n.isRead) {
          n.isRead = true
          s.unreadCount = Math.max(0, s.unreadCount - 1)
        }
      })
  },
})

export const { addNotification, markAllRead, setConnected, clearNotifications } = notificationsSlice.actions
export default notificationsSlice.reducer
