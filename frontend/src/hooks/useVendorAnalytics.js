import { useSelector, useDispatch } from 'react-redux'
import {
  fetchAnalyticsSummary, fetchAnalyticsOrders, fetchBestProducts,
} from '../store/slices/vendorAnalyticsSlice.js'

export const useVendorAnalytics = () => {
  const dispatch = useDispatch()
  const { summary, orders, bestProducts, loading, error } = useSelector(s => s.vendorAnalytics)

  return {
    summary, orders, bestProducts, loading, error,
    fetchSummary:     () => dispatch(fetchAnalyticsSummary()),
    fetchOrders:      () => dispatch(fetchAnalyticsOrders()),
    fetchBestProducts:() => dispatch(fetchBestProducts()),
    fetchAll: () => {
      dispatch(fetchAnalyticsSummary())
      dispatch(fetchAnalyticsOrders())
      dispatch(fetchBestProducts())
    },
  }
}
