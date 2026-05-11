import { useSelector, useDispatch } from 'react-redux'
import {
  fetchAllUsers, fetchPendingVendors,
  approveRejectVendor, toggleUserStatus,
  grantVendorPermission, revokeVendorPermission,
} from '../store/slices/adminSlice.js'
import {
  adminFetchProducts, adminUpdateProductStatus,
} from '../store/slices/productsSlice.js'
import { PERMISSIONS } from '../api/adminApi.js'

export const useAdmin = () => {
  const dispatch = useDispatch()
  const { users, pendingVendors, loading, error } = useSelector(s => s.admin)
  const { adminList: pendingProducts } = useSelector(s => s.products)

  return {
    users, pendingVendors, pendingProducts, loading, error,
    PERMISSIONS,

    fetchUsers:       ()               => dispatch(fetchAllUsers()),
    fetchPending:     ()               => dispatch(fetchPendingVendors()),
    vendorAction:     (id, action)     => dispatch(approveRejectVendor({ id, action })),
    userStatusAction: (id, action)     => dispatch(toggleUserStatus({ id, action })),

    fetchProducts:    (status)         => dispatch(adminFetchProducts(status)),
    productAction:    (id, action)     => dispatch(adminUpdateProductStatus({ id, action })),

    // Permissions
    grantPermission:  (vendorId, permission) => dispatch(grantVendorPermission({ vendorId, permission })),
    revokePermission: (vendorId, permission) => dispatch(revokeVendorPermission({ vendorId, permission })),
  }
}
