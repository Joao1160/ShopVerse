import { createSlice } from '@reduxjs/toolkit'

const saved = localStorage.getItem('sv_theme') || 'dark'

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    theme: saved,
    mobileMenuOpen: false,
    searchOpen: false,
    authModalOpen: false,
    authModalMode: 'login',
  },
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark'
      localStorage.setItem('sv_theme', state.theme)
      document.documentElement.setAttribute('data-theme', state.theme)
    },
    setTheme: (state, action) => {
      state.theme = action.payload
      localStorage.setItem('sv_theme', action.payload)
      document.documentElement.setAttribute('data-theme', action.payload)
    },
    toggleMobileMenu: (state) => { state.mobileMenuOpen = !state.mobileMenuOpen },
    closeMobileMenu: (state) => { state.mobileMenuOpen = false },
    toggleSearch: (state) => { state.searchOpen = !state.searchOpen },
    openAuthModal: (state, action) => {
      state.authModalOpen = true
      state.authModalMode = action.payload || 'login'
    },
    closeAuthModal: (state) => { state.authModalOpen = false },
    setAuthModalMode: (state, action) => { state.authModalMode = action.payload },
  },
})

export const { toggleTheme, setTheme, toggleMobileMenu, closeMobileMenu, toggleSearch, openAuthModal, closeAuthModal, setAuthModalMode } = uiSlice.actions
export default uiSlice.reducer
