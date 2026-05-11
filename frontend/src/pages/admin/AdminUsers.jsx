import React, { useEffect, useState } from 'react'
import { IPackage, IDollar, ITrend, IEye, ICheck, IAlertTriangle, IPlus, IEdit, ITrash, ISearch, IClose, IUsers, IUser, IShield, IGrid, IStar, IBag, ILayout } from '../../components/common/Icons.jsx'
import { useAdmin } from '../../hooks/useAdmin.js'
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx'
import './AdminUsers.css'

const AdminUsers = () => {
  const { users, loading, fetchUsers, userStatusAction } = useAdmin()
  const [search,  setSearch]  = useState('')
  const [roleTab, setRoleTab] = useState('all')

  useEffect(() => { fetchUsers() }, [])

  const filtered = users
    .filter(u => roleTab === 'all' || (u.role || '').toLowerCase() === roleTab)
    .filter(u =>
      (u.fullName || '').toLowerCase().includes(search.toLowerCase()) ||
      (u.email    || '').toLowerCase().includes(search.toLowerCase())
    )

  const ROLE_CFG = {
    admin:    { color:'#e63b2e', bg:'rgba(230,59,46,0.1)'  },
    vendor:   { color:'#f59e0b', bg:'rgba(245,158,11,0.1)' },
    customer: { color:'#3b82f6', bg:'rgba(59,130,246,0.1)' },
  }

  return (
    <div className="admin-users-page">
      <div>
        <span className="section-label">Admin Panel</span>
        <h1 className="section-title">Users</h1>
      </div>

      {/* Role filter tabs */}
      <div className="au-tabs">
        {['all','customer','vendor','admin'].map(r => (
          <button key={r} className={`au-tab ${roleTab === r ? 'active' : ''}`}
            onClick={() => setRoleTab(r)}>
            {r === 'all' ? 'All Users' : r.charAt(0).toUpperCase() + r.slice(1) + 's'}
            <span className="au-count">
              {r === 'all'
                ? users.length
                : users.filter(u => (u.role||'').toLowerCase() === r).length}
            </span>
          </button>
        ))}
      </div>

      <div className="au-toolbar">
        <div className="au-search">
          <ISearch />
          <input placeholder="Search by name or email…" value={search}
            onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      {loading ? (
        <div style={{ display:'flex', justifyContent:'center', padding:60 }}>
          <LoadingSpinner size="lg" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-placeholder">
          <IUser size={40} />
          <p>No users found</p>
        </div>
      ) : (
        <div className="au-table">
          <div className="au-head">
            <span>User</span>
            <span>Email</span>
            <span>Role</span>
            <span>Status</span>
            <span>Actions</span>
          </div>
          {filtered.map(u => {
            const role     = (u.role || 'customer').toLowerCase()
            const roleCfg  = ROLE_CFG[role] || ROLE_CFG.customer
            const isActive = u.isActive ?? true

            return (
              <div key={u.id} className="au-row">
                <div className="au-user-info">
                  <div className="au-avatar" style={{ background: roleCfg.color }}>
                    {(u.fullName || 'U')[0].toUpperCase()}
                  </div>
                  <div>
                    <strong>{u.fullName}</strong>
                    <span>ID: {u.id}</span>
                  </div>
                </div>

                <span className="au-email">{u.email}</span>

                <span className="au-role" style={{ color: roleCfg.color, background: roleCfg.bg }}>
                  {role.charAt(0).toUpperCase() + role.slice(1)}
                </span>

                <span className="au-status" style={{
                  color:      isActive ? '#22c55e' : '#ef4444',
                  background: isActive ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
                }}>
                  {isActive ? 'Active' : 'Suspended'}
                </span>

                <button
                  className={`au-action-btn ${isActive ? 'suspend' : 'activate'}`}
                  onClick={() => userStatusAction(u.id, isActive ? 'deactivate' : 'activate')}
                  title={isActive ? 'Suspend user' : 'Activate user'}>
                  <IShield />
                  {isActive ? 'Suspend' : 'Activate'}
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default AdminUsers
