import React, { useEffect, useState } from 'react'
import { IPackage, IDollar, ITrend, IEye, ICheck, IAlertTriangle, IPlus, IEdit, ITrash, ISearch, IClose, IUsers, IUser, IShield, IGrid, IStar, IBag, ILayout } from '../../components/common/Icons.jsx'
import { useAdmin } from '../../hooks/useAdmin.js'
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx'
import './AdminProducts.css'

const TABS = ['Pending', 'Approved', 'Rejected']

const AdminProducts = () => {
  const { pendingProducts, loading, fetchProducts, productAction } = useAdmin()
  const [activeStatus, setActiveStatus] = useState('Pending')
  const [search, setSearch] = useState('')

  useEffect(() => { fetchProducts(activeStatus) }, [activeStatus])

  const filtered = pendingProducts.filter(p =>
    (p.name || '').toLowerCase().includes(search.toLowerCase()) ||
    (p.vendorName || p.vendorEmail || '').toLowerCase().includes(search.toLowerCase())
  )

  const STATUS_CFG = {
    Approved: { color:'#22c55e', bg:'rgba(34,197,94,0.1)'  },
    Pending:  { color:'#f59e0b', bg:'rgba(245,158,11,0.1)' },
    Rejected: { color:'#ef4444', bg:'rgba(239,68,68,0.1)'  },
  }

  return (
    <div className="admin-products-page">
      <div>
        <span className="section-label">Admin Panel</span>
        <h1 className="section-title">Products</h1>
      </div>

      {/* Status tabs */}
      <div className="ap-tabs">
        {TABS.map(t => (
          <button key={t}
            className={`ap-tab ${activeStatus === t ? 'active' : ''}`}
            style={activeStatus === t ? { color: STATUS_CFG[t].color, borderBottomColor: STATUS_CFG[t].color } : {}}
            onClick={() => setActiveStatus(t)}>
            {t}
          </button>
        ))}
      </div>

      <div className="ap-toolbar">
        <div className="ap-search">
          <ISearch />
          <input placeholder="Search products or vendor…" value={search}
            onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      {loading ? (
        <div style={{ display:'flex', justifyContent:'center', padding:60 }}>
          <LoadingSpinner size="lg" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-placeholder">
          <ICheck size={40} style={{ color: '#22c55e' }} />
          <p>No {activeStatus.toLowerCase()} products</p>
        </div>
      ) : (
        <div className="ap-table">
          <div className="ap-head">
            <span>Product</span>
            <span>Vendor</span>
            <span>Price</span>
            <span>Category</span>
            <span>Status</span>
            {activeStatus === 'Pending' && <span>Actions</span>}
          </div>
          {filtered.map(p => {
            const status = p.status || activeStatus
            const cfg    = STATUS_CFG[status] || STATUS_CFG.Pending
            return (
              <div key={p.id} className="ap-row" style={{ gridTemplateColumns: activeStatus === 'Pending' ? '2.5fr 1.5fr 0.8fr 1fr 1fr 90px' : '2.5fr 1.5fr 0.8fr 1fr 1fr' }}>
                <div className="ap-product">
                  {p.imageUrl && <img src={p.imageUrl} alt={p.name} />}
                  <div>
                    <strong>{p.name}</strong>
                    <span>{p.description?.slice(0,50)}{p.description?.length > 50 ? '…' : ''}</span>
                  </div>
                </div>
                <span className="ap-vendor">{p.vendorName || p.vendorEmail || '—'}</span>
                <span style={{ fontFamily:'var(--font-display)', fontSize:18 }}>${p.price}</span>
                <span style={{ fontSize:13, color:'var(--text-muted)' }}>{p.category || '—'}</span>
                <span className="ap-status" style={{ color: cfg.color, background: cfg.bg }}>
                  {status}
                </span>
                {activeStatus === 'Pending' && (
                  <div className="ap-actions">
                    <button className="ap-btn approve" title="Approve"
                      onClick={() => productAction(p.id, 'approve')}>
                      <ICheck />
                    </button>
                    <button className="ap-btn reject" title="Reject"
                      onClick={() => productAction(p.id, 'reject')}>
                      <IClose />
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default AdminProducts
