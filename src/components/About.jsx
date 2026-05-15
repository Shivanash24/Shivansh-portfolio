import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Calendar, Rocket, Star, Terminal, Check } from 'lucide-react'
import './About.css'

import profileStyled from '../assets/profile-styled.png'

const stats = [
  { num: 3,  suffix: '+', label: 'Years of Experience', icon: Calendar },
  { num: 25, suffix: '+', label: 'Projects Delivered',   icon: Rocket },
  { num: 15, suffix: '+', label: 'Happy Clients',        icon: Star },
  { num: 1.2, suffix: 'k+', label: 'Contributions',     icon: Terminal },
]

function useCounter(target, duration = 2000, started) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!started) return
    let start = null
    const step = (ts) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      setCount(Math.floor(progress * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [started, target, duration])
  return count
}

function StatCard({ stat, started, delay }) {
  const count = useCounter(stat.num, 1800, started)
  return (
    <motion.div 
      className="about__stat-card glass-card"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: delay }}
    >
      <div className="about__stat-icon">
        <stat.icon size={24} strokeWidth={1.5} />
      </div>
      <div className="about__stat-number">
        {count}<span className="about__stat-suffix">{stat.suffix}</span>
      </div>
      <div className="about__stat-label">{stat.label}</div>
    </motion.div>
  )
}

export default function About() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section className="section about-section" id="about" ref={sectionRef}>
      {/* Background orb */}
      <div className="about__orb" aria-hidden="true" />

      <div className="container about__container">
        {/* Left — text */}
        <motion.div 
          className="about__text"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-label">About Me</p>
          <h2 className="section-title">
            Crafting Digital<br />
            <span className="gradient-text">Experiences</span>
          </h2>

          <p className="about__bio">
            Hi there! I'm <strong>Shivansh Pareek</strong>, a passionate Full Stack Developer
            based in India. I specialize in building exceptional digital products — from sleek
            Shopify apps to AI-powered SaaS platforms.
          </p>
          <p className="about__bio">
            With 3+ years of hands-on development experience, I've delivered high-performance
            web applications, built production Shopify integrations, and created stunning UIs
            that users love. I obsess over details, animation, and performance.
          </p>

          <div className="about__highlights">
            {[
              'Expert in Shopify App Development (Remix/Node)',
              'Crafting Ultra-Premium React Interfaces',
              'Scalable Backend Systems with MongoDB & SQL',
              'Focused on User Engagement & Performance',
            ].map((item, i) => (
              <motion.div 
                key={i} 
                className="about__highlight-item"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + (i * 0.1) }}
              >
                <div className="about__highlight-dot">
                  <Check size={12} strokeWidth={3} />
                </div>
                <span>{item}</span>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="about__actions"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <a
              href="/resume.pdf"
              download
              className="btn-primary"
              aria-label="Download Resume"
            >
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
              </svg>
              Download Resume
            </a>
            <div className="about__availability">
              <span className="about__avail-dot" />
              Available for new projects
            </div>
          </motion.div>
        </motion.div>

        {/* Right — stats bento grid */}
        <motion.div 
          className="about__stats"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="about__stats-grid">
            {stats.map((stat, i) => (
              <StatCard
                key={stat.label}
                stat={stat}
                started={isInView}
                delay={i * 0.12}
              />
            ))}
          </div>

          {/* Profile card */}
          <motion.div 
            className="about__profile-card glass-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="about__profile-avatar">
              <img src={profileStyled} alt="Shivansh Pareek" className="about__profile-img" />
              <div className="about__profile-avatar-ring" />
            </div>
            <div className="about__profile-info">
              <h3>Shivansh Pareek</h3>
              <p>Full Stack Engineer</p>
              <div className="about__profile-tags">
                <span className="badge">MERN Stack</span>
                <span className="badge">Shopify Expert</span>
                <span className="badge">SaaS Dev</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}