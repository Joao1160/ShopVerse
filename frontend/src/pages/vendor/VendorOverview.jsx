import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useVendorAnalytics } from '../../hooks/useVendorAnalytics.js'
import { useNotifications } from '../../hooks/useNotifications.js'
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx'
import { IDollar, IPackage, ITrend, IEye, ICheck, IAlertTriangle } from '../../components/common/Icons.jsx'
import './VendorOverview.css'

const VendorOverview = () => {
  const { summary, orders, bestProducts, loading, fetchAll } = useVendorAnalytics()
  const { items: notifs, unreadCount, fetchAll: fetchNotifs, markRead } = useNotifications()

  useEffect(() => {
    fetchAll()
    fetchNotifs()
  }, [])

  const STATS = [
    { Icon: IDollar,   label: 'Total Revenue',  value: summary ? `$${Number(summary.totalSales ?? 0).toFixed(2)}` : '—',  color: '#22c55e' },
    { Icon: IPackage,  label: 'Total Orders',   value: summary?.totalOrders   ?? '—', color: '#3b82f6' },
    { Icon: ITrend,    label: 'Items Sold',      value: summary?.totalItemsSold ?? '—', color: '#f59e0b' },
    { Icon: IEye,      label: 'Best Products',   value: bestProducts.length,            color: '#a855f7' },
  ]

  const STATUS_C = { paid:'#22c55e', pending:'#f59e0b', shipped:'#3b82f6', delivered:'#22c55e', cancelled:'#ef4444' }

  return (
    <div className="vendor-overview">
      <div className="vo-header">
        <span className="section-label">Vendor Panel</span>
        <h1 className="section-title">Overview</h1>
      </div>

      {/* Stats from Analytics API */}
      <div className="vo-stats">
        {STATS.map(({ Icon, label, value, color }) => (
          <div key={label} className="vo-stat" style={{ '--s-color': color }}>
            <div className="vo-stat-icon"><Icon w={20} h={20} /></div>
            <div>
              <span>{label}</span>
              <strong>{loading ? '…' : value}</strong>
            </div>
          </div>
        ))}
      </div>

      <div className="vo-grid">
        {/* Recent Orders from Analytics */}
        <div className="vo-card">
          <div className="vc-head">
            <h3>Recent Orders</h3>
            <Link to="/vendor/orders" className="vc-action">View All →</Link>
          </div>
          {loading ? (
            <div style={{ display:'flex', justifyContent:'center', padding:32 }}><LoadingSpinner /></div>
          ) : orders.length === 0 ? (
            <div className="empty-placeholder" style={{ padding:'28px 0' }}><p>No orders yet</p></div>
          ) : orders.slice(0, 5).map(o => (
            <div key={o.orderId} className="vo-order-row">
              <div>
                <strong>#{o.orderId}</strong>
                <span>{o.customerName} · {o.orderDate ? new Date(o.orderDate).toLocaleDateString() : ''}</span>
              </div>
              <div className="vor-right">
                <strong>${Number(o.vendorTotal ?? 0).toFixed(2)}</strong>
              </div>
            </div>
          ))}
        </div>

        {/* Notifications from API */}
        <div className="vo-card">
          <div className="vc-head">
            <h3>Notifications {unreadCount > 0 && <span className="vo-unread-badge">{unreadCount}</span>}</h3>
            <span className="vo-live"><span className="ss-dot pulse" /> Live</span>
          </div>
          <div className="vo-feed">
            {notifs.length === 0 ? (
              <div className="vof-item">
                <div className="vof-icon"><ICheck w={14} h={14} /></div>
                <div><strong>All caught up!</strong><p>New order notifications will appear here.</p></div>
              </div>
            ) : notifs.slice(0, 5).map(n => {
              const isRead = n.isRead ?? n.IsRead ?? false
              return (
                <div
                  key={n.id}
                  className={`vof-item ${!isRead ? 'unread' : ''}`}
                  onClick={() => !isRead && markRead(n.id)}
                  style={{ cursor: !isRead ? 'pointer' : 'default' }}
                >
                  <div className="vof-icon"><IAlertTriangle w={14} h={14} /></div>
                  <div>
                    <strong>{n.title}</strong>
                    <p>{n.message}</p>
                    <small>{n.createdAt ? new Date(n.createdAt).toLocaleTimeString() : ''}</small>
                  </div>
                  {!isRead && <span className="vof-unread-dot" />}
                </div>
              )
            })}
            <div className="vof-listening">
              <span className="ss-dot pulse" /> Listening for new orders…
            </div>
          </div>
        </div>

        {/* Best Selling Products */}
        <div className="vo-card" style={{ gridColumn:'1 / -1' }}>
          <div className="vc-head">
            <h3>Best Selling Products</h3>
            <Link to="/vendor/products" className="vc-action">Manage →</Link>
          </div>
          {bestProducts.length === 0 ? (
            <div className="empty-placeholder" style={{ padding:'28px 0' }}>
              <p>No sales data yet. Start getting orders!</p>
            </div>
          ) : (
            <div className="vo-best-grid">
              {bestProducts.slice(0, 6).map((p, i) => (
                <div key={p.productId} className="vo-best-item">
                  <span className="vo-best-rank">#{i + 1}</span>
                  <div className="vo-best-info">
                    <strong>{p.productName}</strong>
                    <span>{p.quantitySold} sold</span>
                  </div>
                  <span className="vo-best-revenue">${Number(p.revenue ?? 0).toFixed(2)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default VendorOverview
