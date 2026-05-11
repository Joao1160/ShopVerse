import React, { useEffect, useState } from 'react'
import { useProducts } from '../../hooks/useProducts.js'
import { useSelector } from 'react-redux'
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx'
import { PRODUCT_CATEGORIES } from '../../data/mockData.js'
import toast from 'react-hot-toast'
import { IPlus, IEdit, ITrash, ISearch, ICheck, IClose, IShield } from '../../components/common/Icons.jsx'
import './VendorProducts.css'

const EMPTY_FORM = { name:'', description:'', price:'', stockQuantity:'', imageUrl:'', category:'' }
const CAN_CREATE = 'CanCreateProduct'
const CAN_UPDATE = 'CanUpdateProduct'
const CAN_DELETE = 'CanDeleteProduct'

const VendorProducts = () => {
  const { mine, loading, fetchMine, create, update, remove } = useProducts()
  const user        = useSelector(s => s.auth.user)
  const permissions = user?.permissions || []

  // If no permissions array present at all, assume all allowed (backend decides via 403)
  const canCreate = permissions.length === 0 || permissions.includes(CAN_CREATE)
  const canUpdate = permissions.length === 0 || permissions.includes(CAN_UPDATE)
  const canDelete = permissions.length === 0 || permissions.includes(CAN_DELETE)

  const [search,  setSearch]  = useState('')
  const [modal,   setModal]   = useState(false)
  const [editing, setEditing] = useState(null)
  const [form,    setForm]    = useState(EMPTY_FORM)
  const [saving,  setSaving]  = useState(false)

  useEffect(() => { fetchMine() }, [])

  const filtered = mine.filter(p =>
    (p.name || '').toLowerCase().includes(search.toLowerCase())
  )

  const openCreate = () => {
    if (!canCreate) { toast.error('You need CreateProduct permission from admin'); return }
    setEditing(null); setForm(EMPTY_FORM); setModal(true)
  }

  const openEdit = (p) => {
    if (!canUpdate) { toast.error('You need UpdateProduct permission from admin'); return }
    setEditing(p)
    setForm({
      name:          p.name          || '',
      description:   p.description   || '',
      price:         p.price         || '',
      stockQuantity: p.stockQuantity ?? p.stock ?? '',
      imageUrl:      p.imageUrl      || p.image || '',
      category:      p.category      || '',
    })
    setModal(true)
  }

  const handleSave = async () => {
    if (!form.name?.trim())    { toast.error('Product name is required'); return }
    if (!form.price)           { toast.error('Price is required'); return }
    if (!form.category)        { toast.error('Please select a category'); return }
    setSaving(true)
    const data = { ...form, price: +form.price, stockQuantity: +form.stockQuantity }
    const res  = editing ? await update(editing.id, data) : await create(data)
    setSaving(false)
    if (!res.error) {
      setModal(false)
      toast.success(editing ? 'Product updated' : 'Product created — pending admin approval')
    } else {
      toast.error(res.payload || 'Operation failed')
    }
  }

  const handleDelete = async (id) => {
    if (!canDelete) { toast.error('You need DeleteProduct permission from admin'); return }
    if (!confirm('Delete this product?')) return
    const res = await remove(id)
    if (res.error) toast.error(res.payload || 'Delete failed')
  }

  const STATUS_CFG = {
    Approved:{ color:'#22c55e', bg:'rgba(34,197,94,0.1)' },
    Pending: { color:'#f59e0b', bg:'rgba(245,158,11,0.1)' },
    Rejected:{ color:'#ef4444', bg:'rgba(239,68,68,0.1)' },
  }

  return (
    <div className="vendor-products">
      <div className="vp-header">
        <div>
          <span className="section-label">Vendor Panel</span>
          <h1 className="section-title">My <span>Products</span></h1>
        </div>
        <button className="btn-primary" onClick={openCreate}>
          <IPlus w={14} h={14} /> Add Product
        </button>
      </div>

      {!canCreate && (
        <div className="vp-perm-banner">
          <IShield w={16} h={16} />
          <span>
            Contact admin to grant product management permissions:
            <strong> CreateProduct</strong>, <strong>UpdateProduct</strong>, <strong>DeleteProduct</strong>.
          </span>
        </div>
      )}

      <div className="vp-toolbar">
        <div className="vp-search">
          <ISearch w={14} h={14} />
          <input placeholder="Search products…" value={search}
            onChange={e => setSearch(e.target.value)} />
        </div>
        <span className="vp-count">{filtered.length} product{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {loading ? (
        <div style={{ display:'flex', justifyContent:'center', padding:60 }}>
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <div className="vp-table-wrap">
          <div className="vpt-head">
            <span>Product</span>
            <span>Category</span>
            <span>Price</span>
            <span>Stock</span>
            <span>Status</span>
            <span>Actions</span>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-placeholder" style={{ padding:'40px 0' }}>
              <p>No products yet. Add your first product!</p>
            </div>
          ) : filtered.map(p => {
            const status = p.status || 'Pending'
            const scfg   = STATUS_CFG[status] || STATUS_CFG.Pending
            return (
              <div key={p.id} className="vpt-row">
                <div className="vpt-product">
                  {(p.imageUrl || p.image) &&
                    <img src={p.imageUrl || p.image} alt={p.name} />}
                  <div>
                    <strong>{p.name}</strong>
                  </div>
                </div>
                <span className="vpt-cat">{p.category || '—'}</span>
                <span className="vpt-price">${p.price}</span>
                <span className={`vpt-stock ${(p.stockQuantity ?? p.stock ?? 0) < 10 ? 'low' : ''}`}>
                  {p.stockQuantity ?? p.stock ?? 0}
                </span>
                <span className="vpt-status" style={{ color: scfg.color, background: scfg.bg }}>
                  {status}
                </span>
                <div className="vpt-actions">
                  <button className="vpt-btn edit" onClick={() => openEdit(p)} title="Edit">
                    <IEdit w={13} h={13} />
                  </button>
                  <button className="vpt-btn del" onClick={() => handleDelete(p.id)} title="Delete">
                    <ITrash w={13} h={13} />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* ── Add / Edit Modal ── */}
      {modal && (
        <div className="vpm-overlay" onClick={() => setModal(false)}>
          <div className="vpm-box" onClick={e => e.stopPropagation()}>
            <div className="vpm-head">
              <h3>{editing ? 'Edit Product' : 'Add New Product'}</h3>
              <button onClick={() => setModal(false)}><IClose w={18} h={18} /></button>
            </div>

            <div className="vpm-body">
              <div className="vpm-field">
                <label>Product Name *</label>
                <input type="text" value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="Enter product name" />
              </div>

              <div className="vpm-field">
                <label>Category *</label>
                <select
                  value={form.category}
                  onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                  className="vpm-select">
                  <option value="">-- Select category --</option>
                  {PRODUCT_CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="vpm-field">
                <label>Price *</label>
                <input type="number" min="0" step="0.01" value={form.price}
                  onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
                  placeholder="0.00" />
              </div>

              <div className="vpm-field">
                <label>Stock Quantity</label>
                <input type="number" min="0" value={form.stockQuantity}
                  onChange={e => setForm(f => ({ ...f, stockQuantity: e.target.value }))}
                  placeholder="0" />
              </div>

              <div className="vpm-field vpm-field--full">
                <label>Image URL</label>
                <input type="url" value={form.imageUrl}
                  onChange={e => setForm(f => ({ ...f, imageUrl: e.target.value }))}
                  placeholder="https://..." />
              </div>

              <div className="vpm-field vpm-field--full">
                <label>Description</label>
                <textarea rows={3} value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  placeholder="Describe your product…" />
              </div>
            </div>

            <div className="vpm-foot">
              <button className="btn-outline" onClick={() => setModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={handleSave} disabled={saving}>
                {saving ? 'Saving…' : <><ICheck w={14} h={14} /> {editing ? 'Update' : 'Create'}</>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default VendorProducts
