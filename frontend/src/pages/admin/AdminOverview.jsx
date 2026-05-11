import React, { useEffect } from 'react'
import { IPackage, IDollar, ITrend, IEye, ICheck, IAlertTriangle, IPlus, IEdit, ITrash, ISearch, IClose, IUsers, IUser, IShield, IGrid, IStar, IBag, ILayout } from '../../components/common/Icons.jsx'
import { useAdmin } from '../../hooks/useAdmin.js'
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx'
import './AdminOverview.css'

const AdminOverview = () => {
  const {
    pendingVendors, pendingProducts, loading,
    fetchPending, fetchProducts, vendorAction, productAction,
  } = useAdmin()

  useEffect(() => {
    fetchPending()
    fetchProducts('Pending')
  }, [])

  const STATS = [
    { icon: IUsers,      label: 'Pending Vendors',  value: pendingVendors.length, color: '#f59e0b' },
    { icon: IPackage,    label: 'Pending Products',  value: pendingProducts.length, color: '#3b82f6' },
    { icon: IAlertTriangle, label: 'Needs Action', value: pendingVendors.length + pendingProducts.length, color: '#e63b2e' },
    { icon: ICheck,      label: 'Ready to Review',   value: pendingVendors.length + pendingProducts.length, color: '#22c55e' },
  ]

  if (loading) return (
    <div style={{display:'flex',justifyContent:'center',padding:'60px 0'}}>
      <LoadingSpinner size="lg" />
    </div>
  )

  return (
    <div className="admin-overview">
      <div className="ao-header">
        <div>
          <span className="section-label">Admin Panel</span>
          <h1 className="section-title">Overview</h1>
        </div>
        {(pendingVendors.length + pendingProducts.length) > 0 && (
          <div className="ao-alert">
            <IAlertTriangle />
            {pendingVendors.length + pendingProducts.length} items need attention
          </div>
        )}
      </div>

      <div className="ao-stats">
        {STATS.map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="ao-stat" style={{ '--s-color': color }}>
            <div className="ao-stat-icon"><Icon /></div>
            <div>
              <span>{label}</span>
              <strong>{value}</strong>
              <em><ITrend /> Live count</em>
            </div>
          </div>
        ))}
      </div>

      <div className="ao-grid">
        {/* Pending Vendors */}
        <div className="ao-card">
          <div className="ao-card-head">
            <h3>
              Pending Vendors
              {pendingVendors.length > 0 && <span className="ao-badge">{pendingVendors.length}</span>}
            </h3>
          </div>
          {pendingVendors.length === 0 ? (
            <div className="ao-empty"><ICheck size={28}/><p>All clear!</p></div>
          ) : pendingVendors.map(v => (
            <div key={v.id} className="ao-approval-row">
              <div className="ao-ar-info">
                <div className="ao-ar-avatar">{v.fullName?.[0] || 'V'}</div>
                <div>
                  <strong>{v.fullName}</strong>
                  <span>{v.email}</span>
                </div>
              </div>
              <div className="ao-ar-btns">
                <button className="ao-approve" onClick={() => vendorAction(v.id, 'approve')} title="Approve">
                  <ICheck />
                </button>
                <button className="ao-reject" onClick={() => vendorAction(v.id, 'reject')} title="Reject">
                  <IClose />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pending Products */}
        <div className="ao-card">
          <div className="ao-card-head">
            <h3>
              Pending Products
              {pendingProducts.length > 0 && <span className="ao-badge">{pendingProducts.length}</span>}
            </h3>
          </div>
          {pendingProducts.length === 0 ? (
            <div className="ao-empty"><ICheck size={28}/><p>All clear!</p></div>
          ) : pendingProducts.map(p => (
            <div key={p.id} className="ao-approval-row">
              <div className="ao-ar-info">
                {p.imageUrl && <img src={p.imageUrl} alt={p.name} className="ao-ar-img" />}
                <div>
                  <strong>{p.name}</strong>
                  <span>{p.vendorName || p.vendorEmail} · ${p.price}</span>
                </div>
              </div>
              <div className="ao-ar-btns">
                <button className="ao-approve" onClick={() => productAction(p.id, 'approve')}><ICheck /></button>
                <button className="ao-reject"  onClick={() => productAction(p.id, 'reject')}><IClose /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AdminOverview
