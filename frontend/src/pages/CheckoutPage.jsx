import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { IArrowLeft, ICreditCard, ILock, ICheck } from '../components/common/Icons.jsx'
import { useCart } from '../hooks/useCart.js'
import { useOrders } from '../hooks/useOrders.js'
import toast from 'react-hot-toast'
import './CheckoutPage.css'

const STEPS = ['Shipping', 'Payment', 'Review']

const CheckoutPage = () => {
  const { items, total, clear }   = useCart()
  const { place, loading: placing } = useOrders()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    firstName:'', lastName:'', email:'', phone:'',
    address:'', city:'', country:'', zip:'',
    cardName:'', cardNumber:'', expiry:'', cvv:'',
  })

  const shipping   = total > 99 ? 0 : 9.99
  const tax        = +(total * 0.08).toFixed(2)
  const grandTotal = +(total + shipping + tax).toFixed(2)

  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handlePlaceOrder = async () => {
    // Build items array for API: [{ productId, quantity }]
    const orderItems = items.map(i => ({ productId: i.id, quantity: i.quantity }))
    const res = await place(orderItems)
    if (!res.error) {
      clear()
      toast.success(`Order #${res.payload?.orderId} placed! `)
      navigate('/orders')
    } else {
      toast.error(res.payload || 'Order failed')
    }
  }

  if (items.length === 0) return (
    <div className="checkout-page">
      <div className="container" style={{textAlign:'center',paddingTop:80}}>
        <h2>Your cart is empty</h2>
        <Link to="/shop" className="btn-primary" style={{marginTop:20,display:'inline-flex'}}>Shop Now</Link>
      </div>
    </div>
  )

  return (
    <div className="checkout-page">
      <div className="container">
        <div className="checkout-header">
          <Link to="/cart" className="back-link"><IArrowLeft /> Back to Cart</Link>
          <div className="checkout-logo">S <span>ShopVerse</span></div>
          <div className="secure-badge"><ILock /> Secure Checkout</div>
        </div>

        {/* Stepper */}
        <div className="stepper">
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <div className={`step ${i < step ? 'done' : ''} ${i === step ? 'active' : ''}`}>
                <div className="step-circle">
                  {i < step ? <ICheck /> : <span>{i + 1}</span>}
                </div>
                <span>{s}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`step-line ${i < step ? 'done' : ''}`} />}
            </React.Fragment>
          ))}
        </div>

        <div className="checkout-body">
          <div className="checkout-form">
            {/* Step 0: Shipping */}
            {step === 0 && (
              <div className="form-section">
                <h3>Shipping Information</h3>
                <div className="form-grid-2">
                  {[['firstName','First Name'],['lastName','Last Name']].map(([k,l]) => (
                    <div key={k} className="form-field">
                      <label>{l}</label>
                      <input value={form[k]} onChange={e => upd(k, e.target.value)} placeholder={l} />
                    </div>
                  ))}
                </div>
                <div className="form-grid-2">
                  {[['email','Email'],['phone','Phone']].map(([k,l]) => (
                    <div key={k} className="form-field">
                      <label>{l}</label>
                      <input value={form[k]} onChange={e => upd(k, e.target.value)} placeholder={l} />
                    </div>
                  ))}
                </div>
                <div className="form-field">
                  <label>Address</label>
                  <input value={form.address} onChange={e => upd('address', e.target.value)} placeholder="Street address" />
                </div>
                <div className="form-grid-3">
                  {[['city','City'],['zip','ZIP'],['country','Country']].map(([k,l]) => (
                    <div key={k} className="form-field">
                      <label>{l}</label>
                      <input value={form[k]} onChange={e => upd(k, e.target.value)} placeholder={l} />
                    </div>
                  ))}
                </div>
                <button className="btn-primary next-btn" onClick={() => setStep(1)}>Continue to Payment</button>
              </div>
            )}

            {/* Step 1: Payment */}
            {step === 1 && (
              <div className="form-section">
                <h3>Payment Details</h3>
                <div className="card-preview">
                  <div className="cp-chip" />
                  <div className="cp-number">{form.cardNumber || '•••• •••• •••• ••••'}</div>
                  <div className="cp-bottom">
                    <span>{form.cardName || 'CARDHOLDER NAME'}</span>
                    <span>{form.expiry || 'MM/YY'}</span>
                  </div>
                </div>
                {[['cardName','Cardholder Name'],['cardNumber','Card Number'],].map(([k,l]) => (
                  <div key={k} className="form-field">
                    <label>{l}</label>
                    <input value={form[k]} onChange={e => upd(k, e.target.value)} placeholder={l} />
                  </div>
                ))}
                <div className="form-grid-2">
                  <div className="form-field">
                    <label>Expiry</label>
                    <input value={form.expiry} onChange={e => upd('expiry', e.target.value)} placeholder="MM/YY" maxLength={5} />
                  </div>
                  <div className="form-field">
                    <label>CVV</label>
                    <input type="password" value={form.cvv} onChange={e => upd('cvv', e.target.value)} placeholder="•••" maxLength={4} />
                  </div>
                </div>
                <div className="form-actions-row">
                  <button className="btn-outline" onClick={() => setStep(0)}>Back</button>
                  <button className="btn-primary next-btn" onClick={() => setStep(2)}>Review Order</button>
                </div>
              </div>
            )}

            {/* Step 2: Review */}
            {step === 2 && (
              <div className="form-section">
                <h3>Review Your Order</h3>
                <div className="review-items">
                  {items.map(item => (
                    <div key={item.id} className="review-item-row">
                      <img src={item.image} alt={item.name} />
                      <div><strong>{item.name}</strong><span>Qty: {item.quantity}</span></div>
                      <span className="ri-price">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="form-actions-row">
                  <button className="btn-outline" onClick={() => setStep(1)}>Back</button>
                  <button className="btn-primary place-order-btn" onClick={handlePlaceOrder} disabled={placing}>
                    {placing ? 'Placing…' : `Place Order · $${grandTotal}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="checkout-summary">
            <h3>Order Summary</h3>
            <div className="cs-items">
              {items.map(item => (
                <div key={item.id} className="cs-item">
                  <div className="cs-img-wrap">
                    <img src={item.image} alt={item.name} />
                    <span className="cs-qty">{item.quantity}</span>
                  </div>
                  <span className="cs-name">{item.name}</span>
                  <span className="cs-price">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="cs-totals">
              {[['Subtotal', `$${total.toFixed(2)}`], ['Shipping', shipping === 0 ? 'FREE' : `$${shipping}`], ['Tax', `$${tax}`]].map(([l,v]) => (
                <div key={l} className="cs-row"><span>{l}</span><span>{v}</span></div>
              ))}
              <div className="cs-row cs-grand"><span>Total</span><span>${grandTotal}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutPage
