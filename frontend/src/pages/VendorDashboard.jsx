import React, { useState, useEffect } from 'react'
import { useNotifications } from '../hooks/useNotifications.js'
import { MOCK_PRODUCTS } from '../data/mockData.js'
import './VendorDashboard.css'

const STATS = [
  { icon: FiDollarSign, label: 'Total Revenue', value: '$12,840', change: '+18%', up: true },
  { icon: FiPackage,    label: 'Total Orders',  value: '284',     change: '+24%', up: true },
  { icon: FiTrendingUp, label: 'Products',       value: '18',      change: '+3',   up: true },
  { icon: FiEye,        label: 'Total Views',    value: '9,420',   change: '+12%', up: true },
]

const RECENT_ORDERS = [
  { id: '#ORD-9821', customer: 'Ahmed H.', product: 'Prestige Chronograph', amount: 299, status: 'paid', time: '2m ago' },
  { id: '#ORD-9820', customer: 'Sara M.',  product: 'Smart Elite Pro',       amount: 349, status: 'paid', time: '15m ago' },
  { id: '#ORD-9819', customer: 'Omar K.',  product: 'Sapphire Watch',        amount: 189, status: 'pending', time: '1h ago' },
  { id: '#ORD-9818', customer: 'Lena R.',  product: 'Classic Leather Strap', amount: 245, status: 'paid', time: '3h ago' },
]

