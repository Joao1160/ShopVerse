import React from 'react'
import { Link } from 'react-router-dom'
import './BannerSection.css'

const BannerSection = () => (
  <section className="banner-section">
    <div className="container banner-grid">
      <div className="banner-card banner-card--large">
        <img src="https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=800" alt="Luxury watches" />
        <div className="banner-content">
          <span className="section-label">Flash Sale</span>
          <h3>World Branded<br />Watch Collections</h3>
          <p>Save up to <strong>20% OFF</strong></p>
          <Link to="/shop/watches" className="btn-primary">Shop Now</Link>
        </div>
      </div>
      <div className="banner-card banner-card--small">
        <img src="https://images.unsplash.com/photo-1558030006-450675393462?w=600" alt="Meat" />
        <div className="banner-content">
          <span className="section-label">Premium</span>
          <h3>New Luxury<br />Meat Collection</h3>
          <Link to="/shop/food" className="btn-outline banner-btn">Shop Now</Link>
        </div>
      </div>
      <div className="banner-card banner-card--small">
        <img src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600" alt="Sports" />
        <div className="banner-content">
          <span className="section-label">New Season</span>
          <h3>Pro Sports<br />Equipment</h3>
          <Link to="/shop/sports" className="btn-outline banner-btn">Shop Now</Link>
        </div>
      </div>
    </div>
  </section>
)
export default BannerSection
