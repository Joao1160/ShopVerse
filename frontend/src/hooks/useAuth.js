import { useSelector, useDispatch } from 'react-redux'
import { loginUser, registerUser, logoutUser, clearError } from '../store/slices/authSlice.js'
import { openAuthModal, closeAuthModal } from '../store/slices/uiSlice.js'
import { connectSocket, disconnectSocket } from '../api/socketApi.js'
import { useEffect } from 'react'


export const useAuth = () => {
  const dispatch = useDispatch()
  const { user, token, isAuthenticated, loading, error } = useSelector(s => s.auth)

  useEffect(() => {
    if (isAuthenticated && user?._id) {
      connectSocket(user._id)
    } else {
      disconnectSocket()
    }
  }, [isAuthenticated, user?._id])

  const login = (credentials) => dispatch(loginUser(credentials))
  const register = (userData) => dispatch(registerUser(userData))
  const logout = () => { dispatch(logoutUser()); disconnectSocket() }

  return {
    user, token, isAuthenticated, loading, error,
    login, register, logout,
    clearError: () => dispatch(clearError()),
    openAuthModal: (mode) => dispatch(openAuthModal(mode)),
    closeAuthModal: () => dispatch(closeAuthModal()),
  }
}
