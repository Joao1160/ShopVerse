import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import AppRouter from './routes/AppRouter.jsx'

const App = () => {
  const theme = useSelector(s => s.ui.theme)

  // Apply theme on first render
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return <AppRouter />
}

export default App
