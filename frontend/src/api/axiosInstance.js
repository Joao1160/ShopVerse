import axios from 'axios'
import { store } from '../store/index.js'
import { logoutUser } from '../store/slices/authSlice.js'

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 12000,
  headers: { 'Content-Type': 'application/json' },
})

// ── Request: attach JWT ───────────────────────────────────
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('sv_token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error)
)

// ── Response interceptor ──────────────────────────────────
axiosInstance.interceptors.response.use(
  // Success: unwrap { message, data } shape
  (response) => response.data,

  (error) => {
    const url    = error.config?.url || ''
    const status = error.response?.status

    // 401 on auth endpoints = wrong credentials, NOT an expired session
    // Never redirect on /auth/* routes – let the slice handle the error message
    const isAuthRoute = url.includes('/auth/login') || url.includes('/auth/register')

    if (status === 401 && !isAuthRoute) {
      // Expired/invalid session – logout silently, no page refresh
      store.dispatch(logoutUser())
      // Do NOT use window.location.href – that causes a full refresh
      // The ProtectedRoute will handle the redirect via React Router
    }

    return Promise.reject(error)
  }
)

export default axiosInstance
