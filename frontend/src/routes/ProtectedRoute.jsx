import React from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { openAuthModal } from '../store/slices/uiSlice.js'

/**
 * requiredRole: 'customer' | 'vendor' | 'admin'
 * Admin can access everything.
 * Vendor can access vendor + customer routes.
 * Customer can only access customer routes.
 */
const ProtectedRoute = ({ requiredRole }) => {
  const { isAuthenticated, user } = useSelector(s => s.auth)
  const location = useLocation()
  const dispatch = useDispatch()

  if (!isAuthenticated) {
    dispatch(openAuthModal('login'))
    return <Navigate to="/" state={{ from: location }} replace />
  }

  const role = user?.role

  // Admin bypasses all checks
  if (role === 'admin') return <Outlet />

  // Vendor can access vendor + customer routes
  if (requiredRole === 'vendor' && role !== 'vendor') {
    return <Navigate to="/" replace />
  }

  // Customer-only pages: vendor/admin should be redirected to their own dashboards
  if (requiredRole === 'customer_only') {
    if (role === 'vendor') return <Navigate to="/vendor/dashboard" replace />
    if (role === 'admin')  return <Navigate to="/admin/dashboard" replace />
  }

  // General protected (any authenticated user)
  return <Outlet />
}

export default ProtectedRoute
