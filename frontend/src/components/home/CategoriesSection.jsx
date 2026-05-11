import React from 'react'
import { Link } from 'react-router-dom'
import { MOCK_CATEGORIES } from '../../data/mockData.js'
import './CategoriesSection.css'

const CategoriesSection = () => (
  <section className="categories-section">
    <div className="container">
      <div className="section-head">
        <div>
          <span className="section-label">Browse</span>
          <h2 className="section-title">Shop by <span>Category</span></h2>
        </div>
        <Link to="/shop" className="btn-outline see-all-btn">See All</Link>
      </div>

      <div className="categories-grid">
        {MOCK_CATEGORIES.map((cat) => (
          <Link key={cat.id} to={`/shop/${cat.slug}`} className="category-card">
            <div className="cc-image">
              <img src={cat.image} alt={cat.name} loading="lazy" />
              <div className="cc-overlay" />
            </div>
            <div className="cc-content">
              <h3>{cat.name}</h3>
              <p>{cat.count} Products</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
)

export default CategoriesSection
