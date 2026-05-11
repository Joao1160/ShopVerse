import React from 'react'
import './LoadingSpinner.css'

const LoadingSpinner = ({ fullPage, size = 'md' }) => {
  if (fullPage) return (
    <div className="spinner-fullpage">
      <div className="spinner-logo">S</div>
      <div className="spinner-ring" />
    </div>
  )
  return <div className={`spinner spinner--${size}`} />
}

export default LoadingSpinner
