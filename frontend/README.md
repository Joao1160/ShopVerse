# ShopVerse Frontend

Multi-vendor e-commerce frontend built with React + Redux + Socket.IO.

---

## Tech Stack

| Layer        | Technology                       |
|-------------|----------------------------------|
| Framework   | React 18 + Vite                  |
| State       | Redux Toolkit                    |
| Routing     | React Router v6                  |
| HTTP        | Axios + interceptors             |
| Real-time   | Socket.IO client                 |
| Styling     | Pure CSS (per-page files)        |
| Toasts      | react-hot-toast                  |
| Icons       | react-icons (Feather)            |
| Animations  | Framer Motion + CSS              |

---

## Project Structure

```
src/
├── api/
│   ├── axiosInstance.js     # Axios + auth interceptors
│   ├── authApi.js           # Auth endpoints
│   ├── productsApi.js       # Products endpoints
│   ├── ordersApi.js         # Orders endpoints
│   └── socketApi.js         # Socket.IO connection + events
│
├── store/
│   ├── index.js             # Redux store
│   └── slices/
│       ├── authSlice.js     # Login / Register / Logout
│       ├── cartSlice.js     # Cart with localStorage persist
│       ├── productsSlice.js # Products + filters
│       ├── uiSlice.js       # Theme + modals + mobile menu
│       └── notificationsSlice.js  # Socket notifications
│
├── hooks/
│   ├── useAuth.js           # Auth + socket connect/disconnect
│   ├── useCart.js           # Cart operations
│   ├── useProducts.js       # Products fetching + filters
│   ├── useTheme.js          # Dark / Light mode
│   └── useNotifications.js  # Notification bell
│
├── routes/
│   ├── AppRouter.jsx        # All routes definition
│   ├── ProtectedRoute.jsx   # Role-based guard
│   └── RoleRedirect.jsx     # /dashboard → correct page
│
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx       # Role-aware navbar
│   │   ├── Footer.jsx
│   │   ├── Layout.jsx       # Main layout wrapper
│   │   └── CartDrawer.jsx   # Slide-in cart
│   └── common/
│       ├── AuthModal.jsx    # Login/Register + demo accounts
│       ├── ProductCard.jsx  # Reusable product card
│       ├── ProfileBase.jsx  # Shared profile UI (all roles)
│       ├── ThemeToggle.jsx  # FAB theme switcher
│       ├── ScrollToTop.jsx  # Scroll to top button
│       ├── SocketToast.jsx  # Real-time toast on socket events
│       └── LoadingSpinner.jsx
│
├── pages/
│   ├── HomePage.jsx         # Public landing
│   ├── ShopPage.jsx         # Browse + filter products
│   ├── ProductPage.jsx      # Product detail + reviews
│   ├── CartPage.jsx         # Cart management
│   ├── CheckoutPage.jsx     # Multi-step checkout
│   ├── customer/
│   │   ├── CustomerProfile.jsx
│   │   ├── CustomerOrders.jsx
│   │   └── CustomerWishlist.jsx
│   ├── vendor/
│   │   ├── VendorLayout.jsx   # Sidebar layout
│   │   ├── VendorOverview.jsx # Stats + live socket feed
│   │   ├── VendorProducts.jsx # CRUD products table
│   │   ├── VendorOrders.jsx   # Orders list
│   │   └── VendorProfile.jsx  # Profile + store settings
│   └── admin/
│       ├── AdminLayout.jsx    # Sidebar layout
│       ├── AdminOverview.jsx  # Approve vendors + products
│       ├── AdminVendors.jsx
│       ├── AdminProducts.jsx
│       ├── AdminUsers.jsx
│       └── AdminProfile.jsx
│
├── utils/
│   ├── formatters.js        # Price, date, truncate helpers
│   ├── validators.js        # Form validation
│   ├── constants.js         # Roles, events, demo users
│   └── storage.js           # localStorage wrapper
│
├── data/
│   └── mockData.js          # Mock products, categories, testimonials
│
└── styles/
    └── globals.css          # CSS variables, reset, utilities
```

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Create .env file
cp .env.example .env

# 3. Start dev server
npm run dev
# → http://localhost:3000
```

---

## Environment Variables

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

---

## Demo Accounts (no backend needed)

Open the **Sign In** modal and click any demo button:

| Role     | Email               | Access                          |
|---------|---------------------|---------------------------------|
| Customer | customer@demo.com   | Shop, Cart, Orders, Wishlist    |
| Vendor   | vendor@demo.com     | Dashboard, Products, Orders     |
| Admin    | admin@demo.com      | Full admin panel, Approvals     |

---

## Role-Based Routing

| Role     | Protected Pages                                        |
|---------|--------------------------------------------------------|
| Guest    | `/`, `/shop`, `/product/:id`, `/cart`                 |
| Customer | + `/checkout`, `/profile`, `/orders`, `/wishlist`     |
| Vendor   | + `/vendor`, `/vendor/products`, `/vendor/orders`     |
| Admin    | + `/admin`, `/admin/vendors`, `/admin/products`, etc. |

- Visiting a protected route while logged out → opens **Login modal**
- Visiting `/dashboard` → auto-redirects to correct role page

---

## Socket.IO Events

```js
// Vendor receives these events:
'order:new'        → New order notification (toast + bell)
'product:approved' → Product approved by admin
'notification'     → Generic notification
```

Connect/disconnect is managed automatically by `useAuth` hook.

---

## Build

```bash
npm run build
# Output in /dist
```
