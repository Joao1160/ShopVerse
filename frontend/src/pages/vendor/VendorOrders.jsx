import React, { useEffect, useState } from 'react'
import { useVendorAnalytics } from '../../hooks/useVendorAnalytics.js'
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx'
import './VendorOrders.css'

const VendorOrders = () => {
  const { orders, loading, fetchOrders } = useVendorAnalytics()
  const [expanded, setExpanded] = useState(null)

  useEffect(() => { fetchOrders() }, [])

  return (
    <div className="vendor-orders">
      <div>
        <span className="section-label">Vendor Panel</span>
        <h1 className="section-title" style={{ marginBottom:24 }}>Orders</h1>
      </div>

      {loading ? (
        <div style={{ display:'flex', justifyContent:'center', padding:60 }}><LoadingSpinner size="lg" /></div>
      ) : orders.length === 0 ? (
        <div className="empty-placeholder"><p>No orders yet.</p></div>
      ) : (
        <div className="vor-table">
          <div className="vor-head">
            <span>Order</span><span>Customer</span><span>Date</span><span>Total</span><span></span>
          </div>
          {orders.map(o => {
            const isOpen = expanded === o.orderId
            return (
              <React.Fragment key={o.orderId}>
                <div className="vor-row vor-row--clickable" onClick={() => setExpanded(isOpen ? null : o.orderId)}>
                  <strong>#{o.orderId}</strong>
                  <span>{o.customerName}</span>
                  <span style={{ fontSize:13, color:'var(--text-muted)' }}>
                    {o.orderDate ? new Date(o.orderDate).toLocaleDateString() : '—'}
                  </span>
                  <span style={{ fontFamily:'var(--font-display)', fontSize:18 }}>
                    ${Number(o.vendorTotal ?? 0).toFixed(2)}
                  </span>
                  <span style={{ color:'var(--text-muted)', fontSize:12 }}>{isOpen ? '▲' : '▼'}</span>
                </div>

                {isOpen && (
                  <div className="vor-items">
                    {(o.items || []).map((item, i) => (
                      <div key={i} className="vor-item-row">
                        <span>{item.productName}</span>
                        <span>x{item.quantity}</span>
                        <span>${item.unitPrice} each</span>
                        <span style={{ fontFamily:'var(--font-display)', fontSize:16 }}>
                          ${Number(item.subtotal ?? 0).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </React.Fragment>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default VendorOrders
