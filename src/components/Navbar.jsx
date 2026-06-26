import { useState, useEffect } from 'react'
import { LogoIcon, MenuIcon, CloseIcon } from './Icons.jsx'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`} role="banner">
      <nav className="navbar__inner container" aria-label="Primary navigation">
        <a href="/" className="navbar__logo" aria-label="NeuralFlow home">
          <LogoIcon size={30} />
          <span className="navbar__brand">NeuralFlow</span>
        </a>

        <ul className="navbar__links" role="list">
          <li><a href="#features" className="navbar__link">Features</a></li>
          <li><a href="#pricing" className="navbar__link">Pricing</a></li>
          <li><a href="#testimonials" className="navbar__link">Reviews</a></li>
          <li><a href="#" className="navbar__link">Docs</a></li>
        </ul>

        <div className="navbar__actions">
          <a href="#" className="navbar__btn-ghost">Log in</a>
          <a href="#pricing" className="navbar__btn-primary">Start free</a>
        </div>

        <button
          className="navbar__mobile-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(v => !v)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`navbar__mobile-menu${menuOpen ? ' navbar__mobile-menu--open' : ''}`} aria-hidden={!menuOpen}>
        <ul role="list">
          <li><a href="#features" onClick={() => setMenuOpen(false)}>Features</a></li>
          <li><a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a></li>
          <li><a href="#testimonials" onClick={() => setMenuOpen(false)}>Reviews</a></li>
          <li><a href="#" onClick={() => setMenuOpen(false)}>Docs</a></li>
        </ul>
        <div className="navbar__mobile-actions">
          <a href="#" className="navbar__btn-ghost">Log in</a>
          <a href="#pricing" className="navbar__btn-primary" onClick={() => setMenuOpen(false)}>Start free</a>
        </div>
      </div>
    </header>
  )
}
