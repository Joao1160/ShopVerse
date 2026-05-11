import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

// Redirects /dashboard → correct dashboard based on role
const RoleRedirect = () => {
  const { isAuthenticated, user } = useSelector(s => s.auth)
  if (!isAuthenticated) return <Navigate to="/" replace />
  if (user?.role === 'admin')  return <Navigate to="/admin"  replace />
  if (user?.role === 'vendor') return <Navigate to="/vendor" replace />
  return <Navigate to="/profile" replace />
}

export default RoleRedirect
