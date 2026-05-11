import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from '../components/layout/Layout.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'
import RoleRedirect from './RoleRedirect.jsx'
import LoadingSpinner from '../components/common/LoadingSpinner.jsx'

// Public pages
const HomePage        = lazy(() => import('../pages/HomePage.jsx'))
const ShopPage        = lazy(() => import('../pages/ShopPage.jsx'))
const ProductPage     = lazy(() => import('../pages/ProductPage.jsx'))
const NotFoundPage    = lazy(() => import('../pages/NotFoundPage.jsx'))

// Customer pages
const CartPage        = lazy(() => import('../pages/CartPage.jsx'))
const CheckoutPage    = lazy(() => import('../pages/CheckoutPage.jsx'))
const CustomerProfile = lazy(() => import('../pages/customer/CustomerProfile.jsx'))
const CustomerOrders  = lazy(() => import('../pages/customer/CustomerOrders.jsx'))
const CustomerFavorites= lazy(() => import('../pages/customer/CustomerFavorites.jsx'))

// Vendor pages
const VendorLayout    = lazy(() => import('../pages/vendor/VendorLayout.jsx'))
const VendorOverview  = lazy(() => import('../pages/vendor/VendorOverview.jsx'))
const VendorProducts  = lazy(() => import('../pages/vendor/VendorProducts.jsx'))
const VendorOrders    = lazy(() => import('../pages/vendor/VendorOrders.jsx'))
const VendorProfile   = lazy(() => import('../pages/vendor/VendorProfile.jsx'))

// Admin pages
const AdminLayout     = lazy(() => import('../pages/admin/AdminLayout.jsx'))
const AdminOverview   = lazy(() => import('../pages/admin/AdminOverview.jsx'))
const AdminVendors    = lazy(() => import('../pages/admin/AdminVendors.jsx'))
const AdminProducts   = lazy(() => import('../pages/admin/AdminProducts.jsx'))
const AdminUsers      = lazy(() => import('../pages/admin/AdminUsers.jsx'))
const AdminProfile    = lazy(() => import('../pages/admin/AdminProfile.jsx'))

const AppRouter = () => (
  <BrowserRouter>
    <Suspense fallback={<LoadingSpinner fullPage />}>
      <Routes>
        <Route path="/" element={<Layout />}>

          {/* ─── PUBLIC ─────────────────────────────── */}
          <Route index element={<HomePage />} />
          <Route path="shop" element={<ShopPage />} />
          <Route path="shop/:category" element={<ShopPage />} />
          <Route path="product/:id" element={<ProductPage />} />
          <Route path="cart" element={<CartPage />} />

          {/* ─── AUTO-REDIRECT AFTER LOGIN ──────────── */}
          <Route path="dashboard" element={<RoleRedirect />} />

          {/* ─── CUSTOMER (any authenticated user) ──── */}
          <Route element={<ProtectedRoute />}>
            <Route path="checkout"         element={<CheckoutPage />} />
            <Route path="profile"          element={<CustomerProfile />} />
            <Route path="orders"           element={<CustomerOrders />} />
            <Route path="favorites"         element={<CustomerFavorites />} />
          </Route>

          {/* ─── VENDOR ─────────────────────────────── */}
          <Route element={<ProtectedRoute requiredRole="vendor" />}>
            <Route path="vendor" element={<VendorLayout />}>
              <Route index          element={<VendorOverview />} />
              <Route path="products" element={<VendorProducts />} />
              <Route path="orders"   element={<VendorOrders />} />
              <Route path="profile"  element={<VendorProfile />} />
            </Route>
          </Route>

          {/* ─── ADMIN ──────────────────────────────── */}
          <Route element={<ProtectedRoute requiredRole="admin" />}>
            <Route path="admin" element={<AdminLayout />}>
              <Route index          element={<AdminOverview />} />
              <Route path="vendors"  element={<AdminVendors />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="users"    element={<AdminUsers />} />
              <Route path="profile"  element={<AdminProfile />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  </BrowserRouter>
)

export default AppRouter
