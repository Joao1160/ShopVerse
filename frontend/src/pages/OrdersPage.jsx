import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './OrdersPage.css'

const MOCK_ORDERS = [
  { id: 'ORD-001', date: 'Apr 28, 2024', status: 'delivered', total: 349.99, items: [{ id:1, name:'Prestige Chronograph', price:299, qty:1, image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100' }] },
  { id: 'ORD-002', date: 'Apr 22, 2024', status: 'shipped', total: 134.00, items: [{ id:6, name:'Pro Soccer Ball', price:45, qty:2, image:'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=100' }, { id:7, name:'Football Jersey', price:44, qty:1, image:'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=100' }] },
  { id: 'ORD-003', date: 'Apr 15, 2024', status: 'processing', total: 89.00, items: [{ id:5, name:'Wagyu Premium Steak', price:89, qty:1, image:'https://images.unsplash.com/photo-1558030006-450675393462?w=100' }] },
  { id: 'ORD-004', date: 'Mar 30, 2024', status: 'cancelled', total: 189.00, items: [{ id:2, name:'Sapphire Sport Watch', price:189, qty:1, image:'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=100' }] },
]

const STATUS_CONFIG = {
  processing: { label: 'Processing', icon: FiPackage, color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', steps: 1 },
  shipped:    { label: 'Shipped',    icon: FiTruck,   color: '#3b82f6', bg: 'rgba(59,130,246,0.1)', steps: 2 },
  delivered:  { label: 'Delivered',  icon: FiCheck,   color: '#22c55e', bg: 'rgba(34,197,94,0.1)', steps: 3 },
  cancelled:  { label: 'Cancelled',  icon: FiX,       color: '#ef4444', bg: 'rgba(239,68,68,0.1)', steps: 0 },
}

const OrdersPage = () => {
  const [expanded, setExpanded] = useState(null)
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? MOCK_ORDERS : MOCK_ORDERS.filter(o => o.status === filter)

  return (
    <div className="orders-page">
      <div className="container">
        <div className="orders-header">
          <div>
            <span className="section-label">Account</span>
            <h1 className="section-title">My <span>Orders</span></h1>
          </div>
          <div className="orders-stats">
            {[['Total Orders', MOCK_ORDERS.length], ['Delivered', MOCK_ORDERS.filter(o=>o.status==='delivered').length], ['In Progress', MOCK_ORDERS.filter(o=>['processing','shipped'].includes(o.status)).length]].map(([l,v]) => (
              <div key={l} className="ostat">
                <strong>{v}</strong><span>{l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="orders-filters">
          {['all','processing','shipped','delivered','cancelled'].map(f => (
            <button key={f} className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f === 'all' ? 'All Orders' : STATUS_CONFIG[f].label}
              <span className="filter-count">
                {f === 'all' ? MOCK_ORDERS.length : MOCK_ORDERS.filter(o=>o.status===f).length}
              </span>
            </button>
          ))}
        </div>

        {/* Orders List */}
        <div className="orders-list">
          {filtered.map(order => {
            const cfg = STATUS_CONFIG[order.status]
            const Icon = cfg.icon
            const isExpanded = expanded === order.id

            return (
              <div key={order.id} className="order-card">
                <div className="order-card__header" onClick={() => setExpanded(isExpanded ? null : order.id)}>
                  <div className="oh-left">
                    <div className="oh-id">
                      <strong>{order.id}</strong>
                      <span>{order.date}</span>
                    </div>
                    <div className="oh-items-preview">
                      {order.items.map(item => (
                        <img key={item.id} src={item.image} alt={item.name} title={item.name} />
                      ))}
                      <span>{order.items.length} item{order.items.length > 1 ? 's' : ''}</span>
                    </div>
                  </div>
                  <div className="oh-right">
                    <span className="order-status" style={{ color: cfg.color, background: cfg.bg }}>
                      <Icon /> {cfg.label}
                    </span>
                    <strong className="order-total">${order.total.toFixed(2)}</strong>
                    <button className="expand-btn">{isExpanded ? <FiChevronUp /> : <FiChevronDown />}</button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="order-card__body">
                    {/* Progress */}
                    {order.status !== 'cancelled' && (
                      <div className="order-progress">
                        {['Order Placed','Processing','Shipped','Delivered'].map((s, i) => (
                          <div key={s} className={`op-step ${i < cfg.steps ? 'done' : ''} ${i === cfg.steps - 1 ? 'current' : ''}`}>
                            <div className="op-dot">{i < cfg.steps ? <FiCheck /> : <span>{i+1}</span>}</div>
                            <span>{s}</span>
                            {i < 3 && <div className={`op-line ${i < cfg.steps - 1 ? 'done' : ''}`} />}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Items */}
                    <div className="order-items">
                      {order.items.map(item => (
                        <div key={item.id} className="oi-row">
                          <img src={item.image} alt={item.name} />
                          <div>
                            <Link to={`/product/${item.id}`} className="oi-name">{item.name}</Link>
                            <span>Qty: {item.qty}</span>
                          </div>
                          <span className="oi-price">${item.price.toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="order-actions">
                      <Link to={`/product/${order.items[0].id}`} className="btn-outline"><FiEye /> View Products</Link>
                      {order.status === 'delivered' && <button className="btn-primary">Reorder</button>}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default OrdersPage
