import React, { useState, useEffect } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { IFilter, IGrid, ISearch, IClose } from '../components/common/Icons.jsx'
import { useProducts } from '../hooks/useProducts.js'
import { MOCK_CATEGORIES } from '../data/mockData.js'
import ProductCard from '../components/common/ProductCard.jsx'
import LoadingSpinner from '../components/common/LoadingSpinner.jsx'
import './ShopPage.css'

const SORT_OPTIONS = [
  { value: 'newest',     label: 'Newest First' },
  { value: 'price_asc',  label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
]

const ShopPage = () => {
  const { category } = useParams()
  const [searchParams] = useSearchParams()
  const { browsed, loading, browse } = useProducts()

  const [view, setView]       = useState('grid')
  const [sort, setSort]       = useState('newest')
  const [localFilters, setLocalFilters] = useState({
    search:   searchParams.get('search') || '',
    category: category || '',
    minPrice: '',
    maxPrice: '',
  })

  // Fetch from API whenever filters change
  useEffect(() => {
    browse({
      search:   localFilters.search,
      category: localFilters.category,
      minPrice: localFilters.minPrice,
      maxPrice: localFilters.maxPrice,
    })
  }, [localFilters.search, localFilters.category, localFilters.minPrice, localFilters.maxPrice])

  // Sync URL category param
  useEffect(() => {
    setLocalFilters(f => ({ ...f, category: category || '' }))
  }, [category])

  // Client-side sort only (browse API doesn't support sort)
  const sorted = [...browsed].sort((a, b) => {
    if (sort === 'price_asc')  return a.price - b.price
    if (sort === 'price_desc') return b.price - a.price
    return (b.id ?? 0) - (a.id ?? 0)
  })

  const update = (key, val) => setLocalFilters(f => ({ ...f, [key]: val }))
  const reset  = () => setLocalFilters({ search: '', category: '', minPrice: '', maxPrice: '' })

  return (
    <div className="shop-page">
      <div className="shop-page__hero">
        <div className="container">
          <span className="section-label">Browse</span>
          <h1 className="section-title">
            {localFilters.category
              ? localFilters.category.charAt(0).toUpperCase() + localFilters.category.slice(1)
              : 'All Products'}
          </h1>
          <p>{sorted.length} products found</p>
        </div>
      </div>

      <div className="container shop-page__body">
        {/* Sidebar */}
        <aside className="shop-sidebar">
          <div className="sidebar-section">
            <h4>Categories</h4>
            <button className={`filter-btn ${!localFilters.category ? 'active' : ''}`}
              onClick={() => update('category', '')}>All Products</button>
            {MOCK_CATEGORIES.map(c => (
              <button key={c.id}
                className={`filter-btn ${localFilters.category === c.slug ? 'active' : ''}`}
                onClick={() => update('category', c.slug)}>
                {c.icon} {c.name}
              </button>
            ))}
          </div>

          <div className="sidebar-section">
            <h4>Price Range</h4>
            <div className="price-inputs">
              <input type="number" placeholder="Min $"
                value={localFilters.minPrice}
                onChange={e => update('minPrice', e.target.value)} />
              <span>—</span>
              <input type="number" placeholder="Max $"
                value={localFilters.maxPrice}
                onChange={e => update('maxPrice', e.target.value)} />
            </div>
          </div>

          <button className="clear-filters" onClick={reset}>
            <IClose /> Clear Filters
          </button>
        </aside>

        {/* Main */}
        <div className="shop-main">
          <div className="shop-toolbar">
            <div className="search-bar">
              <ISearch />
              <input placeholder="Search products…"
                value={localFilters.search}
                onChange={e => update('search', e.target.value)} />
            </div>
            <select value={sort} onChange={e => setSort(e.target.value)}>
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <div className="view-toggle">
              <button className={view === 'grid' ? 'active' : ''} onClick={() => setView('grid')}><IGrid /></button>
              <button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')}></button>
            </div>
          </div>

          {loading ? (
            <div style={{ display:'flex', justifyContent:'center', padding:'60px 0' }}>
              <LoadingSpinner size="lg" />
            </div>
          ) : sorted.length === 0 ? (
            <div className="no-results">
              
              <p>No products found</p>
              <button onClick={reset} className="btn-primary">Clear Filters</button>
            </div>
          ) : (
            <div className={`products-grid ${view === 'list' ? 'list-view' : ''}`}>
              {sorted.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ShopPage
