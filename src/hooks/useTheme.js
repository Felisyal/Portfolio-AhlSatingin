// Light/dark theme state. Reads the theme set by the inline script in index.html,
// writes it to <html data-theme> and remembers it in localStorage.
import { useEffect, useState } from 'react'

function getInitialTheme() {
  const current = document.documentElement.getAttribute('data-theme')
  if (current === 'light' || current === 'dark') return current
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a0a0a' : '#ffffff')
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Storage can be blocked (private mode) — the toggle still works for this visit.
    }
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  return { theme, toggleTheme }
}
