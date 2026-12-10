import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight, Terminal } from 'lucide-react'
import { NAV_ITEMS, SITE_META } from '../data/portfolioData'
import './Navbar.css'

export default function Navbar({ onOpenTerminal }) {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('hero')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
      const scrollPos = window.scrollY + 180
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id)
        if (el && scrollPos >= el.offsetTop) {
          setActiveId(NAV_ITEMS[i].id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? 'hidden' : ''
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const scrollToSection = (href) => {
    setMenuOpen(false)
    const target = document.querySelector(href)
    if (!target) return
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: -20 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header className={`studio-nav${scrolled ? ' studio-nav--scrolled' : ''}`}>
        <div className="studio-nav__inner">
          {/* Brand */}
          <a
            href="#hero"
            className="studio-nav__brand"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('#hero')
            }}
            aria-label="Shivansh Web Studios Home"
          >
            <span className="studio-nav__mark" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="1.5" y="1.5" width="21" height="21" rx="6" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="M7.5 14.8C7.5 16.0 8.5 16.8 10 16.8H13.5C15.2 16.8 16.5 15.7 16.5 14.2C16.5 12.7 15.3 12 13.4 11.8L10.6 11.4C8.9 11.2 7.8 10.5 7.8 9.2C7.8 7.9 9 7 10.6 7H14C15.4 7 16.3 7.7 16.3 8.8"
                  stroke="#C6FF4D"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="studio-nav__brand-text">
              <strong>Shivansh</strong>
              <span>Web Studios</span>
            </span>
          </a>

          {/* Desktop Center Links */}
          <nav className="studio-nav__links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.href)
                  }}
                  className={`studio-nav__link${isActive ? ' is-active' : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="studio-nav__pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="studio-nav__link-label">{item.label}</span>
                </a>
              )
            })}
          </nav>

          {/* Right Status & Actions */}
          <div className="studio-nav__right">
            <div className="studio-nav__avail" title={SITE_META.availability}>
              <span className="studio-nav__avail-dot" aria-hidden="true" />
              <span>Available</span>
            </div>

            {onOpenTerminal && (
              <button
                type="button"
                className="studio-nav__term-btn"
                onClick={onOpenTerminal}
                aria-label="Open interactive terminal"
                title="Open Studio CLI"
              >
                <Terminal size={15} />
              </button>
            )}

            <a
              href="#contact"
              className="studio-nav__cta"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('#contact')
              }}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={15} />
            </a>

            <button
              type="button"
              className="studio-nav__burger"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="studio-mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="studio-mobile-menu__top">
              <span className="studio-mobile-menu__label">MENU // NAVIGATION</span>
              <button
                type="button"
                className="studio-mobile-menu__close"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="studio-mobile-menu__list">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  className={`studio-mobile-menu__item${activeId === item.id ? ' is-active' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * idx + 0.05, duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.href)
                  }}
                >
                  <span className="studio-mobile-menu__num">0{idx + 1}</span>
                  <span>{item.label}</span>
                  <ArrowUpRight size={20} className="studio-mobile-menu__arrow" />
                </motion.a>
              ))}
            </nav>

            <div className="studio-mobile-menu__footer">
              <div className="studio-mobile-menu__status">
                <span className="studio-nav__avail-dot" />
                <span>{SITE_META.availability}</span>
              </div>
              <a href={`mailto:${SITE_META.email}`} className="studio-mobile-menu__email">
                {SITE_META.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
