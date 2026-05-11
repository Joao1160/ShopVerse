import React from 'react'
import { IPackage, IDollar, ITrend, IEye, ICheck, IAlertTriangle, IPlus, IEdit, ITrash, ISearch, IClose, IUsers, IUser, IShield, IGrid, IStar, IBag, ILayout } from '../../components/common/Icons.jsx'
import ProfileBase from '../../components/common/ProfileBase.jsx'
import './AdminProfile.css'
const AdminProfile = () => (
  <div className="admin-profile-page">
    <div className="ap-stats">
      {[[IShield,'Role','Super Admin'],[IUsers,'Managed Vendors','48'],[IPackage,'Total Products','1,284']].map(([Icon,l,v]) => (
        <div key={l} className="ap-stat">
          <div className="ap-stat-icon"><Icon /></div>
          <strong>{v}</strong><span>{l}</span>
        </div>
      ))}
    </div>
    <ProfileBase accentColor="#e63b2e" roleBadge="Admin" />
  </div>
)
export default AdminProfile
