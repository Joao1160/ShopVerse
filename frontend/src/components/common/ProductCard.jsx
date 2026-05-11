import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart.js'
import { useFavorites } from '../../hooks/useFavorites.js'
import { useSelector } from 'react-redux'
import './ProductCard.css'

const IconCart  = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
const IconHeart = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>

const ProductCard = ({ product }) => {
  const { add }            = useCart()
  const { isFav, toggle }  = useFavorites()
  const isAuth             = useSelector(s => s.auth.isAuthenticated)
  const [adding, setAdding] = useState(false)

  const image  = product.imageUrl || product.image || ''
  const stock  = product.stockQuantity ?? product.stock ?? 99
  const vendor = product.vendorName  || product.vendor?.name || ''
  const inFav  = isAuth && isFav(product.id)

  const handleAdd = (e) => {
    e.preventDefault()
    setAdding(true)
    add({ id: product.id, name: product.name, price: product.price, image, vendor: { name: vendor } })
    setTimeout(() => setAdding(false), 700)
  }

  const handleFav = (e) => {
    e.preventDefault()
    if (!isAuth) return
    toggle(product.id)
  }

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-card__image-wrap">
        <img src={image} alt={product.name} loading="lazy" />
        <div className="product-card__actions">
          <button className={`pc-action-btn ${inFav ? 'wishlisted' : ''}`} onClick={handleFav} title="Save">
            <IconHeart />
          </button>
        </div>
      </div>
      <div className="product-card__body">
        {vendor && <p className="pc-vendor">{vendor}</p>}
        <h3 className="pc-name">{product.name}</h3>
        <div className="pc-footer">
          <div className="pc-price">
            <span className="price-current">${product.price}</span>
          </div>
          <button className={`pc-cart-btn ${adding ? 'adding' : ''}`}
            onClick={handleAdd} disabled={stock === 0} title={stock === 0 ? 'Out of stock' : 'Add to cart'}>
            {adding ? 'on' : <IconCart />}
          </button>
        </div>
        {stock > 0 && stock < 5 && <p className="pc-low-stock">Only {stock} left!</p>}
        {stock === 0              && <p className="pc-out-stock">Out of stock</p>}
      </div>
    </Link>
  )
}
export default ProductCard
