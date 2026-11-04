// Renders the floating pill navbar with section links and the theme toggle.
import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import content from '../content.js'
import useTheme from '../hooks/useTheme.js'
import './Navbar.css'

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [activeHref, setActiveHref] = useState(content.nav[0].href)

  // Highlight the link for whichever section is currently under the navbar.
  useEffect(() => {
    const sections = content.nav
      .map((item) => document.querySelector(item.href))
      .filter(Boolean)
    if (sections.length === 0) return

    let frame = 0
    const update = () => {
      frame = 0
      const marker = window.scrollY + window.innerHeight * 0.35
      let current = '#' + sections[0].id
      for (const section of sections) {
        if (section.offsetTop <= marker) current = '#' + section.id
      }
      // At the very bottom of the page, the last section is active.
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = '#' + sections[sections.length - 1].id
      }
      setActiveHref(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  const isDark = theme === 'dark'

  return (
    <header className="navbar-wrap">
      <nav className="navbar" aria-label="Main">
        <ul className="navbar-links">
          {content.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={'navbar-link' + (activeHref === item.href ? ' is-active' : '')}
                aria-current={activeHref === item.href ? 'true' : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {isDark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
        </button>
      </nav>
    </header>
  )
}
