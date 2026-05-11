import React from 'react'
import { IPackage, IDollar, ITrend, IEye, ICheck, IAlertTriangle, IPlus, IEdit, ITrash, ISearch, IClose, IUsers, IUser, IShield, IGrid, IStar, IBag, ILayout } from '../../components/common/Icons.jsx'
import ProfileBase from '../../components/common/ProfileBase.jsx'
import './VendorProfile.css'

const VendorProfile = () => {
  const extraTabContent = {
    storefront: (
      <div className="vp-store-tab">
        <h3 style={{ fontFamily:'var(--font-display)', fontSize:22, marginBottom:20 }}>Store Settings</h3>
        <div className="vps-fields">
          {[['Store Name','TimeCraft Official'],['Store Description','Premium watches and timepieces'],['Store URL','timecraft.shopverse.com'],['Return Policy','30 days no-questions-asked']].map(([l,v]) => (
            <div key={l} className="vps-field">
              <label>{l}</label>
              <input defaultValue={v} />
            </div>
          ))}
        </div>
      </div>
    ),
  }

  return (
    <div className="vendor-profile-page">
      <div className="container-flush">
        <div className="vprof-header">
          <span className="section-label">Vendor Panel</span>
          <h1 className="section-title">My <span>Profile</span></h1>
        </div>
        <div className="vprof-stats">
          {[[IDollar,'Revenue','$12,840'],[IPackage,'Products','18'],[IStar,'Rating','4.8']].map(([Icon,l,v]) => (
            <div key={l} className="vprof-stat">
              <div className="vprs-icon" style={{ background:'rgba(245,158,11,0.12)', color:'#f59e0b' }}><Icon /></div>
              <strong>{v}</strong><span>{l}</span>
            </div>
          ))}
        </div>
        <ProfileBase
          accentColor="#f59e0b"
          roleBadge="Vendor"
          extraTabs={['storefront']}
          extraTabContent={extraTabContent}
        />
      </div>
    </div>
  )
}
export default VendorProfile
