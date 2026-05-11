import { useSelector, useDispatch } from 'react-redux'
import {
  fetchNotifications, markNotificationRead,
  markAllRead, clearNotifications,
} from '../store/slices/notificationsSlice.js'

export const useNotifications = () => {
  const dispatch = useDispatch()
  const { items, unreadCount, connected, loading } = useSelector(s => s.notifications)

  return {
    items, unreadCount, connected, loading,
    fetchAll:  ()    => dispatch(fetchNotifications()),
    markRead:  (id)  => dispatch(markNotificationRead(id)),
    markAllRead: ()  => dispatch(markAllRead()),
    clear:     ()    => dispatch(clearNotifications()),
  }
}
