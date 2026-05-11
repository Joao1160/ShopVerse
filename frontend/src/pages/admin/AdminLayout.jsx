import React from 'react'
import { Outlet, NavLink } from 'react-router-dom'
import { IGrid, IUsers, IPackage, IUser, IShield } from '../../components/common/Icons.jsx'
import './AdminLayout.css'

const ADMIN_NAV = [
  { to:'/admin',           Icon:IGrid,    label:'Overview', end:true },
  { to:'/admin/vendors',   Icon:IShield,  label:'Vendors' },
  { to:'/admin/products',  Icon:IPackage, label:'Products' },
  { to:'/admin/users',     Icon:IUsers,   label:'Users' },
  { to:'/admin/profile',   Icon:IUser,    label:'Profile' },
]

const AdminLayout = () => (
  <div className="admin-layout">
    <div className="container admin-layout__inner">
      <aside className="admin-sidebar">
        <div className="as-brand">
          <div className="as-logo"><IShield w={18} h={18} /></div>
          <div><strong>Admin Console</strong><small>Full Access</small></div>
        </div>
        <nav className="as-nav">
          {ADMIN_NAV.map(({ to, Icon, label, end }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) => `as-link ${isActive ? 'active' : ''}`}>
              <Icon w={15} h={15} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="admin-content"><Outlet /></main>
    </div>
  </div>
)
export default AdminLayout
