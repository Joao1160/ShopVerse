import React, { useEffect, useState } from 'react'
import { useAdmin } from '../../hooks/useAdmin.js'
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx'
import { ISearch, ICheck, IClose, IShield, IUser } from '../../components/common/Icons.jsx'
import toast from 'react-hot-toast'
import './AdminVendors.css'

const AdminVendors = () => {
  const {
    users, pendingVendors, loading,
    fetchUsers, fetchPending,
    vendorAction, userStatusAction,
    grantPermission, revokePermission,
    PERMISSIONS,
  } = useAdmin()

  const [search,    setSearch]    = useState('')
  const [tab,       setTab]       = useState('all')
  const [permModal, setPermModal] = useState(null) // vendor object

  useEffect(() => {
    fetchUsers()
    fetchPending()
  }, [])

  const vendors  = users.filter(u => (u.role || '').toLowerCase() === 'vendor')
  const source   = tab === 'pending' ? pendingVendors : vendors
  const filtered = source.filter(v =>
    (v.fullName || '').toLowerCase().includes(search.toLowerCase()) ||
    (v.email    || '').toLowerCase().includes(search.toLowerCase())
  )

  // Toggle a permission for a vendor
  const handleTogglePerm = async (vendor, perm) => {
    const hasPerm = (vendor.permissions || []).includes(perm)
    if (hasPerm) await revokePermission(vendor.id, perm)
    else         await grantPermission(vendor.id, perm)
  }

  return (
    <div className="admin-vendors">
      <div className="av-header">
        <div>
          <span className="section-label">Admin Panel</span>
          <h1 className="section-title">Vendors</h1>
        </div>
      </div>

      {/* Tabs */}
      <div className="av-tabs">
        <button className={`av-tab ${tab === 'all' ? 'active' : ''}`} onClick={() => setTab('all')}>
          All Vendors <span className="av-count">{vendors.length}</span>
        </button>
        <button className={`av-tab ${tab === 'pending' ? 'active' : ''}`} onClick={() => setTab('pending')}>
          Pending Approval
          {pendingVendors.length > 0 && <span className="av-count red">{pendingVendors.length}</span>}
        </button>
      </div>

      <div className="av-toolbar">
        <div className="av-search">
          <ISearch w={14} h={14} />
          <input placeholder="Search vendors…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      {loading ? (
        <div style={{ display:'flex', justifyContent:'center', padding:60 }}>
          <LoadingSpinner size="lg" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-placeholder">
          <IUser w={40} h={40} />
          <p>{tab === 'pending' ? 'No pending vendors' : 'No vendors found'}</p>
        </div>
      ) : (
        <div className="av-table">
          <div className="av-head">
            <span>Vendor</span>
            <span>Status</span>
            <span>Permissions</span>
            <span>Actions</span>
          </div>

          {filtered.map(v => {
            const isApproved = v.isApproved ?? false
            const isActive   = v.isActive   ?? true
            const perms      = v.permissions || []

            return (
              <div key={v.id} className="av-row">
                {/* Vendor info */}
                <div className="av-vendor-info">
                  <div className="av-avatar">{(v.fullName || 'V')[0].toUpperCase()}</div>
                  <div>
                    <strong>{v.fullName}</strong>
                    <span>{v.email}</span>
                  </div>
                </div>

                {/* Status badges */}
                <div className="av-badges">
                  <span className="av-badge" style={{
                    color:      isApproved ? '#22c55e' : '#f59e0b',
                    background: isApproved ? 'rgba(34,197,94,0.1)' : 'rgba(245,158,11,0.1)',
                  }}>
                    {isApproved ? 'Approved' : 'Pending'}
                  </span>
                  <span className="av-badge" style={{
                    color:      isActive ? '#3b82f6' : '#ef4444',
                    background: isActive ? 'rgba(59,130,246,0.1)' : 'rgba(239,68,68,0.1)',
                  }}>
                    {isActive ? 'Active' : 'Suspended'}
                  </span>
                </div>

                {/* Permission pills */}
                <div className="av-perms">
                  {Object.values(PERMISSIONS).map(perm => {
                    const has = perms.includes(perm)
                    const label = perm // "create_product", "update_product", "delete_product"
                      .split('_')
                      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                      .join(' ')  
                    return (
                      <button
                        key={perm}
                        className={`av-perm-pill ${has ? 'granted' : ''}`}
                        onClick={() => handleTogglePerm(v, perm)}
                        title={has ? `Revoke ${perm}` : `Grant ${perm}`}
                      >
                        {has ? 'Revoke' : 'Grant'} {label}
                      </button>
                    )
                  })}
                </div>

                {/* Action buttons */}
                <div className="av-actions">
                  {!isApproved && (
                    <button className="av-btn approve" title="Approve"
                      onClick={() => vendorAction(v.id, 'approve')}>
                      <ICheck w={14} h={14} />
                    </button>
                  )}
                  {isApproved && (
                    <button className="av-btn reject" title="Reject"
                      onClick={() => vendorAction(v.id, 'reject')}>
                      <IClose w={14} h={14} />
                    </button>
                  )}
                  <button
                    className={`av-btn ${isActive ? 'deactivate' : 'activate'}`}
                    title={isActive ? 'Suspend' : 'Activate'}
                    onClick={() => userStatusAction(v.id, isActive ? 'deactivate' : 'activate')}>
                    <IShield w={14} h={14} />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default AdminVendors
