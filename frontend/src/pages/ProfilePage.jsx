import React, { useState } from 'react'
import { useAuth } from '../hooks/useAuth.js'
import toast from 'react-hot-toast'
import './ProfilePage.css'

const ProfilePage = () => {
  const { user } = useAuth()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    name: user?.name || 'John Doe',
    email: user?.email || 'john@example.com',
    phone: '+1 555 123 4567',
    address: '123 Main Street, New York, USA',
    bio: 'Passionate shopper and tech enthusiast.',
  })
  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' })
  const [activeTab, setActiveTab] = useState('profile')

  const handleSave = () => {
    setEditing(false)
    toast.success('Profile updated!')
  }

  const TABS = ['profile', 'security', 'preferences']

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-layout">
          {/* Sidebar */}
          <aside className="profile-sidebar">
            <div className="profile-avatar-section">
              <div className="profile-avatar">
                <span>{form.name[0].toUpperCase()}</span>
                <button className="avatar-edit"><FiCamera /></button>
              </div>
              <h3>{form.name}</h3>
              <span className="profile-role">{user?.role || 'Customer'}</span>
            </div>
            <nav className="profile-nav">
              {TABS.map(t => (
                <button key={t} className={`pnav-btn ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </nav>
          </aside>

          {/* Content */}
          <div className="profile-content">
            {activeTab === 'profile' && (
              <div className="profile-card">
                <div className="pc-header">
                  <h2>Personal Information</h2>
                  <button className={editing ? 'btn-primary save-btn' : 'edit-btn'} onClick={editing ? handleSave : () => setEditing(true)}>
                    {editing ? <><FiSave /> Save</> : <><FiEdit2 /> Edit</>}
                  </button>
                </div>
                <div className="profile-fields">
                  {[
                    [FiUser, 'Full Name', 'name'],
                    [FiMail, 'Email', 'email'],
                    [FiPhone, 'Phone', 'phone'],
                    [FiMapPin, 'Address', 'address'],
                  ].map(([Icon, label, key]) => (
                    <div key={key} className="pf-item">
                      <label><Icon /> {label}</label>
                      {editing
                        ? <input value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
                        : <span>{form[key]}</span>
                      }
                    </div>
                  ))}
                  <div className="pf-item pf-item--full">
                    <label>Bio</label>
                    {editing
                      ? <textarea value={form.bio} onChange={e => setForm(f => ({ ...f, bio: e.target.value }))} rows={3} />
                      : <span>{form.bio}</span>
                    }
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="profile-card">
                <div className="pc-header"><h2>Change Password</h2></div>
                <div className="profile-fields">
                  {[['current','Current Password'],['newPw','New Password'],['confirm','Confirm Password']].map(([k,l]) => (
                    <div key={k} className="pf-item">
                      <label>{l}</label>
                      <input type="password" value={pwForm[k]} onChange={e => setPwForm(f => ({ ...f, [k]: e.target.value }))} placeholder="••••••••" />
                    </div>
                  ))}
                  <button className="btn-primary" style={{ marginTop: 8 }} onClick={() => toast.success('Password updated!')}>Update Password</button>
                </div>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="profile-card">
                <div className="pc-header"><h2>Preferences</h2></div>
                <div className="pref-list">
                  {[
                    ['Email Notifications', 'Receive order updates via email'],
                    ['SMS Notifications', 'Get SMS alerts for deliveries'],
                    ['Newsletter', 'Weekly deals and new arrivals'],
                    ['Two-Factor Auth', 'Extra security for your account'],
                  ].map(([title, desc]) => (
                    <div key={title} className="pref-item">
                      <div>
                        <strong>{title}</strong>
                        <small>{desc}</small>
                      </div>
                      <label className="toggle">
                        <input type="checkbox" defaultChecked />
                        <span className="toggle-slider" />
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage
