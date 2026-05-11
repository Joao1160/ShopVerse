import { useSelector, useDispatch } from 'react-redux'
import { toggleTheme, setTheme } from '../store/slices/uiSlice.js'
import { useEffect } from 'react'

export const useTheme = () => {
  const dispatch = useDispatch()
  const theme = useSelector(s => s.ui.theme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return { theme, toggleTheme: () => dispatch(toggleTheme()), setTheme: (t) => dispatch(setTheme(t)) }
}
