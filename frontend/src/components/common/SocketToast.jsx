import React, { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import './SocketToast.css'

const SocketToast = () => {
  const notifications = useSelector(s => s.notifications.items)
  const prevLen       = useRef(0)

  // Only show toast for NEW notifications (not loaded history)
  // We track after first load
  const initialized = useRef(false)

  useEffect(() => {
    // Skip the initial bulk load from API
    if (!initialized.current) {
      initialized.current = true
      prevLen.current = notifications.length
      return
    }

    if (notifications.length > prevLen.current) {
      const latest = notifications[0]
      if (latest) {
        toast.custom(
          (t) => (
            <div className={`socket-toast ${t.visible ? 'visible' : ''}`}>
              <div className="st-dot" />
              <div className="st-body">
                <strong>{latest.title}</strong>
                <p>{latest.message}</p>
              </div>
            </div>
          ),
          { duration: 5000, id: `notif-${latest.id}` }
        )
      }
    }

    prevLen.current = notifications.length
  }, [notifications])

  return null
}

export default SocketToast
