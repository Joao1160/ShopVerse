import React from 'react'
import { Link } from 'react-router-dom'
import { IInstagram, ITwitter, IFacebook, IYoutube, IMail, IPhone, IMapPin } from '../common/Icons.jsx'
import './Footer.css'

const Footer = () => (
  <footer className="footer">
    <div className="footer__top">
      <div className="container footer__grid">
        <div className="footer__brand">
          <div className="footer__logo">
            <span className="logo-icon">S</span>
            <span>Shop<span>Verse</span></span>
          </div>
          <p>The ultimate multi-vendor marketplace. Discover unique products from verified vendors worldwide.</p>
          <div className="footer__socials">
            {[IInstagram, ITwitter, IFacebook, IYoutube].map((Icon, i) => (
              <a key={i} href="#" className="social-link"><Icon w={16} h={16} /></a>
            ))}
          </div>
        </div>

        <div className="footer__col">
          <h4>Quick Links</h4>
          {[['/', 'Home'], ['/shop', 'Shop All'], ['/shop/watches', 'Watches'], ['/shop/sports', 'Sports']].map(([to, label]) => (
            <Link key={to} to={to}>{label}</Link>
          ))}
        </div>

        <div className="footer__col">
          <h4>Customer</h4>
          {[['/profile', 'My Account'], ['/orders', 'Track Orders'], ['/cart', 'Shopping Cart'], ['#', 'Returns & Refunds']].map(([to, label]) => (
            <Link key={label} to={to}>{label}</Link>
          ))}
        </div>

        <div className="footer__col">
          <h4>Contact Us</h4>
          <div className="footer__contact">
            <span><IMapPin w={14} h={14} /> 123 Commerce St, Dubai, UAE</span>
            <span><IPhone  w={14} h={14} /> +971 50 123 4567</span>
            <span><IMail   w={14} h={14} /> hello@shopverse.com</span>
          </div>
          <div className="footer__newsletter">
            <input type="email" placeholder="Your email" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>
    </div>
    <div className="footer__bottom">
      <div className="container footer__bottom-inner">
        <span>© 2024 ShopVerse. All rights reserved.</span>
        <span>Built for modern commerce</span>
      </div>
    </div>
  </footer>
)

export default Footer
