import React from 'react'
import { Outlet, NavLink } from 'react-router-dom'
import { useNotifications } from '../../hooks/useNotifications.js'
import { IGrid, IPackage, IBag, IUser } from '../../components/common/Icons.jsx'
import './VendorLayout.css'

const VENDOR_NAV = [
  { to:'/vendor',          Icon:IGrid,    label:'Overview', end:true },
  { to:'/vendor/products', Icon:IPackage, label:'Products' },
  { to:'/vendor/orders',   Icon:IBag,     label:'Orders' },
  { to:'/vendor/profile',  Icon:IUser,    label:'Profile' },
]

const VendorLayout = () => {
  const { unreadCount } = useNotifications()
  return (
    <div className="vendor-layout">
      <div className="container vendor-layout__inner">
        <aside className="vendor-sidebar">
          <div className="vs-brand">
            <span className="vs-dot" />
            <div><strong>Vendor Panel</strong><small>Management Console</small></div>
          </div>
          <nav className="vs-nav">
            {VENDOR_NAV.map(({ to, Icon, label, end }) => (
              <NavLink key={to} to={to} end={end}
                className={({ isActive }) => `vs-link ${isActive ? 'active' : ''}`}>
                <Icon w={16} h={16} />
                <span>{label}</span>
                {label === 'Overview' && unreadCount > 0 && <span className="vs-badge">{unreadCount}</span>}
              </NavLink>
            ))}
          </nav>
          <div className="vs-footer">
            <div className="vs-socket"><span className="ss-dot pulse" /><small>Live socket connected</small></div>
          </div>
        </aside>
        <main className="vendor-content"><Outlet /></main>
      </div>
    </div>
  )
}
export default VendorLayout
