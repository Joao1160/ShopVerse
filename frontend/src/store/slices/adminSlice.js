import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { adminApi } from '../../api/adminApi.js'
import toast from 'react-hot-toast'

const normaliseUsers = (arr) =>
  arr.map(u => ({
    id:          u.id         ?? u.Id,
    fullName:    u.fullName   ?? u.FullName   ?? '',
    email:       u.email      ?? u.Email      ?? '',
    role:        (u.role      ?? u.Role       ?? 'customer').toLowerCase(),
    isActive:    u.isActive   ?? u.IsActive   ?? true,
    isApproved:  u.isApproved ?? u.IsApproved ?? false,
    permissions: u.permissions ?? u.Permissions ?? [],
  }))

// ── thunks ────────────────────────────────────────────────

export const fetchAllUsers = createAsyncThunk(
  'admin/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const res = await adminApi.getUsers()
      return normaliseUsers(res?.data ?? res ?? [])
    } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed') }
  }
)

export const fetchPendingVendors = createAsyncThunk(
  'admin/pendingVendors',
  async (_, { rejectWithValue }) => {
    try {
      const res = await adminApi.getPendingVendors()
      return normaliseUsers(res?.data ?? res ?? [])
    } catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed') }
  }
)

export const approveRejectVendor = createAsyncThunk(
  'admin/vendorApproval',
  async ({ id, action }, { rejectWithValue }) => {
    try {
      const res = await adminApi.vendorApproval(id, action)
      toast.success(res?.message || `Vendor ${action}d`)
      return { id: res?.userId ?? id, action }
    } catch (err) {
      const msg = err.response?.data?.message || 'Action failed'
      toast.error(msg); return rejectWithValue(msg)
    }
  }
)

export const toggleUserStatus = createAsyncThunk(
  'admin/userStatus',
  async ({ id, action }, { rejectWithValue }) => {
    try {
      const res = await adminApi.userStatus(id, action)
      toast.success(res?.message || `User ${action}d`)
      return { id: res?.userId ?? id, action }
    } catch (err) {
      const msg = err.response?.data?.message || 'Action failed'
      toast.error(msg); return rejectWithValue(msg)
    }
  }
)

// ── NEW: Permissions ──────────────────────────────────────

export const grantVendorPermission = createAsyncThunk(
  'admin/grantPermission',
  async ({ vendorId, permission }, { rejectWithValue }) => {
    try {
      const res = await adminApi.grantPermission(vendorId, permission)
      toast.success(res?.message || `Permission granted`)
      return { vendorId, permission }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to grant permission'
      toast.error(msg); return rejectWithValue(msg)
    }
  }
)

export const revokeVendorPermission = createAsyncThunk(
  'admin/revokePermission',
  async ({ vendorId, permission }, { rejectWithValue }) => {
    try {
      const res = await adminApi.revokePermission(vendorId, permission)
      toast.success(res?.message || `Permission revoked`)
      return { vendorId, permission }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to revoke permission'
      toast.error(msg); return rejectWithValue(msg)
    }
  }
)

// ── slice ─────────────────────────────────────────────────

const adminSlice = createSlice({
  name: 'admin',
  initialState: {
    users:          [],
    pendingVendors: [],
    loading:        false,
    error:          null,
  },
  reducers: {
    clearError: (s) => { s.error = null },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllUsers.pending,   (s)    => { s.loading = true; s.error = null })
      .addCase(fetchAllUsers.fulfilled, (s, a) => { s.loading = false; s.users = a.payload })
      .addCase(fetchAllUsers.rejected,  (s, a) => { s.loading = false; s.error = a.payload })

      .addCase(fetchPendingVendors.pending,   (s)    => { s.loading = true })
      .addCase(fetchPendingVendors.fulfilled, (s, a) => { s.loading = false; s.pendingVendors = a.payload })
      .addCase(fetchPendingVendors.rejected,  (s, a) => { s.loading = false; s.error = a.payload })

      .addCase(approveRejectVendor.fulfilled, (s, a) => {
        s.pendingVendors = s.pendingVendors.filter(v => v.id !== a.payload.id)
        const u = s.users.find(u => u.id === a.payload.id)
        if (u) u.isApproved = a.payload.action === 'approve'
      })

      .addCase(toggleUserStatus.fulfilled, (s, a) => {
        const u = s.users.find(u => u.id === a.payload.id)
        if (u) u.isActive = a.payload.action === 'activate'
      })

      // Permissions – update local state optimistically
      .addCase(grantVendorPermission.fulfilled, (s, a) => {
        const u = s.users.find(u => u.id === a.payload.vendorId)
        if (u && !u.permissions.includes(a.payload.permission))
          u.permissions.push(a.payload.permission)
      })

      .addCase(revokeVendorPermission.fulfilled, (s, a) => {
        const u = s.users.find(u => u.id === a.payload.vendorId)
        if (u) u.permissions = u.permissions.filter(p => p !== a.payload.permission)
      })
  },
})

export const { clearError } = adminSlice.actions
export default adminSlice.reducer
