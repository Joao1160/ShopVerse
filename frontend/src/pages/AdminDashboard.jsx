import React, { useState } from 'react'
import './AdminDashboard.css'

const PENDING_VENDORS = [
  { id: 'v1', name: 'TechGadgets Co.', email: 'tech@gadgets.com', since: 'Apr 30', products: 0 },
  { id: 'v2', name: 'FreshMeats LLC',   email: 'info@freshmeats.com', since: 'Apr 29', products: 0 },
  { id: 'v3', name: 'SportElite Hub',   email: 'sport@elite.com', since: 'Apr 28', products: 0 },
]

const PENDING_PRODUCTS = [
  { id: 1, name: 'Ultra HD Smart Watch', vendor: 'TechZone', price: 299, category: 'Electronics', image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=80' },
  { id: 2, name: 'Organic Beef Ribs',    vendor: 'FreshMeats LLC', price: 65, category: 'Food', image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=80' },
  { id: 3, name: 'Pro Goalkeeper Gloves', vendor: 'SportElite', price: 89, category: 'Sports', image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=80' },
]

const ALL_VENDORS = [
  { id: 'va1', name: 'TimeCraft', email: 'time@craft.com', status: 'active', products: 12, revenue: '$8,420' },
  { id: 'va2', name: 'LuxTime',   email: 'lux@time.com',   status: 'active', products: 8,  revenue: '$5,100' },
  { id: 'va3', name: 'SportZone', email: 'sport@zone.com', status: 'active', products: 24, revenue: '$3,800' },
  { id: 'va4', name: 'MeatMasters', email: 'meat@masters.com', status: 'suspended', products: 5, revenue: '$1,200' },
]

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview')
  const [vendors, setVendors] = useState(PENDING_VENDORS)
  const [products, setProducts] = useState(PENDING_PRODUCTS)

  const approveVendor = (id) => setVendors(v => v.filter(x => x.id !== id))
  const rejectVendor  = (id) => setVendors(v => v.filter(x => x.id !== id))
  const approveProduct = (id) => setProducts(p => p.filter(x => x.id !== id))
  const rejectProduct  = (id) => setProducts(p => p.filter(x => x.id !== id))

  const STATS = [
    { icon: FiUsers,      label: 'Total Vendors',   value: '48',       sub: '3 pending' },
    { icon: FiPackage,    label: 'Total Products',  value: '1,284',    sub: `${products.length} pending` },
    { icon: FiDollarSign, label: 'Platform Revenue', value: '$84,200', sub: '+22% this month' },
    { icon: FiUsers,      label: 'Customers',       value: '12,840',   sub: '+180 this week' },
  ]

  return (
    <div className="admin-dashboard">
      <div className="container">
        <div className="ad-header">
          <div>
            <span className="section-label">Admin Panel</span>
            <h1 className="section-title">Admin <span>Dashboard</span></h1>
          </div>
          {(vendors.length > 0 || products.length > 0) && (
            <div className="ad-alert">
              <FiAlertTriangle />
              <span>{vendors.length + products.length} items need your attention</span>
            </div>
          )}
        </div>

        <div className="ad-tabs">
          {['overview', 'vendors', 'products', 'users'].map(t => (
            <button key={t} className={`vd-tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
              {t === 'vendors' && vendors.length > 0 && <span className="tab-badge">{vendors.length}</span>}
              {t === 'products' && products.length > 0 && <span className="tab-badge">{products.length}</span>}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <>
            <div className="vd-stats">
              {STATS.map(({ icon: Icon, label, value, sub }) => (
                <div key={label} className="vd-stat-card">
                  <div className="vsc-icon"><Icon /></div>
                  <div className="vsc-body">
                    <span>{label}</span>
                    <strong>{value}</strong>
                    <div className="vsc-change up"><FiTrendingUp /> {sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="vd-grid-2">
              {/* Pending Vendors */}
              <div className="vd-card">
                <div className="vc-head">
                  <h3>Pending Vendors <span className="tab-badge">{vendors.length}</span></h3>
                </div>
                {vendors.length === 0 ? (
                  <div className="empty-state"><FiCheck size={32} /><p>All caught up!</p></div>
                ) : vendors.map(v => (
                  <div key={v.id} className="approval-row">
                    <div className="ar-info">
                      <div className="ar-avatar">{v.name[0]}</div>
                      <div>
                        <strong>{v.name}</strong>
                        <span>{v.email} · Applied {v.since}</span>
                      </div>
                    </div>
                    <div className="ar-actions">
                      <button className="ar-approve" onClick={() => approveVendor(v.id)}><FiCheck /></button>
                      <button className="ar-reject" onClick={() => rejectVendor(v.id)}><FiX /></button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pending Products */}
              <div className="vd-card">
                <div className="vc-head">
                  <h3>Pending Products <span className="tab-badge">{products.length}</span></h3>
                </div>
                {products.length === 0 ? (
                  <div className="empty-state"><FiCheck size={32} /><p>All caught up!</p></div>
                ) : products.map(p => (
                  <div key={p.id} className="approval-row">
                    <div className="ar-info">
                      <img src={p.image} alt={p.name} className="ar-img" />
                      <div>
                        <strong>{p.name}</strong>
                        <span>{p.vendor} · ${p.price} · {p.category}</span>
                      </div>
                    </div>
                    <div className="ar-actions">
                      <button className="ar-approve" onClick={() => approveProduct(p.id)}><FiCheck /></button>
                      <button className="ar-reject" onClick={() => rejectProduct(p.id)}><FiX /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'vendors' && (
          <div className="vd-card">
            <div className="vc-head">
              <h3>All Vendors</h3>
              <div className="search-mini">
                <FiSearch />
                <input placeholder="Search vendors..." />
              </div>
            </div>
            <div className="products-table">
              <div className="pt-head" style={{ gridTemplateColumns: '2fr 2fr 1fr 1fr 1fr 100px' }}>
                <span>Vendor</span><span>Email</span><span>Products</span><span>Revenue</span><span>Status</span><span>Actions</span>
              </div>
              {ALL_VENDORS.map(v => (
                <div key={v.id} className="pt-row" style={{ gridTemplateColumns: '2fr 2fr 1fr 1fr 1fr 100px' }}>
                  <div className="ptr-product">
                    <div className="ar-avatar sm">{v.name[0]}</div>
                    <strong>{v.name}</strong>
                  </div>
                  <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{v.email}</span>
                  <span>{v.products}</span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 16 }}>{v.revenue}</span>
                  <span className={`ptr-status ${v.status === 'active' ? 'approved' : 'pending'}`}>{v.status}</span>
                  <div className="ptr-actions">
                    <button className="ptr-btn edit"><FiShield /></button>
                    <button className="ptr-btn delete"><FiX /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="vd-card">
            <div className="vc-head"><h3>Pending Product Approvals</h3></div>
            {products.length === 0 ? (
              <div className="empty-state" style={{ padding: '60px 0' }}>
                <FiCheck size={48} color="var(--accent)" />
                <p>No pending products!</p>
              </div>
            ) : products.map(p => (
              <div key={p.id} className="approval-row large">
                <div className="ar-info">
                  <img src={p.image} alt={p.name} className="ar-img lg" />
                  <div>
                    <strong>{p.name}</strong>
                    <span>By {p.vendor} · ${p.price} · {p.category}</span>
                  </div>
                </div>
                <div className="ar-actions">
                  <button className="btn-primary ar-full-approve" onClick={() => approveProduct(p.id)}><FiCheck /> Approve</button>
                  <button className="btn-outline ar-full-reject" onClick={() => rejectProduct(p.id)}><FiX /> Reject</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'users' && (
          <div className="vd-card">
            <div className="vc-head">
              <h3>Users Management</h3>
            </div>
            <div className="empty-state" style={{ padding: '60px 0' }}>
              <FiUsers size={48} color="var(--text-muted)" />
              <p>User management panel</p>
              <small style={{ color: 'var(--text-muted)' }}>Connect to your backend API to load users</small>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminDashboard
