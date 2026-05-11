import React, { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useSelector } from 'react-redux'
import Navbar      from './Navbar.jsx'
import Footer      from './Footer.jsx'
import CartDrawer  from './CartDrawer.jsx'
import AuthModal   from '../common/AuthModal.jsx'
import ThemeToggle from '../common/ThemeToggle.jsx'
import ScrollToTop from '../common/ScrollToTop.jsx'
import SocketToast from '../common/SocketToast.jsx'
import { useTheme } from '../../hooks/useTheme.js'
import './Layout.css'

const RouteScrollReset = () => {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

const Layout = () => {
  const { theme }       = useTheme()
  const authModalOpen   = useSelector(s => s.ui.authModalOpen)
  const { pathname }    = useLocation()

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const isDashboard = pathname.startsWith('/vendor') || pathname.startsWith('/admin')

  return (
    <div className="layout">
      <RouteScrollReset />
      <Navbar />

      <main className={`layout__main ${isDashboard ? 'layout__main--dashboard' : ''}`}>
        <Outlet />
      </main>

      {!isDashboard && <Footer />}
      <CartDrawer />
      {authModalOpen && <AuthModal />}
      <ThemeToggle />
      <ScrollToTop />

      {/* SocketToast is always mounted so vendor pages get real-time toasts */}
      <SocketToast />

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background:  'var(--bg-card)',
            color:       'var(--text-primary)',
            border:      '1px solid var(--border)',
            fontFamily:  'var(--font-ui)',
            fontSize:    '14px',
            borderRadius:'8px',
          },
          success: { iconTheme: { primary: '#22c55e', secondary: 'white' } },
          error:   { iconTheme: { primary: '#ef4444', secondary: 'white' } },
        }}
      />
    </div>
  )
}

export default Layout
