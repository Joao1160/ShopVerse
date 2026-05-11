import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { authApi } from '../../api/authApi.js'

const persist = (token, user) => {
  localStorage.setItem('sv_token', token)
  localStorage.setItem('sv_user', JSON.stringify(user))
}

const clearStorage = () => {
  localStorage.removeItem('sv_token')
  localStorage.removeItem('sv_user')
}

const normalise = (res) => {
  const d = res?.data ?? res
  return {
    token: d.token,
    user: {
      id:    d.id       ?? d.Id,
      name:  d.fullName ?? d.FullName ?? '',
      email: d.email    ?? d.Email    ?? '',
      role:  (d.role    ?? d.Role     ?? 'customer').toLowerCase(),
    },
  }
}

export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const res = await authApi.login(credentials)
      const { token, user } = normalise(res)
      persist(token, user)
      return { token, user }
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Invalid email or password')
    }
  }
)

export const registerUser = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const res = await authApi.register(userData)
      const { token, user } = normalise(res)
      persist(token, user)
      return { token, user }
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Registration failed')
    }
  }
)

// Calls POST /api/auth/logout to revoke token server-side, then clears local storage
export const logoutUser = createAsyncThunk('auth/logout', async () => {
  try { await authApi.logout() } catch { /* ignore – still clear locally */ }
  clearStorage()
})

const storedUser  = localStorage.getItem('sv_user')
const storedToken = localStorage.getItem('sv_token')

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user:            storedUser  ? JSON.parse(storedUser) : null,
    token:           storedToken || null,
    isAuthenticated: !!storedToken,
    loading:         false,
    error:           null,
  },
  reducers: {
    clearError: (s)    => { s.error = null },
    setUser:    (s, a) => { s.user = a.payload; s.isAuthenticated = true },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending,   (s)    => { s.loading = true;  s.error = null })
      .addCase(loginUser.fulfilled, (s, a) => {
        s.loading = false; s.isAuthenticated = true
        s.user = a.payload.user; s.token = a.payload.token
      })
      .addCase(loginUser.rejected,  (s, a) => { s.loading = false; s.error = a.payload })

      .addCase(registerUser.pending,   (s)    => { s.loading = true;  s.error = null })
      .addCase(registerUser.fulfilled, (s, a) => {
        s.loading = false; s.isAuthenticated = true
        s.user = a.payload.user; s.token = a.payload.token
      })
      .addCase(registerUser.rejected,  (s, a) => { s.loading = false; s.error = a.payload })

      .addCase(logoutUser.fulfilled, (s) => {
        s.user = null; s.token = null; s.isAuthenticated = false
      })
  },
})

export const { clearError, setUser } = authSlice.actions
export default authSlice.reducer
