import { useState, useEffect, useRef } from 'react'
import logo from '../assets/logo.png'
import './Navbar.css'

const navLinks = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Services',   href: '#services' },
  { label: 'Contact',    href: '#contact' },
]

export default function Navbar() {
  const [scrolled,       setScrolled]       = useState(false)
  const [activeSection,  setActiveSection]  = useState('')
  const [menuOpen,       setMenuOpen]       = useState(false)
  const indicatorRef = useRef(null)
  const linksRef     = useRef([])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      const sections = navLinks.map(l => l.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Move active indicator
  useEffect(() => {
    const activeIdx = navLinks.findIndex(l => l.href.slice(1) === activeSection)
    if (activeIdx !== -1 && linksRef.current[activeIdx] && indicatorRef.current) {
      const link = linksRef.current[activeIdx]
      indicatorRef.current.style.left  = link.offsetLeft + 'px'
      indicatorRef.current.style.width = link.offsetWidth + 'px'
    }
  }, [activeSection])

  const handleNavClick = () => {
    setMenuOpen(false)
  }

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__container">
        {/* Logo */}
        <a className="navbar__logo" href="#hero" onClick={handleNavClick}>
          <img src={logo} alt="SP Logo" className="navbar__logo-img" />
          <span className="navbar__logo-text">Shivansh<span className="navbar__logo-dot">.</span></span>
        </a>

        {/* Desktop nav */}
        <nav className="navbar__links" aria-label="Main navigation">
          <div className="navbar__indicator" ref={indicatorRef} />
          {navLinks.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              ref={el => linksRef.current[i] = el}
              className={`navbar__link${activeSection === link.href.slice(1) ? ' navbar__link--active' : ''}`}
              onClick={handleNavClick}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#contact"
          className="btn-primary navbar__cta"
          onClick={handleNavClick}
        >
          <span className="navbar__cta-ping" />
          Hire Me
        </a>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`navbar__mobile${menuOpen ? ' navbar__mobile--open' : ''}`}>
        {navLinks.map((link, i) => (
          <a
            key={link.label}
            href={link.href}
            style={{ transitionDelay: `${i * 0.06}s` }}
            className={`navbar__mobile-link${activeSection === link.href.slice(1) ? ' active' : ''}`}
            onClick={handleNavClick}
          >
            <span className="navbar__mobile-num">0{i + 1}.</span>
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          className="btn-primary"
          style={{ transitionDelay: '0.36s' }}
          onClick={handleNavClick}
        >
          Hire Me
        </a>
      </div>
    </header>
  )
}
