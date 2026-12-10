import { useEffect, useState } from 'react'
import { ArrowUp, ArrowUpRight, Terminal } from 'lucide-react'
import { NAV_ITEMS, SITE_META } from '../data/portfolioData'
import './Footer.css'

export default function Footer({ onOpenTerminal }) {
  const [showFloatingTop, setShowFloatingTop] = useState(false)
  const [scrollFraction, setScrollFraction] = useState(0)

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      raf = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrollFraction(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0)
      setShowFloatingTop(y > window.innerHeight * 0.75)
    }
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(onScroll)
    }
    window.addEventListener('scroll', queue, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', queue)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const scrollTo = (selector) => {
    if (selector === '#top') {
      if (window.__lenis) window.__lenis.scrollTo(0)
      else window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const el = document.querySelector(selector)
    if (!el) return
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -20 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  const radius = 23
  const circumference = 2 * Math.PI * radius

  return (
    <>
      <footer className="studio-footer">
        <div className="container studio-footer__inner">
          <div className="studio-footer__top">
            <div className="studio-footer__brand">
              <div className="studio-footer__eyebrow">
                <span className="studio-footer__dot" />
                <span>{SITE_META.availability}</span>
              </div>
              <h2 className="studio-footer__headline">
                Shivansh Web <span>Studios.</span>
              </h2>
              <p className="studio-footer__tagline">
                Crafting expressive websites, full-stack applications, and high-converting Shopify
                experiences for ambitious brands worldwide.
              </p>
            </div>

            <div className="studio-footer__columns">
              <div>
                <h3>Navigation</h3>
                <ul>
                  {NAV_ITEMS.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault()
                          scrollTo(item.href)
                        }}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3>Connect</h3>
                <ul>
                  <li>
                    <a href={SITE_META.github} target="_blank" rel="noopener noreferrer">
                      GitHub <ArrowUpRight size={13} />
                    </a>
                  </li>
                  <li>
                    <a href={SITE_META.linkedin} target="_blank" rel="noopener noreferrer">
                      LinkedIn <ArrowUpRight size={13} />
                    </a>
                  </li>
                  <li>
                    <a
                      href={`https://wa.me/${SITE_META.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp <ArrowUpRight size={13} />
                    </a>
                  </li>
                  {onOpenTerminal && (
                    <li>
                      <button type="button" onClick={onOpenTerminal} className="studio-footer__cli">
                        <Terminal size={13} /> Studio CLI
                      </button>
                    </li>
                  )}
                </ul>
              </div>

              <div>
                <h3>Contact Info</h3>
                <ul>
                  <li>
                    <a href={`mailto:${SITE_META.email}`}>{SITE_META.email}</a>
                  </li>
                  <li>
                    <a
                      href={`https://wa.me/${SITE_META.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {SITE_META.whatsappDisplay}
                    </a>
                  </li>
                  <li className="studio-footer__muted">{SITE_META.location}</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="studio-footer__bottom">
            <p>© {new Date().getFullYear()} {SITE_META.brand} — {SITE_META.owner}. All rights reserved.</p>
            <button
              type="button"
              className="studio-footer__top-btn"
              onClick={() => scrollTo('#top')}
            >
              <span>Back to top</span>
              <ArrowUp size={15} />
            </button>
          </div>
        </div>

        {/* Giant Architectural Watermark */}
        <div className="studio-footer__watermark" aria-hidden="true">
          SHIVANSH WEB STUDIOS
        </div>
      </footer>

      {/* Floating Circular Progress Back-to-Top */}
      <button
        type="button"
        className={`floating-totop${showFloatingTop ? ' is-visible' : ''}`}
        onClick={() => scrollTo('#top')}
        aria-label="Back to top"
        title="Back to top"
      >
        <svg className="floating-totop__ring" viewBox="0 0 52 52" aria-hidden="true">
          <circle cx="26" cy="26" r={radius} className="floating-totop__track" />
          <circle
            cx="26"
            cy="26"
            r={radius}
            className="floating-totop__fill"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - scrollFraction)}
          />
        </svg>
        <ArrowUp size={16} className="floating-totop__arrow" />
      </button>
    </>
  )
}
