import React, { useState } from 'react'
import { useAuth } from '../../hooks/useAuth.js'
import { ICamera, IEdit, ISave, ILock } from '../common/Icons.jsx'
import toast from 'react-hot-toast'
import './ProfileBase.css'

const ProfileBase = ({ accentColor, roleBadge, extraTabs = [], extraTabContent = {} }) => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')
  const [editing,   setEditing]   = useState(false)
  const [form, setForm] = useState({
    name:    user?.name    || 'John Doe',
    email:   user?.email   || 'john@example.com',
    phone:   '+20 100 123 4567',
    address: '123 Tahrir St, Cairo, Egypt',
    bio:     'ShopVerse member.',
  })
  const [pwForm, setPwForm] = useState({ current:'', newPw:'', confirm:'' })

  const coreTabs = ['profile', 'security', 'preferences']
  const allTabs  = [...coreTabs, ...extraTabs]

  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSave = () => { setEditing(false); toast.success('Profile updated!') }

  return (
    <div className="profile-base">
      {/* Avatar card */}
      <div className="pb-avatar-card" style={{ '--role-color': accentColor }}>
        <div className="pb-avatar-wrap">
          <div className="pb-avatar">{form.name[0].toUpperCase()}</div>
          <button className="pb-avatar-edit" title="Change photo">
            <ICamera w={12} h={12} />
          </button>
        </div>
        <h2>{form.name}</h2>
        <span className="pb-role-tag">{roleBadge}</span>
        <p className="pb-email">{form.email}</p>
      </div>

      {/* Tabs */}
      <div className="pb-tabs">
        {allTabs.map(t => (
          <button
            key={t}
            className={`pb-tab ${activeTab === t ? 'active' : ''}`}
            onClick={() => setActiveTab(t)}
            style={activeTab === t ? { borderBottomColor: accentColor, color: accentColor } : {}}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Profile tab */}
      {activeTab === 'profile' && (
        <div className="pb-card">
          <div className="pb-card-head">
            <h3>Personal Information</h3>
            <button
              className={editing ? 'btn-primary pb-save' : 'pb-edit-btn'}
              onClick={editing ? handleSave : () => setEditing(true)}
            >
              {editing
                ? <><ISave w={14} h={14} /> Save</>
                : <><IEdit w={14} h={14} /> Edit</>
              }
            </button>
          </div>
          <div className="pb-fields">
            {[
              ['Full Name',  'name'],
              ['Email',      'email'],
              ['Phone',      'phone'],
              ['Address',    'address'],
            ].map(([label, key]) => (
              <div key={key} className="pb-field">
                <label>{label}</label>
                {editing
                  ? <input value={form[key]} onChange={e => upd(key, e.target.value)} />
                  : <span>{form[key]}</span>
                }
              </div>
            ))}
            <div className="pb-field pb-field--full">
              <label>Bio</label>
              {editing
                ? <textarea rows={3} value={form.bio} onChange={e => upd('bio', e.target.value)} />
                : <span>{form.bio}</span>
              }
            </div>
          </div>
        </div>
      )}

      {/* Security tab */}
      {activeTab === 'security' && (
        <div className="pb-card">
          <div className="pb-card-head"><h3>Change Password</h3></div>
          <div className="pb-fields">
            {[['Current Password','current'],['New Password','newPw'],['Confirm Password','confirm']].map(([l,k]) => (
              <div key={k} className="pb-field">
                <label><ILock w={12} h={12} /> {l}</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={pwForm[k]}
                  onChange={e => setPwForm(f => ({ ...f, [k]: e.target.value }))}
                />
              </div>
            ))}
            <div className="pb-field pb-field--full">
              <button className="btn-primary" onClick={() => toast.success('Password updated!')}>
                Update Password
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Preferences tab */}
      {activeTab === 'preferences' && (
        <div className="pb-card">
          <div className="pb-card-head"><h3>Notification Preferences</h3></div>
          <div className="pb-prefs">
            {[
              ['Email Notifications', 'Order updates via email'],
              ['SMS Alerts',          'Delivery SMS alerts'],
              ['Newsletter',          'Weekly deals'],
              ['Two-Factor Auth',     'Extra account security'],
            ].map(([title, desc]) => (
              <div key={title} className="pb-pref-item">
                <div>
                  <strong>{title}</strong>
                  <small>{desc}</small>
                </div>
                <label className="toggle">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-slider" style={{ '--t-color': accentColor }} />
                </label>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Extra role-specific tabs */}
      {extraTabs.includes(activeTab) && extraTabContent[activeTab]}
    </div>
  )
}

export default ProfileBase
