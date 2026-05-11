import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { ordersApi } from '../../api/ordersApi.js'

export const placeOrder = createAsyncThunk(
  'orders/place',
  async (items, { rejectWithValue }) => {
    try {
      const res = await ordersApi.create(items)
      // returns { message, data: { orderId, totalAmount } }
      return res?.data ?? res
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || 'Order failed'
      )
    }
  }
)

export const fetchMyOrders = createAsyncThunk(
  'orders/fetchMy',
  async (_, { rejectWithValue }) => {
    try {
      const res = await ordersApi.getMyOrders()
      // my-orders returns array directly OR inside data
      // handle both shapes safely
      if (Array.isArray(res))       return res
      if (Array.isArray(res?.data)) return res.data
      return []
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || 'Failed to load orders'
      )
    }
  }
)

const ordersSlice = createSlice({
  name: 'orders',
  initialState: {
    list:    [],
    last:    null,
    loading: false,
    error:   null,
  },
  reducers: {
    clearOrderError: (s) => { s.error = null },
    clearLastOrder:  (s) => { s.last  = null },
  },
  extraReducers: (builder) => {
    builder
      .addCase(placeOrder.pending,   (s)    => { s.loading = true;  s.error = null })
      .addCase(placeOrder.fulfilled, (s, a) => { s.loading = false; s.last  = a.payload })
      .addCase(placeOrder.rejected,  (s, a) => { s.loading = false; s.error = a.payload })

      .addCase(fetchMyOrders.pending,   (s)    => { s.loading = true;  s.error = null })
      .addCase(fetchMyOrders.fulfilled, (s, a) => { s.loading = false; s.list  = a.payload })
      .addCase(fetchMyOrders.rejected,  (s, a) => { s.loading = false; s.error = a.payload })
  },
})

export const { clearOrderError, clearLastOrder } = ordersSlice.actions
export default ordersSlice.reducer
