import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { vendorAnalyticsApi } from '../../api/vendorAnalyticsApi.js'

const unwrap = (res) => res?.data ?? res

export const fetchAnalyticsSummary = createAsyncThunk(
  'vendorAnalytics/summary',
  async (_, { rejectWithValue }) => {
    try   { return unwrap(await vendorAnalyticsApi.getSummary()) }
    catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed') }
  }
)

export const fetchAnalyticsOrders = createAsyncThunk(
  'vendorAnalytics/orders',
  async (_, { rejectWithValue }) => {
    try {
      const res = await vendorAnalyticsApi.getOrders()
      const arr = res?.data ?? res
      return Array.isArray(arr) ? arr : []
    } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed') }
  }
)

export const fetchBestProducts = createAsyncThunk(
  'vendorAnalytics/bestProducts',
  async (_, { rejectWithValue }) => {
    try {
      const res = await vendorAnalyticsApi.getBestProducts()
      const arr = res?.data ?? res
      return Array.isArray(arr) ? arr : []
    } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed') }
  }
)

const vendorAnalyticsSlice = createSlice({
  name: 'vendorAnalytics',
  initialState: {
    summary:      null,   // { totalSales, totalOrders, totalItemsSold }
    orders:       [],     // [{ orderId, orderDate, customerName, items, vendorTotal }]
    bestProducts: [],     // [{ productId, productName, quantitySold, revenue }]
    loading:      false,
    error:        null,
  },
  reducers: {
    clearError: (s) => { s.error = null },
  },
  extraReducers: (builder) => {
    const p = (s)    => { s.loading = true;  s.error = null }
    const r = (s, a) => { s.loading = false; s.error = a.payload }

    builder
      .addCase(fetchAnalyticsSummary.pending,   p)
      .addCase(fetchAnalyticsSummary.fulfilled, (s, a) => { s.loading = false; s.summary = a.payload })
      .addCase(fetchAnalyticsSummary.rejected,  r)

      .addCase(fetchAnalyticsOrders.pending,   p)
      .addCase(fetchAnalyticsOrders.fulfilled, (s, a) => { s.loading = false; s.orders = a.payload })
      .addCase(fetchAnalyticsOrders.rejected,  r)

      .addCase(fetchBestProducts.pending,   p)
      .addCase(fetchBestProducts.fulfilled, (s, a) => { s.loading = false; s.bestProducts = a.payload })
      .addCase(fetchBestProducts.rejected,  r)
  },
})

export const { clearError } = vendorAnalyticsSlice.actions
export default vendorAnalyticsSlice.reducer
