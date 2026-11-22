import { useCallback, useEffect, useState } from 'react'

function readInitialTheme() {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

/**
 * The site is white by default. The inline script in index.html applies a saved
 * dark-mode choice before first paint; this hook keeps React in sync and saves changes.
 */
export function useTheme() {
  const [theme, setTheme] = useState(readInitialTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem('theme', next)
      } catch {
        /* storage unavailable: the choice lasts for this visit only */
      }
      return next
    })
  }, [])

  return { theme, toggle }
}
