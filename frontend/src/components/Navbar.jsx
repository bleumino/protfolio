
import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import './Navbar.css'

function Navbar({ page = 'home' }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(
    () => document.documentElement.classList.contains('dark')
  )

  const isRobotics = page === 'robotics'

  const toggleTheme = () => {
    const nextTheme = !darkMode

    setDarkMode(nextTheme)
    document.documentElement.classList.toggle('dark', nextTheme)
    localStorage.setItem('theme', nextTheme ? 'dark' : 'light')
  }

  const homeLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'About', href: '#about' },
    { label: 'Robotics', href: `${import.meta.env.BASE_URL}robotics.html` },
  ]

  const roboticsLinks = [
    { label: 'Portfolio', href: `${import.meta.env.BASE_URL}#home` },
    { label: 'Resources', href: '#study-resources' },
    { label: 'Additional Resources', href: '#other-resources' },
    { label: 'Contact', href: '#contact' },
  ]

  const links = isRobotics ? roboticsLinks : homeLinks

  return (
    <motion.header
      className="navbar"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <div className="navbar-inner">
        <a
          className="navbar-brand"
          href={isRobotics ? `${import.meta.env.BASE_URL}#home` : '#home'}
        >
         Nghia Duc Tran<span>.</span>
        </a>

        <nav className="navbar-links">
          {links.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={
              darkMode ? 'Switch to light mode' : 'Switch to dark mode'
            }
          >
            {darkMode ? '☀' : '☾'}
          </button>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Navbar
