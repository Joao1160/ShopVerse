import React, { useState } from 'react'
import { MOCK_TESTIMONIALS } from '../../data/mockData.js'
import { IStar } from '../common/Icons.jsx'
import './TestimonialsSection.css'

const TestimonialsSection = () => {
  const [active, setActive] = useState(0)

  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="testi-bg-text">REVIEWS</div>
        <span className="section-label" style={{ textAlign:'center', display:'block' }}>
          Social Proof
        </span>
        <h2 className="section-title testi-title">What Our <span>Clients</span> Say</h2>

        <div className="testi-grid">
          {MOCK_TESTIMONIALS.map((t, i) => (
            <div
              key={t.id}
              className={`testi-card ${i === active ? 'active' : ''}`}
              onClick={() => setActive(i)}
            >
              <div className="testi-stars">
                {[1,2,3,4,5].map(n => (
                  <IStar key={n} w={14} h={14} cls={n <= t.rating ? 'star-on' : 'star-off'} />
                ))}
              </div>
              <blockquote>"{t.text}"</blockquote>
              <div className="testi-author">
                <img src={t.avatar} alt={t.name} />
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role} — {t.product}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="testi-nav">
          <button onClick={() => setActive(a => (a - 1 + MOCK_TESTIMONIALS.length) % MOCK_TESTIMONIALS.length)}>
            &lsaquo;
          </button>
          <button onClick={() => setActive(a => (a + 1) % MOCK_TESTIMONIALS.length)}>
            &rsaquo;
          </button>
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
