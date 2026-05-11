import React, { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { toggleTheme, openAuthModal } from '../../store/slices/uiSlice.js'
import { logoutUser } from '../../store/slices/authSlice.js'
import { selectCartCount } from '../../store/slices/cartSlice.js'
import { MOCK_CATEGORIES } from '../../data/mockData.js'
import './Navbar.css'

/* ── Inline SVGs ─────────────────────────────────────── */
const ISearch  = () => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
const ICart    = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
const IHeart   = () => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
const IBell    = () => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
const ISun     = () => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
const IMoon    = () => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
const IMenu    = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="8" x2="21" y2="8"/><line x1="3" y1="16" x2="21" y2="16"/></svg>
const IClose   = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
const IChevron = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
const ILogout  = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
const IUser    = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
const IBox     = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
const IGrid    = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
const IShield  = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
const IUsers   = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
const ILayout  = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>

/* ── Role configs ────────────────────────────────────── */
const VENDOR_NAV = [
  ['/', 'Home', true], ['/shop','Shop'],
  ['/vendor','Dashboard',true], ['/vendor/products','Products'], ['/vendor/orders','Orders'],
]
const ADMIN_NAV = [
  ['/admin','Overview',true],['/admin/vendors','Vendors'],
  ['/admin/products','Products'],['/admin/users','Users'],
]
const GUEST_NAV = [['/', 'Home', true], ['/shop', 'Shop']]

const USER_MENU = {
  customer: [{ to:'/profile',   Icon:IUser,   label:'My Profile' },{ to:'/orders',    Icon:IBox,    label:'My Orders' },{ to:'/favorites', Icon:IHeart,  label:'Favorites' }],
  vendor:   [{ to:'/vendor',    Icon:ILayout, label:'Dashboard' },{ to:'/vendor/products',Icon:IGrid,  label:'My Products'},{ to:'/vendor/orders',Icon:IBox,label:'Orders'},{ to:'/vendor/profile',Icon:IUser,label:'Profile'}],
  admin:    [{ to:'/admin',     Icon:IShield, label:'Admin Panel'},{ to:'/admin/vendors',Icon:IUsers, label:'Vendors'},{ to:'/admin/products',Icon:IGrid,label:'Products'},{ to:'/admin/profile',Icon:IUser,label:'Profile'}],
}

const ROLE_BADGE = {
  customer:{ label:'Customer', color:'#3b82f6' },
  vendor:  { label:'Vendor',   color:'#f59e0b' },
  admin:   { label:'Admin',    color:'#e63b2e' },
}

// Categories for the mega dropdown (exclude Food)
const SHOP_CATEGORIES = MOCK_CATEGORIES.filter(c => c.slug !== 'food')

const Navbar = () => {
  const dispatch   = useDispatch()
  const navigate   = useNavigate()
  const { isAuthenticated, user } = useSelector(s => s.auth)
  const { theme }  = useSelector(s => s.ui)
  const cartCount  = useSelector(selectCartCount)
  const unread     = useSelector(s => s.notifications.unreadCount)

  const [scrolled,   setScrolled]   = useState(false)
  const [searchVal,  setSearchVal]  = useState('')
  const [showSearch, setShowSearch] = useState(false)
  const [userMenu,   setUserMenu]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [shopDrop,   setShopDrop]   = useState(false)
  const shopRef = useRef(null)

  const role      = isAuthenticated ? (user?.role || 'customer') : 'guest'
  const isCustomer= role === 'customer'
  const isGuest   = role === 'guest'
  const dropItems = USER_MENU[role] || []
  const badge     = ROLE_BADGE[role]

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  // Close shop dropdown on outside click
  useEffect(() => {
    const fn = (e) => { if (shopRef.current && !shopRef.current.contains(e.target)) setShopDrop(false) }
    document.addEventListener('mousedown', fn)
    return () => document.removeEventListener('mousedown', fn)
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchVal.trim()) { navigate(`/shop?search=${searchVal}`); setShowSearch(false); setSearchVal('') }
  }
  const handleLogout = () => { dispatch(logoutUser()); setUserMenu(false); navigate('/') }

  // ── Render nav links based on role ───────────────────
  const renderDesktopNav = () => {
    if (role === 'vendor') return VENDOR_NAV.map(([to, label, end]) => (
      <NavLink key={to+label} to={to} end={!!end} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>{label}</NavLink>
    ))
    if (role === 'admin') return ADMIN_NAV.map(([to, label, end]) => (
      <NavLink key={to+label} to={to} end={!!end} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>{label}</NavLink>
    ))

    // guest + customer: Home | Shop (with mega dropdown) | My Orders | Favorites
    return (
      <>
        <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Home</NavLink>

        {/* Shop with categories dropdown */}
        <div className="nav-shop-wrap" ref={shopRef}>
          <button
            className={`nav-link nav-shop-btn ${location.pathname.startsWith('/shop') ? 'active' : ''}`}
            onClick={() => setShopDrop(!shopDrop)}>
            Shop <IChevron />
          </button>
          {shopDrop && (
            <div className="shop-dropdown" onClick={() => setShopDrop(false)}>
              <div className="sd-all">
                <Link to="/shop" className="sd-all-link">
                  <span>All Products</span>
                  <small>Browse everything</small>
                </Link>
              </div>
              <div className="sd-categories">
                {SHOP_CATEGORIES.map(cat => (
                  <Link key={cat.id} to={`/shop/${cat.slug}`} className="sd-cat">
                    
                    <div>
                      <strong>{cat.name}</strong>
                      <small>{cat.count} products</small>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {isAuthenticated && (
          <NavLink to="/orders"    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>My Orders</NavLink>
        )}
        {isAuthenticated && (
          <NavLink to="/favorites" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Favorites</NavLink>
        )}
      </>
    )
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      {/* Topbar */}
      <div className="navbar__topbar">
        <div className="container navbar__topbar-inner">
          <span>Free shipping on orders over $99</span>
          <span>24/7 Support · Easy Returns</span>
        </div>
      </div>

      <div className="navbar__main">
        <div className="container navbar__inner">
          <Link to="/" className="navbar__logo">
            <span className="logo-icon">S</span>
            <span className="logo-text">Shop<span>Verse</span></span>
          </Link>

          <nav className="navbar__links">{renderDesktopNav()}</nav>

          <div className="navbar__actions">
            {role !== 'admin' && (
              <button className="nav-icon-btn" onClick={() => setShowSearch(!showSearch)}><ISearch /></button>
            )}

            <button className="nav-icon-btn" onClick={() => dispatch(toggleTheme())}>
              {theme === 'dark' ? <ISun /> : <IMoon />}
            </button>

            {isAuthenticated && (role === 'vendor' || role === 'admin') && (
              <button className="nav-icon-btn notif-btn">
                <IBell />
                {unread > 0 && <span className="notif-badge">{unread}</span>}
              </button>
            )}

            {(isGuest || isCustomer) && (
              <Link to={isAuthenticated ? '/favorites' : '#'} className="nav-icon-btn fav-btn"
                onClick={!isAuthenticated ? (e) => { e.preventDefault(); dispatch(openAuthModal('login')) } : undefined}>
                <IHeart />
              </Link>
            )}

            {(isGuest || isCustomer) && (
              <Link to="/cart" className="nav-icon-btn cart-btn">
                <ICart />
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </Link>
            )}

            {isAuthenticated ? (
              <div className="user-menu-wrap"
                onMouseEnter={() => setUserMenu(true)}
                onMouseLeave={() => setUserMenu(false)}>
                <button className="nav-avatar" style={{ background: badge?.color }}>
                  {user?.name?.[0]?.toUpperCase() || 'U'}
                </button>
                {userMenu && (
                  <div className="user-dropdown">
                    <div className="ud-header">
                      <strong>{user?.name}</strong>
                      <small>{user?.email}</small>
                      <span className="ud-role-badge" style={{ background: badge?.color }}>{badge?.label}</span>
                    </div>
                    {dropItems.map(({ to, Icon, label }) => (
                      <Link key={to} to={to} className="ud-item" onClick={() => setUserMenu(false)}>
                        <Icon /> {label}
                      </Link>
                    ))}
                    <div className="ud-divider" />
                    <button className="ud-item ud-logout" onClick={handleLogout}>
                      <ILogout /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button className="btn-primary nav-login-btn" onClick={() => dispatch(openAuthModal('login'))}>
                Sign In
              </button>
            )}

            <button className="nav-icon-btn mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <IClose /> : <IMenu />}
            </button>
          </div>
        </div>
      </div>

      {/* Search bar */}
      {showSearch && (
        <div className="navbar__search">
          <div className="container">
            <form onSubmit={handleSearch} className="search-form">
              <input value={searchVal} onChange={e => setSearchVal(e.target.value)}
                placeholder="Search products, categories..." autoFocus />
              <button type="submit"><ISearch /></button>
            </form>
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="navbar__mobile">
          <div className="container">
            <Link to="/"         className="mobile-link" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link to="/shop"     className="mobile-link" onClick={() => setMobileOpen(false)}>Shop</Link>
            {SHOP_CATEGORIES.map(c => (
              <Link key={c.id} to={`/shop/${c.slug}`} className="mobile-link mobile-link--sub"
                onClick={() => setMobileOpen(false)}>
                {c.icon} {c.name}
              </Link>
            ))}
            {isAuthenticated && role === 'customer' && <>
              <Link to="/orders"    className="mobile-link" onClick={() => setMobileOpen(false)}>My Orders</Link>
              <Link to="/favorites" className="mobile-link" onClick={() => setMobileOpen(false)}>Favorites</Link>
            </>}
            {isAuthenticated && role === 'vendor' && VENDOR_NAV.slice(2).map(([to,l]) => (
              <Link key={to} to={to} className="mobile-link" onClick={() => setMobileOpen(false)}>{l}</Link>
            ))}
            {isAuthenticated && role === 'admin' && ADMIN_NAV.map(([to,l]) => (
              <Link key={to} to={to} className="mobile-link" onClick={() => setMobileOpen(false)}>{l}</Link>
            ))}
            {!isAuthenticated
              ? <button className="btn-primary mobile-signin" onClick={() => { dispatch(openAuthModal('login')); setMobileOpen(false) }}>Sign In</button>
              : <button className="mobile-link mobile-logout" onClick={handleLogout}>Logout</button>
            }
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
