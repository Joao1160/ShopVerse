import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'
import { useFavorites } from '../hooks/useFavorites.js'
import { useSelector } from 'react-redux'
import { productsApi } from '../api/productsApi.js'
import ProductCard from '../components/common/ProductCard.jsx'
import LoadingSpinner from '../components/common/LoadingSpinner.jsx'
import toast from 'react-hot-toast'
import { ICart, IHeart, IShare, IStar, IMinus, IPlus, ITruck, IShield, IRefresh, IEye } from '../components/common/Icons.jsx'
import './ProductPage.css'

const ProductPage = () => {
  const { id }     = useParams()
  const { add }    = useCart()
  const { isFav, toggle } = useFavorites()
  const isAuth     = useSelector(s => s.auth.isAuthenticated)
  const user       = useSelector(s => s.auth.user)

  const [product,   setProduct]   = useState(null)
  const [reviews,   setReviews]   = useState([])
  const [related,   setRelated]   = useState([])
  const [fetching,  setFetching]  = useState(true)
  const [error,     setError]     = useState(null)

  const [qty,       setQty]       = useState(1)
  const [activeImg, setActiveImg] = useState(0)
  const [activeTab, setActiveTab] = useState('description')
  const [adding,    setAdding]    = useState(false)

  const [rating,    setRating]    = useState(5)
  const [comment,   setComment]   = useState('')
  const [posting,   setPosting]   = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    const load = async () => {
      setFetching(true); setError(null)
      try {
        // GET /api/products/{id} is now public + increments viewCount
        const res     = await productsApi.getById(id)
        const p       = res?.data ?? res
        setProduct(p)

        // Load reviews
        try {
          const rr = await productsApi.getReviews(id)
          const arr = rr?.data ?? rr ?? []
          setReviews(Array.isArray(arr) ? arr : [])
        } catch { setReviews([]) }

        // Related: browse same category (public)
        if (p?.category) {
          try {
            const br  = await productsApi.browse({ category: p.category })
            const all = br?.data ?? (Array.isArray(br) ? br : [])
            setRelated(all.filter(x => String(x.id) !== String(id)).slice(0, 4))
          } catch { setRelated([]) }
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Product not found')
      }
      setFetching(false)
    }
    load()
  }, [id])

  const handleAdd = () => {
    if (!product) return
    setAdding(true)
    add({
      id:    product.id,
      name:  product.name,
      price: product.price,
      image: product.imageUrl || '',
      vendor: { name: product.vendorName || '' },
    })
    setTimeout(() => setAdding(false), 700)
  }

  const handleReview = async (e) => {
    e.preventDefault()
    if (!isAuth) { toast.error('Sign in to leave a review'); return }
    setPosting(true)
    try {
      const res = await productsApi.addReview(id, { rating, comment })
      const newReview = res?.data ?? res
      setReviews(prev => [newReview, ...prev])
      setComment(''); setRating(5)
      toast.success('Review posted!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to post review')
    }
    setPosting(false)
  }

  // ── Loading ───────────────────────────────────────────
  if (fetching) return (
    <div className="product-page">
      <div className="container" style={{ display:'flex', justifyContent:'center', padding:'80px 0' }}>
        <LoadingSpinner size="lg" />
      </div>
    </div>
  )

  // ── Error ─────────────────────────────────────────────
  if (error || !product) return (
    <div className="product-page">
      <div className="container" style={{ textAlign:'center', padding:'80px 0' }}>
        <h2>Product not found</h2>
        <p style={{ color:'var(--text-muted)', margin:'12px 0 24px' }}>{error}</p>
        <Link to="/shop" className="btn-primary">Back to Shop</Link>
      </div>
    </div>
  )

  // ── Derived values ────────────────────────────────────
  const image     = product.imageUrl || product.image || ''
  const stock     = product.stockQuantity ?? product.stock ?? 0
  const inFav     = isAuth && isFav(product.id)
  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + (r.rating ?? 0), 0) / reviews.length).toFixed(1)
    : null

  return (
    <div className="product-page">
      <div className="container">

        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/"><span>Home</span></Link>
          <span className="bc-sep">/</span>
          <Link to="/shop"><span>Shop</span></Link>
          {product.category && <>
            <span className="bc-sep">/</span>
            <Link to={`/shop/${product.category}`}><span>{product.category}</span></Link>
          </>}
          <span className="bc-sep">/</span>
          <span className="bc-current">{product.name}</span>
        </nav>

        {/* Main layout */}
        <div className="product-main">

          {/* Images */}
          <div className="product-images">
            <div className="product-images__thumbs">
              {[image, image, image].map((img, i) => (
                <button key={i} className={`thumb ${i === activeImg ? 'active' : ''}`}
                  onClick={() => setActiveImg(i)}>
                  <img src={img} alt="" />
                </button>
              ))}
            </div>
            <div className="product-images__main">
              <img src={image} alt={product.name} />
            </div>
          </div>

          {/* Info */}
          <div className="product-info">
            {product.vendorName && <div className="pi-vendor">{product.vendorName}</div>}
            <h1 className="pi-title">{product.name}</h1>

            {/* Rating */}
            {avgRating && (
              <div className="pi-rating">
                <div className="stars">
                  {[1,2,3,4,5].map(i => (
                    <IStar key={i} w={14} h={14}
                      cls={i <= Math.round(avgRating) ? 'star-on' : 'star-off'} />
                  ))}
                </div>
                <span className="rating-val">{avgRating}</span>
                <span className="rating-count">({reviews.length} reviews)</span>
              </div>
            )}

            {/* viewCount from backend */}
            {product.viewCount != null && (
              <div className="pi-views">
                <IEye w={14} h={14} /> {product.viewCount} views
              </div>
            )}

            {/* Price */}
            <div className="pi-price">
              <span className="pi-price-current">${product.price}</span>
            </div>

            {product.description && <p className="pi-desc">{product.description}</p>}

            {/* Stock */}
            <div className="pi-stock">
              <span className={`stock-dot ${stock > 0 ? 'in' : 'out'}`} />
              {stock > 0 ? `In Stock (${stock} left)` : 'Out of Stock'}
            </div>

            {/* Qty + Add to cart */}
            <div className="pi-actions">
              <div className="qty-control">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}>
                  <IMinus w={14} h={14} />
                </button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => Math.min(stock || 1, q + 1))}>
                  <IPlus w={14} h={14} />
                </button>
              </div>
              <button
                className={`btn-primary add-cart-btn ${adding ? 'adding' : ''}`}
                onClick={handleAdd}
                disabled={stock === 0}>
                <ICart w={16} h={16} /> {adding ? 'Added!' : 'Add to Cart'}
              </button>
              <button
                className={`wishlist-btn ${inFav ? 'active' : ''}`}
                onClick={() => isAuth ? toggle(product.id) : toast.error('Sign in first')}>
                <IHeart w={16} h={16} />
              </button>
              <button className="share-btn"
                onClick={() => { navigator.clipboard?.writeText(window.location.href); toast.success('Link copied!') }}>
                <IShare w={16} h={16} />
              </button>
            </div>

            {/* Guarantees */}
            <div className="pi-guarantees">
              {[
                [ITruck,    'Free Delivery',   'On orders over $99'],
                [IShield,   'Secure Payment',  '100% protected'],
                [IRefresh,  'Easy Returns',    '30-day policy'],
              ].map(([Icon, title, sub]) => (
                <div key={title} className="guarantee-item">
                  <Icon w={18} h={18} />
                  <div><strong>{title}</strong><small>{sub}</small></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="product-tabs">
          <div className="tabs-nav">
            {['description', 'reviews'].map(tab => (
              <button key={tab}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {tab === 'reviews' && <span className="tab-count">{reviews.length}</span>}
              </button>
            ))}
          </div>

          <div className="tab-content">
            {/* Description */}
            {activeTab === 'description' && (
              <div className="tab-desc">
                <p>{product.description || 'No description available.'}</p>
                <ul>
                  {product.category && <li>Category: {product.category}</li>}
                  <li>Stock: {stock} units available</li>
                  {product.vendorName && <li>Sold by: {product.vendorName}</li>}
                  {product.viewCount != null && <li>Views: {product.viewCount}</li>}
                </ul>
              </div>
            )}

            {/* Reviews */}
            {activeTab === 'reviews' && (
              <div className="tab-reviews">
                {/* Write a review – customer only */}
                {isAuth && user?.role === 'customer' && (
                  <form className="review-form" onSubmit={handleReview}>
                    <h4>Write a Review</h4>
                    <div className="rf-stars">
                      {[1,2,3,4,5].map(n => (
                        <button key={n} type="button"
                          className={`rf-star ${n <= rating ? 'on' : ''}`}
                          onClick={() => setRating(n)}>
                          <IStar w={20} h={20} />
                        </button>
                      ))}
                      <span>{rating}/5</span>
                    </div>
                    <textarea value={comment} onChange={e => setComment(e.target.value)}
                      placeholder="Share your experience…" rows={3} required />
                    <button type="submit" className="btn-primary" disabled={posting}>
                      {posting ? 'Posting…' : 'Post Review'}
                    </button>
                  </form>
                )}

                {reviews.length === 0 ? (
                  <div className="empty-placeholder" style={{ padding:'40px 0' }}>
                    <p>No reviews yet. Be the first!</p>
                  </div>
                ) : (
                  <div className="reviews-list">
                    {reviews.map((r, i) => (
                      <div key={r.id ?? i} className="review-item">
                        <div className="review-avatar">
                          {(r.reviewerName || 'A')[0].toUpperCase()}
                        </div>
                        <div className="review-body">
                          <div className="review-header">
                            <strong>{r.reviewerName || 'Anonymous'}</strong>
                            <div className="review-stars">
                              {[1,2,3,4,5].map(n => (
                                <IStar key={n} w={12} h={12}
                                  cls={n <= r.rating ? 'star-on' : 'star-off'} />
                              ))}
                            </div>
                            <span className="review-date">
                              {r.createdAt ? new Date(r.createdAt).toLocaleDateString() : ''}
                            </span>
                          </div>
                          <p>{r.comment}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="related-section">
            <div className="section-head">
              <div>
                <span className="section-label">You May Also Like</span>
                <h2 className="section-title">Related <span>Products</span></h2>
              </div>
              <Link to={`/shop/${product.category}`} className="btn-outline">View All →</Link>
            </div>
            <div className="related-grid">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductPage
