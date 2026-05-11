import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useFavorites } from '../../hooks/useFavorites.js'
import { useCart } from '../../hooks/useCart.js'
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx'
import './CustomerWishlist.css'

const CustomerWishlist = () => {
  const { items, loading, remove, fetchAll } = useFavorites()
  const { add } = useCart()

  useEffect(() => { fetchAll() }, [])

  if (loading) return (
    <div className="wishlist-page"><div className="container" style={{display:'flex',justifyContent:'center',paddingTop:60}}>
      <LoadingSpinner size="lg" />
    </div></div>
  )

  return (
    <div className="wishlist-page">
      <div className="container">
        <div className="wl-header">
          <span className="section-label">Account</span>
          <h1 className="section-title">My <span>Wishlist</span></h1>
        </div>

        {items.length === 0 ? (
          <div className="wl-empty">
            <FiHeart size={56} />
            <p>Your wishlist is empty</p>
            <Link to="/shop" className="btn-primary">Discover Products</Link>
          </div>
        ) : (
          <div className="wl-grid">
            {items.map(item => {
              // Backend returns the full product object in favorites
              const product = item.product ?? item
              const image   = product.imageUrl || product.image || ''
              const pid     = product.id || item.productId

              return (
                <div key={pid} className="wl-card">
                  <Link to={`/product/${pid}`} className="wl-img">
                    <img src={image} alt={product.name} />
                  </Link>
                  <div className="wl-info">
                    <Link to={`/product/${pid}`} className="wl-name">{product.name}</Link>
                    {product.vendorName && <span className="wl-vendor">{product.vendorName}</span>}
                    <span className="wl-price">${product.price}</span>
                  </div>
                  <div className="wl-actions">
                    <button className="btn-primary wl-add" onClick={() => add({
                      id: pid, name: product.name, price: product.price, image,
                    })}>
                      <FiShoppingCart /> Add to Cart
                    </button>
                    <button className="wl-remove" onClick={() => remove(pid)}>
                      <FiTrash2 />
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

export default CustomerWishlist
