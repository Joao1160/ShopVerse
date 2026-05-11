import React from 'react'
import HeroSection from '../components/home/HeroSection.jsx'
import MarqueeBar from '../components/home/MarqueeBar.jsx'
import FeaturesBar from '../components/home/FeaturesBar.jsx'
import CategoriesSection from '../components/home/CategoriesSection.jsx'
import BannerSection from '../components/home/BannerSection.jsx'
import TrendingSection from '../components/home/TrendingSection.jsx'
import TestimonialsSection from '../components/home/TestimonialsSection.jsx'
import './HomePage.css'

const HomePage = () => (
  <div className="home-page">
    <HeroSection />
    <MarqueeBar />
    <FeaturesBar />
    <CategoriesSection />
    <BannerSection />
    <TrendingSection />
    <TestimonialsSection />
  </div>
)

export default HomePage
