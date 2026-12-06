import { useCallback, useEffect, useState } from 'react'

// index.html sets data-theme before first paint (saved choice or OS preference).
const readTheme = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

export function useTheme() {
  const [theme, setTheme] = useState(readTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark'
    localStorage.setItem('theme', next)
    setTheme(next)
  }, [theme])

  return { theme, toggleTheme }
}
