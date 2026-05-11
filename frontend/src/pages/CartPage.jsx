import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'
import { ITrash, IMinus, IPlus, IArrowLeft, IBag, ITag } from '../components/common/Icons.jsx'
import './CartPage.css'

const CartPage = () => {
  const { items, total, remove, update, clear } = useCart()
  const shipping   = total > 99 ? 0 : 9.99
  const tax        = +(total * 0.08).toFixed(2)
  const grandTotal = +(total + shipping + tax).toFixed(2)

  if (items.length === 0) return (
    <div className="cart-page">
      <div className="container cart-empty-state">
        <div className="ces-icon"><IBag w={56} h={56} /></div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/shop" className="btn-primary">Start Shopping</Link>
      </div>
    </div>
  )

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <Link to="/shop" className="back-link"><IArrowLeft w={16} h={16} /> Continue Shopping</Link>
          <h1 className="section-title">Shopping <span>Cart</span></h1>
          <button className="clear-all-btn" onClick={clear}><ITrash w={14} h={14} /> Clear All</button>
        </div>

        <div className="cart-layout">
          <div className="cart-items">
            <div className="cart-items-header">
              <span>Product</span><span>Price</span><span>Quantity</span><span>Total</span><span></span>
            </div>
            {items.map(item => (
              <div key={item.id} className="cart-row">
                <div className="cr-product">
                  <Link to={`/product/${item.id}`}><img src={item.image} alt={item.name} /></Link>
                  <div>
                    <Link to={`/product/${item.id}`} className="cr-name">{item.name}</Link>
                    <span className="cr-vendor">{item.vendor?.name}</span>
                  </div>
                </div>
                <div className="cr-price">${item.price}</div>
                <div className="cr-qty">
                  <button onClick={() => update(item.id, item.quantity - 1)}><IMinus w={12} h={12} /></button>
                  <span>{item.quantity}</span>
                  <button onClick={() => update(item.id, item.quantity + 1)}><IPlus w={12} h={12} /></button>
                </div>
                <div className="cr-total">${(item.price * item.quantity).toFixed(2)}</div>
                <button className="cr-remove" onClick={() => remove(item.id)}><ITrash w={15} h={15} /></button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="coupon-input">
              <ITag w={14} h={14} />
              <input type="text" placeholder="Coupon code" />
              <button>Apply</button>
            </div>
            <div className="summary-lines">
              <div className="sl-row"><span>Subtotal ({items.length} items)</span><span>${total.toFixed(2)}</span></div>
              <div className="sl-row"><span>Shipping</span><span className={shipping === 0 ? 'free-text' : ''}>{shipping === 0 ? 'FREE' : `$${shipping}`}</span></div>
              <div className="sl-row"><span>Tax (8%)</span><span>${tax}</span></div>
              {shipping > 0 && (
                <div className="free-shipping-bar">
                  <span>Add <strong>${(99 - total).toFixed(2)}</strong> more for free shipping</span>
                  <div className="fsb-track"><div className="fsb-fill" style={{ width:`${Math.min(100,(total/99)*100)}%` }} /></div>
                </div>
              )}
              <div className="sl-row sl-total"><span>Total</span><span>${grandTotal}</span></div>
            </div>
            <Link to="/checkout" className="btn-primary checkout-main-btn">Proceed to Checkout</Link>
            <div className="payment-icons">
              {['Visa','MC','PayPal','Apple Pay'].map(p => <span key={p} className="payment-icon">{p}</span>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartPage
