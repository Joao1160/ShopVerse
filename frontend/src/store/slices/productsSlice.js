import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { productsApi } from '../../api/productsApi.js'

// ── Helper: unwrap response array ─────────────────────────
const unwrapArray = (res) => {
  if (Array.isArray(res))       return res
  if (Array.isArray(res?.data)) return res.data
  return []
}

const unwrapItem = (res) => res?.data ?? res

// ── thunks ─────────────────────────────────────────────────

export const browseProducts = createAsyncThunk('products/browse',
  async (filters, { rejectWithValue }) => {
    try   { return unwrapArray(await productsApi.browse(filters)) }
    catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed') }
  }
)

export const fetchMyProducts = createAsyncThunk('products/myProducts',
  async (_, { rejectWithValue }) => {
    try   { return unwrapArray(await productsApi.getMyProducts()) }
    catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed') }
  }
)

export const fetchProductById = createAsyncThunk('products/fetchById',
  async (id, { rejectWithValue }) => {
    try   { return unwrapItem(await productsApi.getById(id)) }
    catch (err) { return rejectWithValue(err.response?.data?.message || 'Not found') }
  }
)

export const createProduct = createAsyncThunk('products/create',
  async (data, { rejectWithValue }) => {
    try   { return unwrapItem(await productsApi.create(data)) }
    catch (err) { return rejectWithValue(err.response?.data?.message || 'Create failed') }
  }
)

export const updateProduct = createAsyncThunk('products/update',
  async ({ id, data }, { rejectWithValue }) => {
    try   { return unwrapItem(await productsApi.update(id, data)) }
    catch (err) { return rejectWithValue(err.response?.data?.message || 'Update failed') }
  }
)

export const deleteProduct = createAsyncThunk('products/delete',
  async (id, { rejectWithValue }) => {
    try   { await productsApi.delete(id); return id }
    catch (err) { return rejectWithValue(err.response?.data?.message || 'Delete failed') }
  }
)

export const adminFetchProducts = createAsyncThunk('products/adminFetch',
  async (status, { rejectWithValue }) => {
    try   { return unwrapArray(await productsApi.adminGetAll(status)) }
    catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed') }
  }
)

export const adminUpdateProductStatus = createAsyncThunk('products/adminUpdateStatus',
  async ({ id, action }, { rejectWithValue }) => {
    try {
      // returns { message, newStatus }
      const res = await productsApi.adminUpdateStatus(id, action)
      return { id, action, newStatus: res?.newStatus, message: res?.message }
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Action failed')
    }
  }
)

// ── slice ──────────────────────────────────────────────────

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    browsed:   [],
    mine:      [],
    current:   null,
    adminList: [],
    filters:   { search:'', category:'', minPrice:'', maxPrice:'' },
    loading:   false,
    error:     null,
  },
  reducers: {
    setFilters:   (s, a) => { s.filters = { ...s.filters, ...a.payload } },
    clearFilters: (s)    => { s.filters = { search:'', category:'', minPrice:'', maxPrice:'' } },
    clearCurrent: (s)    => { s.current = null },
    clearError:   (s)    => { s.error = null },
  },
  extraReducers: (builder) => {
    const loading  = (s)    => { s.loading = true;  s.error = null }
    const rejected = (s, a) => { s.loading = false; s.error = a.payload }

    builder
      .addCase(browseProducts.pending,   loading)
      .addCase(browseProducts.fulfilled, (s, a) => { s.loading = false; s.browsed = a.payload })
      .addCase(browseProducts.rejected,  rejected)

      .addCase(fetchMyProducts.pending,   loading)
      .addCase(fetchMyProducts.fulfilled, (s, a) => { s.loading = false; s.mine = a.payload })
      .addCase(fetchMyProducts.rejected,  rejected)

      .addCase(fetchProductById.pending,   loading)
      .addCase(fetchProductById.fulfilled, (s, a) => { s.loading = false; s.current = a.payload })
      .addCase(fetchProductById.rejected,  rejected)

      .addCase(createProduct.pending,   loading)
      .addCase(createProduct.fulfilled, (s, a) => { s.loading = false; s.mine.unshift(a.payload) })
      .addCase(createProduct.rejected,  rejected)

      .addCase(updateProduct.pending,   loading)
      .addCase(updateProduct.fulfilled, (s, a) => {
        s.loading = false
        s.mine = s.mine.map(p => p.id === a.payload?.id ? a.payload : p)
        if (s.current?.id === a.payload?.id) s.current = a.payload
      })
      .addCase(updateProduct.rejected, rejected)

      .addCase(deleteProduct.pending,   loading)
      .addCase(deleteProduct.fulfilled, (s, a) => { s.loading = false; s.mine = s.mine.filter(p => p.id !== a.payload) })
      .addCase(deleteProduct.rejected,  rejected)

      .addCase(adminFetchProducts.pending,   loading)
      .addCase(adminFetchProducts.fulfilled, (s, a) => { s.loading = false; s.adminList = a.payload })
      .addCase(adminFetchProducts.rejected,  rejected)

      // Remove from adminList after action (approved/rejected)
      .addCase(adminUpdateProductStatus.fulfilled, (s, a) => {
        s.adminList = s.adminList.filter(p => p.id !== a.payload.id)
      })
  },
})

export const { setFilters, clearFilters, clearCurrent, clearError } = productsSlice.actions
export default productsSlice.reducer
