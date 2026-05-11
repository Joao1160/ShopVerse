import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useFavorites } from '../../hooks/useFavorites.js'
import { useCart } from '../../hooks/useCart.js'
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx'
import './CustomerFavorites.css'

const IconCart  = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
const IconTrash = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>

const CustomerFavorites = () => {
  const { items, loading, remove, fetchAll } = useFavorites()
  const { add } = useCart()

  useEffect(() => { fetchAll() }, [])

  if (loading) return (
    <div className="favorites-page">
      <div className="container" style={{ display:'flex', justifyContent:'center', paddingTop:60 }}>
        <LoadingSpinner size="lg" />
      </div>
    </div>
  )

  return (
    <div className="favorites-page">
      <div className="container">
        <div className="wl-header">
          <span className="section-label">Account</span>
          <h1 className="section-title">My <span>Favorites</span></h1>
        </div>

        {items.length === 0 ? (
          <div className="wl-empty">
            <span style={{ fontSize:56 }}></span>
            <p>Your favorites list is empty</p>
            <Link to="/shop" className="btn-primary">Discover Products</Link>
          </div>
        ) : (
          <div className="wl-grid">
            {items.map(product => {
              // items are now full product objects from the backend
              const pid   = product.id   ?? product.productId
              const image = product.imageUrl ?? product.image ?? ''
              const name  = product.name ?? ''
              const price = product.price ?? 0
              const vendor= product.vendorName ?? ''

              return (
                <div key={pid} className="wl-card">
                  <Link to={`/product/${pid}`} className="wl-img">
                    {image ? <img src={image} alt={name} /> : <div className="wl-img-placeholder"></div>}
                  </Link>
                  <div className="wl-info">
                    <Link to={`/product/${pid}`} className="wl-name">{name}</Link>
                    {vendor && <span className="wl-vendor">{vendor}</span>}
                    <span className="wl-price">${price}</span>
                  </div>
                  <div className="wl-actions">
                    <button className="btn-primary wl-add" onClick={() => add({ id:pid, name, price, image })}>
                      <IconCart /> Add to Cart
                    </button>
                    <button className="wl-remove" onClick={() => remove(pid)} title="Remove">
                      <IconTrash />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default CustomerFavorites
