import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react'
import { HERO_DISCIPLINES, SITE_META } from '../data/portfolioData'
import useReducedMotionPref from '../hooks/useReducedMotionPref'
import Hero3DCanvas from './Hero3DCanvas'
import MagneticButton from './MagneticButton'
import SplitTextReveal from './SplitTextReveal'
import './Hero.css'

export default function Hero() {
  const reduced = useReducedMotionPref()
  const [isMobile, setIsMobile] = useState(false)
  const [activeDiscipline, setActiveDiscipline] = useState(0)
  const spotRef = useRef(null)
  const heroRef = useRef(null)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    if (reduced) return undefined
    const timer = setInterval(() => {
      setActiveDiscipline((prev) => (prev + 1) % HERO_DISCIPLINES.length)
    }, 2600)
    return () => clearInterval(timer)
  }, [reduced])

  useEffect(() => {
    if (reduced) return undefined
    const heroEl = heroRef.current
    const spotEl = spotRef.current
    if (!heroEl || !spotEl) return undefined

    const onMove = (e) => {
      const rect = heroEl.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      spotEl.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
    }

    heroEl.addEventListener('mousemove', onMove, { passive: true })
    return () => heroEl.removeEventListener('mousemove', onMove)
  }, [reduced])

  const scrollTo = (selector) => {
    const el = document.querySelector(selector)
    if (!el) return
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -20 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="hero" id="hero" ref={heroRef}>
      {/* Interactive Mouse Spotlight */}
      <div className="hero__spotlight" ref={spotRef} aria-hidden="true" />

      {/* Dynamic Ambient Backlighting */}
      <div className="hero__glow hero__glow--lime" aria-hidden="true" />
      <div className="hero__glow hero__glow--slate" aria-hidden="true" />

      <div className="container hero__grid">
        {/* Left Editorial Content */}
        <div className="hero__content">
          <motion.div
            className="hero__top-meta"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="hero__avail-pill">
              <span className="hero__avail-dot" aria-hidden="true" />
              {SITE_META.availability}
            </span>
            <span className="hero__location">{SITE_META.location}</span>
          </motion.div>

          {/* Main Display Headline */}
          <SplitTextReveal
            as="h1"
            text="Building Digital Experiences That Make Brands Stand Out."
            accentWords={['Stand', 'Out']}
            className="hero__headline"
            delay={0.08}
            immediate
          />

          {/* Supporting Narrative */}
          <motion.p
            className="hero__subcopy"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            I&apos;m Shivansh Pareek — a Creative Full Stack Developer crafting modern websites,
            scalable applications and exceptional digital experiences.
          </motion.p>

          {/* Disciplines Strip */}
          <motion.div
            className="hero__disciplines"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Core disciplines"
          >
            {HERO_DISCIPLINES.map((role, idx) => (
              <button
                key={role}
                type="button"
                onClick={() => setActiveDiscipline(idx)}
                className={`hero__discipline-chip${activeDiscipline === idx ? ' is-active' : ''}`}
              >
                <Sparkles size={12} aria-hidden="true" />
                <span>{role}</span>
              </button>
            ))}
          </motion.div>

          {/* Magnetic CTAs */}
          <motion.div
            className="hero__actions"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <MagneticButton
              as="button"
              type="button"
              className="btn-lime"
              onClick={() => scrollTo('#projects')}
            >
              <span>Explore My Work</span>
              <ArrowUpRight size={17} />
            </MagneticButton>

            <MagneticButton
              as="button"
              type="button"
              className="btn-outline"
              onClick={() => scrollTo('#contact')}
            >
              <span>Let&apos;s Work Together</span>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right 3D Kinetic Focal Stage */}
        <motion.div
          className="hero__stage"
          initial={reduced ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          data-cursor-label="DRAG / TILT"
        >
          <div className="hero__stage-ring" aria-hidden="true" />
          <Hero3DCanvas reduced={reduced} isMobile={isMobile} />

          <div className="hero__stage-caption">
            <span className="hero__stage-code">SWS // 3D ENGINE</span>
            <span className="hero__stage-hint">Move cursor &amp; scroll to interact</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Cue */}
      <a
        href="#about"
        className="hero__scroll-cue"
        onClick={(e) => {
          e.preventDefault()
          scrollTo('#about')
        }}
        aria-label="Scroll to About section"
      >
        <span className="hero__scroll-label">Scroll to explore</span>
        <span className="hero__scroll-circle">
          <ArrowDown size={14} />
        </span>
      </a>
    </section>
  )
}