const VendorDashboard = () => {
  const { items: notifications, unreadCount, markAllRead } = useNotifications()
  const [activeTab, setActiveTab] = useState('overview')
  const [notifOpen, setNotifOpen] = useState(false)
  const [products] = useState(MOCK_PRODUCTS.slice(0, 5))

  // Simulate incoming socket notification
  useEffect(() => {
    const t = setTimeout(() => {
      // In real app, socket would dispatch this
    }, 2000)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="vendor-dashboard">
      <div className="container">
        {/* Header */}
        <div className="vd-header">
          <div>
            <span className="section-label">Vendor Panel</span>
            <h1 className="section-title">Dashboard</h1>
          </div>
          <div className="vd-header-actions">
            {/* Notifications bell */}
            <div className="notif-wrap">
              <button className="vd-notif-btn" onClick={() => { setNotifOpen(!notifOpen); if (!notifOpen) markAllRead() }}>
                <FiBell />
                {unreadCount > 0 && <span className="vd-notif-badge">{unreadCount}</span>}
              </button>
              {notifOpen && (
                <div className="notif-dropdown">
                  <div className="nd-header">
                    <strong>Notifications</strong>
                    <button onClick={markAllRead}>Mark all read</button>
                  </div>
                  {notifications.length === 0 ? (
                    <div className="nd-empty">No notifications yet</div>
                  ) : (
                    notifications.slice(0, 6).map(n => (
                      <div key={n.id} className={`nd-item ${!n.read ? 'unread' : ''}`}>
                        <div className="nd-icon"><FiAlertCircle /></div>
                        <div>
                          <strong>{n.title}</strong>
                          <p>{n.message}</p>
                          <small>{new Date(n.createdAt).toLocaleTimeString()}</small>
                        </div>
                      </div>
                    ))
                  )}
                  {/* Demo notification */}
                  {notifications.length === 0 && (
                    <div className="nd-item unread">
                      <div className="nd-icon"><FiDollarSign /></div>
                      <div>
                        <strong>New Order!</strong>
                        <p>Order #ORD-9821 — $299.00</p>
                        <small>Just now</small>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
            <button className="btn-primary add-product-btn"><FiPlus /> Add Product</button>
          </div>
        </div>

        {/* Tabs */}
        <div className="vd-tabs">
          {['overview', 'products', 'orders', 'analytics'].map(t => (
            <button key={t} className={`vd-tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <>
            {/* Stats Grid */}
            <div className="vd-stats">
              {STATS.map(({ icon: Icon, label, value, change, up }) => (
                <div key={label} className="vd-stat-card">
                  <div className="vsc-icon"><Icon /></div>
                  <div className="vsc-body">
                    <span>{label}</span>
                    <strong>{value}</strong>
                    <div className={`vsc-change ${up ? 'up' : 'down'}`}>
                      <FiTrendingUp /> {change} this month
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Orders + Top Products */}
            <div className="vd-grid-2">
              <div className="vd-card">
                <div className="vc-head">
                  <h3>Recent Orders</h3>
                  <button className="vc-action" onClick={() => setActiveTab('orders')}>View All</button>
                </div>
                <div className="recent-orders">
                  {RECENT_ORDERS.map(o => (
                    <div key={o.id} className="ro-row">
                      <div className="ro-info">
                        <strong>{o.id}</strong>
                        <span>{o.customer} · {o.product}</span>
                      </div>
                      <div className="ro-right">
                        <span className="ro-amount">${o.amount}</span>
                        <span className={`ro-status ${o.status}`}>{o.status}</span>
                        <small>{o.time}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="vd-card">
                <div className="vc-head">
                  <h3>Socket Status</h3>
                  <span className="socket-status connected"><span className="ss-dot" /> Live</span>
                </div>
                <div className="socket-feed">
                  <div className="sf-item">
                    <div className="sf-icon paid"><FiCheck /></div>
                    <div><strong>New sale!</strong><p>Prestige Chronograph — $299</p><small>2 min ago</small></div>
                  </div>
                  <div className="sf-item">
                    <div className="sf-icon paid"><FiCheck /></div>
                    <div><strong>New sale!</strong><p>Smart Elite Pro — $349</p><small>15 min ago</small></div>
                  </div>
                  <div className="sf-item">
                    <div className="sf-icon view"><FiEye /></div>
                    <div><strong>Product viewed</strong><p>Sapphire Watch — 12 new views</p><small>1 hour ago</small></div>
                  </div>
                  <div className="sf-empty">
                    <span className="ss-dot pulse" /> Listening for new events...
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'products' && (
          <div className="vd-card">
            <div className="vc-head">
              <h3>My Products</h3>
              <button className="btn-primary"><FiPlus /> Add Product</button>
            </div>
            <div className="products-table">
              <div className="pt-head">
                <span>Product</span><span>Price</span><span>Stock</span><span>Status</span><span>Actions</span>
              </div>
              {products.map(p => (
                <div key={p.id} className="pt-row">
                  <div className="ptr-product">
                    <img src={p.image} alt={p.name} />
                    <div>
                      <strong>{p.name}</strong>
                      <span>{p.category}</span>
                    </div>
                  </div>
                  <span className="ptr-price">${p.price}</span>
                  <span className={`ptr-stock ${p.stock < 10 ? 'low' : ''}`}>{p.stock} units</span>
                  <span className="ptr-status approved">Approved</span>
                  <div className="ptr-actions">
                    <button className="ptr-btn edit"><FiEdit2 /></button>
                    <button className="ptr-btn delete"><FiTrash2 /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="vd-card">
            <div className="vc-head"><h3>All Orders</h3></div>
            <div className="products-table">
              <div className="pt-head">
                <span>Order</span><span>Customer</span><span>Product</span><span>Amount</span><span>Status</span>
              </div>
              {RECENT_ORDERS.map(o => (
                <div key={o.id} className="pt-row">
                  <strong>{o.id}</strong>
                  <span>{o.customer}</span>
                  <span>{o.product}</span>
                  <span>${o.amount}</span>
                  <span className={`ro-status ${o.status}`}>{o.status}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="vd-card analytics-placeholder">
            <div className="vc-head"><h3>Analytics</h3></div>
            <div className="chart-placeholder">
              <FiTrendingUp size={48} />
              <p>Analytics charts would be displayed here using Recharts or Chart.js</p>
              <small>Revenue · Orders · Views over time</small>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default VendorDashboard
