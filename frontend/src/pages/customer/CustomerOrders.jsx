import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useOrders } from '../../hooks/useOrders.js'
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx'
import './CustomerOrders.css'

const STATUS_CFG = {
  processing: { label:'Processing', color:'#f59e0b', bg:'rgba(245,158,11,0.1)' },
  shipped:    { label:'Shipped',    color:'#3b82f6', bg:'rgba(59,130,246,0.1)' },
  delivered:  { label:'Delivered',  color:'#22c55e', bg:'rgba(34,197,94,0.1)' },
  cancelled:  { label:'Cancelled',  color:'#ef4444', bg:'rgba(239,68,68,0.1)' },
  pending:    { label:'Pending',    color:'#a855f7', bg:'rgba(168,85,247,0.1)' },
}

const CustomerOrders = () => {
  const { list, loading, error, fetchMine } = useOrders()
  const [expanded, setExpanded] = useState(null)

  useEffect(() => { fetchMine() }, [])

  if (loading) return (
    <div className="orders-page">
      <div className="container" style={{ display:'flex', justifyContent:'center', paddingTop:80 }}>
        <LoadingSpinner size="lg" />
      </div>
    </div>
  )

  return (
    <div className="orders-page">
      <div className="container">
        <div className="orders-header">
          <div>
            <span className="section-label">Account</span>
            <h1 className="section-title">My <span>Orders</span></h1>
          </div>
          <div className="orders-stats">
            <div className="ostat">
              <strong>{list.length}</strong>
              <span>Total Orders</span>
            </div>
          </div>
        </div>

        {error && (
          <div style={{ color:'#ef4444', marginBottom:16, fontFamily:'var(--font-ui)' }}>
            {error}
          </div>
        )}

        {list.length === 0 ? (
          <div className="empty-placeholder">
            <span style={{ fontSize:48 }}></span>
            <h3>No orders yet</h3>
            <p>Your orders will appear here after you make a purchase.</p>
            <Link to="/shop" className="btn-primary" style={{ marginTop:8 }}>
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {list.map(order => {
              const status = (order.status || 'pending').toLowerCase()
              const cfg    = STATUS_CFG[status] || STATUS_CFG.pending
              const isOpen = expanded === order.id
              // docs: orderDate field (not createdAt)
              const date   = order.orderDate ?? order.createdAt ?? ''

              return (
                <div key={order.id} className="order-card">
                  <div className="order-card__header"
                    onClick={() => setExpanded(isOpen ? null : order.id)}>
                    <div className="oh-left">
                      <div className="oh-id">
                        <strong>#{order.id}</strong>
                        <span>{date ? new Date(date).toLocaleDateString('en-US', { year:'numeric', month:'short', day:'numeric' }) : ''}</span>
                      </div>
                      {/* items preview count */}
                      <span className="oh-items-count">
                        {(order.items || []).length} item{(order.items || []).length !== 1 ? 's' : ''}
                      </span>
                    </div>
                    <div className="oh-right">
                      <span className="order-status"
                        style={{ color:cfg.color, background:cfg.bg }}>
                        {cfg.label}
                      </span>
                      <strong className="order-total">
                        ${Number(order.totalAmount ?? 0).toFixed(2)}
                      </strong>
                      <button className="expand-btn">{isOpen ? '▲' : '▼'}</button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="order-card__body">
                      <div className="order-items">
                        {(order.items || []).map((item, i) => (
                          <div key={i} className="oi-row">
                            <div>
                              {/* docs: item.name, item.quantity, item.unitPrice, item.total */}
                              <span className="oi-name">{item.name || `Product`}</span>
                              <span style={{ fontSize:12, color:'var(--text-muted)', marginLeft:8 }}>
                                x{item.quantity}  @  ${item.unitPrice}
                              </span>
                            </div>
                            <span className="oi-price">
                              ${Number(item.total ?? (item.unitPrice * item.quantity) ?? 0).toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default CustomerOrders
