import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './HeroSection.css'

const SLIDES = [
  { tag: 'Limited Edition', title: 'Prestige\nChronograph\nCollection', subtitle: 'World-class timepieces engineered for those who demand perfection.', cta: 'Shop Watches', ctaLink: '/shop/watches', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900' },
  { tag: 'Champions Gear', title: 'Dominate\nThe\nField', subtitle: 'Pro-grade sports equipment for athletes at every level.', cta: 'Shop Sports', ctaLink: '/shop/sports', image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=900' },
  { tag: 'Trending Fashion', title: 'Premium\nFashion &\nStreetwear', subtitle: 'Discover modern styles, luxury essentials, and everyday fashion picks for every season.', cta: 'Shop Fashion', ctaLink: '/shop/fashion', image: 'https://s1.bwallpapers.com/wallpapers/2014/02/11/suits-wallpaper_092704583.jpg'  //https://wallpaperaccess.com/full/1265890.jpg  
  }
]

const HeroSection = () => {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    const t = setInterval(() => {
      setAnimating(true)
      setTimeout(() => { setCurrent(c => (c + 1) % SLIDES.length); setAnimating(false) }, 400)
    }, 5000)
    return () => clearInterval(t)
  }, [])

  const slide = SLIDES[current]

  return (
    <section className="hero">
      <div className={`hero__bg ${animating ? 'fading' : ''}`}>
        <img src={slide.image} alt="" />
        <div className="hero__overlay" />
      </div>
      <div className="container hero__content">
        <div className={`hero__text ${animating ? 'fading' : ''}`}>
          <span className="section-label">{slide.tag}</span>
          <h1 className="hero__title">
            {slide.title.split('\n').map((line, i) => <span key={i}>{line}{i < 2 && <br />}</span>)}
          </h1>
          <p className="hero__subtitle">{slide.subtitle}</p>
          <div className="hero__ctas">
            <Link to={slide.ctaLink} className="btn-primary hero-cta">
              {slide.cta} →
            </Link>
            <Link to="/shop" className="hero-secondary-cta">
              View All Products
            </Link>
          </div>
        </div>
        <div className="hero__stats">
          {[['50K+', 'Products'], ['2K+', 'Vendors'], ['120K+', 'Customers'], ['4.9', 'Rating']].map(([num, label]) => (
            <div key={label} className="hero-stat">
              <strong>{num}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="hero__dots">
        {SLIDES.map((_, i) => (
          <button key={i} className={`hero-dot ${i === current ? 'active' : ''}`} onClick={() => setCurrent(i)} />
        ))}
      </div>
    </section>
  )
}
export default HeroSection
