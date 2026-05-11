import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart.js'
import './CartDrawer.css'

const IconX     = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
const IconMinus = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>
const IconPlus  = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
const IconTrash = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
const IconBag   = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>

const CartDrawer = () => {
  const { items, isOpen, total, remove, update, closeCart } = useCart()
  return (
    <>
      {isOpen && <div className="cart-overlay" onClick={closeCart} />}
      <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="cart-drawer__header">
          <h3>Your Cart <span>({items.length})</span></h3>
          <button onClick={closeCart}><IconX /></button>
        </div>
        <div className="cart-drawer__items">
          {items.length === 0 ? (
            <div className="cart-empty">
              <IconBag />
              <p>Your cart is empty</p>
              <Link to="/shop" onClick={closeCart} className="btn-primary">Start Shopping</Link>
            </div>
          ) : items.map(item => (
            <div key={item.id} className="cart-item">
              <div className="ci-image"><img src={item.image} alt={item.name} /></div>
              <div className="ci-details">
                <p className="ci-name">{item.name}</p>
                <p className="ci-price">${item.price}</p>
                <div className="ci-qty">
                  <button onClick={() => update(item.id, item.quantity - 1)}><IconMinus /></button>
                  <span>{item.quantity}</span>
                  <button onClick={() => update(item.id, item.quantity + 1)}><IconPlus /></button>
                </div>
              </div>
              <button className="ci-remove" onClick={() => remove(item.id)}><IconTrash /></button>
            </div>
          ))}
        </div>
        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-total"><span>Total</span><span>${total.toFixed(2)}</span></div>
            <Link to="/checkout" onClick={closeCart} className="btn-primary checkout-btn">Proceed to Checkout</Link>
            <Link to="/cart"     onClick={closeCart} className="btn-outline view-cart-btn">View Full Cart</Link>
          </div>
        )}
      </div>
    </>
  )
}
export default CartDrawer
