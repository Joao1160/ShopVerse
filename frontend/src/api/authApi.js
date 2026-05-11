import axiosInstance from './axiosInstance.js'

const capitalizeRole = (role = 'Customer') =>
  role.charAt(0).toUpperCase() + role.slice(1).toLowerCase()

export const authApi = {

  login: (credentials) =>
    axiosInstance.post('/auth/login', {
      email:    credentials.email,
      password: credentials.password,
    }),

  register: (userData) =>
    axiosInstance.post('/auth/register', {
      fullName: userData.name,
      email:    userData.email,
      password: userData.password,
      role:     capitalizeRole(userData.role),
    }),

  // POST /api/auth/logout – revokes the token server-side
  logout: () =>
    axiosInstance.post('/auth/logout'),
}
