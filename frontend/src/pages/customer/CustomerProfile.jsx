import React from 'react'
import ProfileBase from '../../components/common/ProfileBase.jsx'
import { IBag, IHeart, IStar } from '../../components/common/Icons.jsx'
import { MOCK_PRODUCTS } from '../../data/mockData.js'
import { Link } from 'react-router-dom'
import './CustomerProfile.css'

const CustomerProfile = () => {
  const wishlistItems = MOCK_PRODUCTS.slice(0, 3)
  const extraTabContent = {
    wishlist: (
      <div className="cp-wishlist-tab">
        <h3>My Favorites</h3>
        <div className="cw-grid">
          {wishlistItems.map(p => (
            <Link key={p.id} to={`/product/${p.id}`} className="cw-card">
              <img src={p.image || p.imageUrl} alt={p.name} />
              <div><strong>{p.name}</strong><span>${p.price}</span></div>
            </Link>
          ))}
        </div>
      </div>
    ),
  }

  return (
    <div className="customer-profile-page">
      <div className="container">
        <div className="cp-header">
          <span className="section-label">Account</span>
          <h1 className="section-title">My <span>Profile</span></h1>
        </div>
        <div className="cp-stats">
          {[[IBag,'Orders','—'],[IHeart,'Favorites','—'],[IStar,'Reviews','—']].map(([Icon,label,val]) => (
            <div key={label} className="cp-stat">
              <div className="cp-stat-icon"><Icon w={18} h={18} /></div>
              <strong>{val}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <ProfileBase accentColor="#3b82f6" roleBadge="Customer" extraTabs={['wishlist']} extraTabContent={extraTabContent} />
      </div>
    </div>
  )
}
export default CustomerProfile
