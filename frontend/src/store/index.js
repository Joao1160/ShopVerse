import { configureStore } from '@reduxjs/toolkit'
import authReducer             from './slices/authSlice.js'
import cartReducer             from './slices/cartSlice.js'
import productsReducer         from './slices/productsSlice.js'
import ordersReducer           from './slices/ordersSlice.js'
import favoritesReducer        from './slices/favoritesSlice.js'
import adminReducer            from './slices/adminSlice.js'
import uiReducer               from './slices/uiSlice.js'
import notificationsReducer    from './slices/notificationsSlice.js'
import vendorAnalyticsReducer  from './slices/vendorAnalyticsSlice.js'

export const store = configureStore({
  reducer: {
    auth:            authReducer,
    cart:            cartReducer,
    products:        productsReducer,
    orders:          ordersReducer,
    favorites:       favoritesReducer,
    admin:           adminReducer,
    ui:              uiReducer,
    notifications:   notificationsReducer,
    vendorAnalytics: vendorAnalyticsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
})
