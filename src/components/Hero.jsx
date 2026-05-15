import { useEffect, useRef, useState } from 'react'
import { Atom, Server, ShoppingBag, Database } from 'lucide-react'
import { motion } from 'framer-motion'
import Hero3DBackground from './Hero3DBackground'
import Hero3DObject from './Hero3DObject'
import './Hero.css'

const roles = [
  'Full Stack Developer',
  'Shopify App Developer',
  'React Engineer',
  'UI/UX Creator',
  'SaaS Builder',
]

const techBadges = [
  { label: 'React',    color: '#61dafb', icon: Atom },
  { label: 'Node.js',  color: '#68a063', icon: Server },
  { label: 'Shopify',  color: '#96bf48', icon: ShoppingBag },
  { label: 'MongoDB',  color: '#47a248', icon: Database },
]

export default function Hero() {
  const roleRef      = useRef(null)
  const spotlightRef = useRef(null)
  const heroRef      = useRef(null)

  // Typewriter
  useEffect(() => {
    let currentIndex = 0, charIndex = 0, isDeleting = false, timeout
    const type = () => {
      const current = roles[currentIndex]
      if (!roleRef.current) return
      roleRef.current.textContent = isDeleting
        ? current.slice(0, --charIndex)
        : current.slice(0, ++charIndex)
      let speed = isDeleting ? 45 : 80
      if (!isDeleting && charIndex === current.length) { speed = 2000; isDeleting = true }
      else if (isDeleting && charIndex === 0) { isDeleting = false; currentIndex = (currentIndex + 1) % roles.length; speed = 300 }
      timeout = setTimeout(type, speed)
    }
    timeout = setTimeout(type, 900)
    return () => clearTimeout(timeout)
  }, [])

  // Mouse spotlight
  useEffect(() => {
    const hero = heroRef.current
    const spot = spotlightRef.current
    if (!hero) return
    const handleMove = (e) => {
      const rect = hero.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      if (spot) {
        spot.style.left = x + 'px'
        spot.style.top  = y + 'px'
      }
    }
    hero.addEventListener('mousemove', handleMove)
    return () => { hero.removeEventListener('mousemove', handleMove) }
  }, [])

  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="hero" ref={heroRef} style={{ position: 'relative' }}>
      {/* 3D Background */}
      <Hero3DBackground />

      {/* Mouse spotlight glow */}
      <div className="hero__spotlight" ref={spotlightRef} aria-hidden="true" style={{ zIndex: 1 }} />

      {/* Background orbs */}
      <div className="hero__orb hero__orb--1" aria-hidden="true" style={{ zIndex: 1 }} />
      <div className="hero__orb hero__orb--2" aria-hidden="true" style={{ zIndex: 1 }} />
      <div className="hero__orb hero__orb--3" aria-hidden="true" style={{ zIndex: 1 }} />

      <div className="container hero__container" style={{ position: 'relative', zIndex: 10 }}>
        {/* Left content */}
        <div className="hero__content">
          <motion.div 
            className="badge hero__badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="hero__badge-dot" />
            Open to work — Let's connect
          </motion.div>

          <motion.h1 
            className="hero__heading"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Hi, I'm{' '}
            <span className="gradient-text">Shivansh</span>
            <br />
            <span className="hero__role-wrapper">
              <span className="hero__role" ref={roleRef}>Full Stack Developer</span>
              <span className="hero__cursor" aria-hidden="true">|</span>
            </span>
          </motion.h1>

          <motion.p 
            className="hero__description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            I craft modern web apps, Shopify solutions & AI-powered digital products.
            Passionate about clean code, stunning UIs & exceptional user experiences.
          </motion.p>

          {/* Stats */}
          <motion.div 
            className="hero__stats"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {[
              { num: '3+',  label: 'Years Exp.' },
              { num: '20+', label: 'Projects Built' },
              { num: '10+', label: 'Happy Clients' },
            ].map((s, i) => (
              <div key={i} className="hero__stat-group">
                {i > 0 && <div className="hero__stat-divider" />}
                <div className="hero__stat">
                  <span className="hero__stat-number">{s.num}</span>
                  <span className="hero__stat-label">{s.label}</span>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Actions */}
          <motion.div 
            className="hero__actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <button className="btn-primary" onClick={() => scrollTo('#projects')}>
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
              </svg>
              View Projects
            </button>
            <button className="btn-secondary" onClick={() => scrollTo('#contact')}>
              Let's Talk
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </motion.div>

          {/* Social icons */}
          <motion.div 
            className="hero__social"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            {[
              { label: 'GitHub', href: 'https://github.com/Shivanash24', icon: <path d="M12 2C6.477 2 2 6.477 2 12c0 4.419 2.865 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>, fill: true },
              { label: 'LinkedIn', href: 'https://linkedin.com/in/shivansh-pareek', icon: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></>, fill: true },
              { label: 'Email', href: 'mailto:shivanshpareek3@gmail.com', icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>, fill: false },
            ].map(({ label, href, icon, fill }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="hero__social-link" aria-label={label}>
                <svg width="20" height="20" fill={fill ? 'currentColor' : 'none'} stroke={fill ? 'none' : 'currentColor'} strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>
                <span className="hero__social-tooltip">{label}</span>
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right — Visual card */}
        <motion.div 
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          style={{ position: 'relative', width: '100%', minHeight: '500px' }}
        >
          <div className="hero__visual-card" style={{ background: 'transparent', boxShadow: 'none', border: 'none', width: '100%', height: '100%', minHeight: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Hero3DObject />
            {/* Floating tech badges */}
            {techBadges.map((b, i) => (
              <div key={b.label} className={`hero__float-badge hero__float-badge--${i + 1}`} style={{ '--badge-color': b.color }}>
                <span><b.icon size={16} /></span>
                {b.label}
              </div>
            ))}
          </div>
        </motion.div>
      </div>


      {/* Scroll indicator */}
      <a href="#about" className="hero__scroll" aria-label="Scroll to About section">
        <div className="hero__scroll-mouse">
          <div className="hero__scroll-wheel" />
        </div>
        <span className="hero__scroll-text">SCROLL</span>
      </a>
    </section>
  )
}