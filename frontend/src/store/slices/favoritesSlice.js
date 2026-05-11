import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { favoritesApi } from '../../api/favoritesApi.js'
import toast from 'react-hot-toast'

export const fetchFavorites = createAsyncThunk(
  'favorites/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const res = await favoritesApi.getAll()
      // returns { message, data: [ full product objects ] }
      if (Array.isArray(res?.data)) return res.data
      if (Array.isArray(res))       return res
      return []
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed')
    }
  }
)

export const addFavorite = createAsyncThunk(
  'favorites/add',
  async (productId, { rejectWithValue }) => {
    try {
      await favoritesApi.add(productId)
      return productId
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to add'
      // "Product is exist" = already in favorites – treat as soft error
      return rejectWithValue(msg)
    }
  }
)

export const removeFavorite = createAsyncThunk(
  'favorites/remove',
  async (productId, { rejectWithValue }) => {
    try {
      await favoritesApi.remove(productId)
      return productId
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to remove')
    }
  }
)

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    // items = full product objects from backend
    items:   [],
    loading: false,
    error:   null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFavorites.pending,   (s)    => { s.loading = true })
      .addCase(fetchFavorites.fulfilled, (s, a) => { s.loading = false; s.items = a.payload })
      .addCase(fetchFavorites.rejected,  (s, a) => { s.loading = false; s.error = a.payload })

      .addCase(addFavorite.fulfilled, (s, a) => {
        // Optimistically mark – full product fetched on next fetchFavorites
        const alreadyIn = s.items.some(i => (i.id ?? i.productId) === a.payload)
        if (!alreadyIn) s.items.push({ id: a.payload })
        toast.success('Added to favorites')
      })
      .addCase(addFavorite.rejected, (s, a) => {
        // "Product is exist" means already there – not really an error for UX
        if (!a.payload?.includes('exist')) toast.error(a.payload)
      })

      .addCase(removeFavorite.fulfilled, (s, a) => {
        s.items = s.items.filter(i => (i.id ?? i.productId) !== a.payload)
        toast.success('Removed from favorites')
      })
      .addCase(removeFavorite.rejected, (s, a) => {
        toast.error(a.payload)
      })
  },
})

export default favoritesSlice.reducer
