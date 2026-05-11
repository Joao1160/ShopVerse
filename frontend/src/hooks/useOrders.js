import { useSelector, useDispatch } from 'react-redux'
import { placeOrder, fetchMyOrders, clearOrderError, clearLastOrder } from '../store/slices/ordersSlice.js'

export const useOrders = () => {
  const dispatch = useDispatch()
  const { list, last, loading, error } = useSelector(s => s.orders)

  return {
    list, last, loading, error,
    place:       (items) => dispatch(placeOrder(items)),
    fetchMine:   ()      => dispatch(fetchMyOrders()),
    clearError:  ()      => dispatch(clearOrderError()),
    clearLast:   ()      => dispatch(clearLastOrder()),
  }
}
