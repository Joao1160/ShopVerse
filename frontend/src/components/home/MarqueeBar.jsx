import React from 'react'
import { BRANDS } from '../../data/mockData.js'
import './MarqueeBar.css'

const MarqueeBar = () => (
  <div className="marquee-bar">
    <div className="marquee-track">
      {[...BRANDS, ...BRANDS, ...BRANDS].map((brand, i) => (
        <span key={i} className="marquee-item">
          <span className="marquee-dot" /> {brand}
        </span>
      ))}
    </div>
  </div>
)

export default MarqueeBar
