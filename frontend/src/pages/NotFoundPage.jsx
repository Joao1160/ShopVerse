import React from 'react'
import { Link } from 'react-router-dom'
import './NotFoundPage.css'

const NotFoundPage = () => (
  <div className="notfound-page">
    <div className="container notfound-inner">
      <div className="nf-bg-text">404</div>
      <h1 className="nf-title">Page Not Found</h1>
      <p>The page you're looking for doesn't exist or has been moved.</p>
      <div className="nf-actions">
        <Link to="/" className="btn-primary">Go Home</Link>
        <Link to="/shop" className="btn-outline">Browse Shop</Link>
      </div>
    </div>
  </div>
)

export default NotFoundPage
