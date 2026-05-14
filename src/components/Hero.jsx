import { useEffect, useRef, useState } from 'react'
import heroIllustration from '../assets/hero-illustration.png'
import './Hero.css'

const roles = [
  'Full Stack Developer',
  'Shopify App Developer',
  'React Engineer',
  'UI/UX Creator',
  'SaaS Builder',
]

const techBadges = [
  { label: 'React',    color: '#61dafb', icon: '⚛️' },
  { label: 'Node.js',  color: '#68a063', icon: '🟢' },
  { label: 'Shopify',  color: '#96bf48', icon: '🛍️' },
  { label: 'MongoDB',  color: '#47a248', icon: '🍃' },
]

export default function Hero() {
  const roleRef      = useRef(null)
  const canvasRef    = useRef(null)
  const cardRef      = useRef(null)
  const spotlightRef = useRef(null)
  const heroRef      = useRef(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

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

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId, particles = []

    const resize = () => {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const count = Math.floor((canvas.width * canvas.height) / 14000)
    for (let i = 0; i < Math.min(count, 70); i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(139,92,246,${p.alpha})`
        ctx.fill()
        particles.slice(i + 1).forEach(p2 => {
          const d = Math.hypot(p.x - p2.x, p.y - p2.y)
          if (d < 100) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(139,92,246,${0.08 * (1 - d / 100)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      })
      animId = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])

  // Mouse spotlight + 3D tilt on card
  useEffect(() => {
    const hero = heroRef.current
    const card = cardRef.current
    const spot = spotlightRef.current
    if (!hero) return
    const handleMove = (e) => {
      const rect = hero.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      setMousePos({ x: e.clientX, y: e.clientY })
      if (spot) {
        spot.style.left = x + 'px'
        spot.style.top  = y + 'px'
      }
      if (card) {
        const cr = card.getBoundingClientRect()
        const cx = e.clientX - cr.left - cr.width / 2
        const cy = e.clientY - cr.top  - cr.height / 2
        const rx = (cy / cr.height) * 14
        const ry = -(cx / cr.width)  * 14
        card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-10px)`
      }
    }
    const handleLeave = () => {
      if (card) card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)'
    }
    hero.addEventListener('mousemove', handleMove)
    hero.addEventListener('mouseleave', handleLeave)
    return () => { hero.removeEventListener('mousemove', handleMove); hero.removeEventListener('mouseleave', handleLeave) }
  }, [])

  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="hero" ref={heroRef}>
      {/* Particle canvas */}
      <canvas className="hero__canvas" ref={canvasRef} aria-hidden="true" />

      {/* Mouse spotlight glow */}
      <div className="hero__spotlight" ref={spotlightRef} aria-hidden="true" />

      {/* Background orbs */}
      <div className="hero__orb hero__orb--1" aria-hidden="true" />
      <div className="hero__orb hero__orb--2" aria-hidden="true" />
      <div className="hero__orb hero__orb--3" aria-hidden="true" />

      <div className="container hero__container">
        {/* Left content */}
        <div className="hero__content">
          <div className="badge hero__badge fade-in">
            <span className="hero__badge-dot" />
            Open to work — Let's connect
          </div>

          <h1 className="hero__heading fade-in fade-in-delay-1">
            Hi, I'm{' '}
            <span className="gradient-text">Shivansh</span>
            <br />
            <span className="hero__role-wrapper">
              <span className="hero__role" ref={roleRef}>Full Stack Developer</span>
              <span className="hero__cursor" aria-hidden="true">|</span>
            </span>
          </h1>

          <p className="hero__description fade-in fade-in-delay-2">
            I craft modern web apps, Shopify solutions & AI-powered digital products.
            Passionate about clean code, stunning UIs & exceptional user experiences.
          </p>

          {/* Stats */}
          <div className="hero__stats fade-in fade-in-delay-3">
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
          </div>

          {/* Actions */}
          <div className="hero__actions fade-in fade-in-delay-4">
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
          </div>

          {/* Social icons */}
          <div className="hero__social fade-in fade-in-delay-5">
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
          </div>
        </div>

        {/* Right — Visual card */}
        <div className="hero__visual fade-in fade-in-delay-2">
          <div className="hero__visual-card" ref={cardRef}>
            <div className="hero__visual-glow" aria-hidden="true" />
            <img
              src={heroIllustration}
              alt="Developer illustration"
              className="hero__illustration"
              loading="eager"
            />
            {/* Floating tech badges */}
            {techBadges.map((b, i) => (
              <div key={b.label} className={`hero__float-badge hero__float-badge--${i + 1}`} style={{ '--badge-color': b.color }}>
                <span>{b.icon}</span>
                {b.label}
              </div>
            ))}
            {/* Corner decorations */}
            <div className="hero__card-corner hero__card-corner--tl" />
            <div className="hero__card-corner hero__card-corner--br" />
          </div>
        </div>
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