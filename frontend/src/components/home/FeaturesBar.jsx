import React from 'react'
import { ITruck, ILock, IRefresh, IBell } from '../common/Icons.jsx'
import './FeaturesBar.css'

const FEATURES = [
  { Icon: ITruck,   title: 'Free Shipping',  desc: 'On orders over $99' },
  { Icon: ILock,    title: 'Secure Payment', desc: '100% protected transactions' },
  { Icon: IRefresh, title: 'Easy Returns',   desc: '30-day return policy' },
  { Icon: IBell,    title: '24/7 Support',   desc: 'Always here for you' },
]

const FeaturesBar = () => (
  <section className="features-bar">
    <div className="container features-bar__grid">
      {FEATURES.map(({ Icon, title, desc }) => (
        <div key={title} className="feature-item">
          <div className="feature-icon"><Icon w={20} h={20} /></div>
          <div>
            <strong>{title}</strong>
            <span>{desc}</span>
          </div>
        </div>
      ))}
    </div>
  </section>
)

export default FeaturesBar
