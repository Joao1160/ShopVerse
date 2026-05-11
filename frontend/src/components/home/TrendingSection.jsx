import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useProducts } from '../../hooks/useProducts.js'
import ProductCard from '../common/ProductCard.jsx'
import LoadingSpinner from '../common/LoadingSpinner.jsx'
import './TrendingSection.css'

const TrendingSection = () => {
  const { browsed, browse, loading } = useProducts()

  useEffect(() => { if (browsed.length === 0) browse({}) }, [])

  return (
    <section className="trending-section">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-label">Hot Right Now</span>
            <h2 className="section-title">Trending <span>Products</span></h2>
          </div>
          <Link to="/shop" className="btn-outline see-all-btn">View All →</Link>
        </div>
        {loading ? (
          <div style={{ display:'flex', justifyContent:'center', padding:'40px 0' }}><LoadingSpinner /></div>
        ) : (
          <div className="trending-grid">
            {browsed.slice(0, 4).length > 0
              ? browsed.slice(0, 4).map(p => <ProductCard key={p.id} product={p} />)
              : [1,2,3,4].map(i => <div key={i} className="product-card-skeleton" />)
            }
          </div>
        )}
      </div>
    </section>
  )
}
export default TrendingSection
