import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { GraduationCap, Code2, ShoppingBag, Palette, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import profilePhoto from '../assets/profile-styled.jpg'
import useReducedMotionPref from '../hooks/useReducedMotionPref'
import SplitTextReveal from './SplitTextReveal'
import MagneticButton from './MagneticButton'
import { SITE_META } from '../data/portfolioData'
import './About.css'

const profileHighlights = [
  {
    icon: GraduationCap,
    label: 'Education',
    value: 'BCA Graduate, 2024',
  },
  {
    icon: Code2,
    label: 'Core Engineering',
    value: 'Full Stack & Frontend Developer',
  },
  {
    icon: ShoppingBag,
    label: 'E-Commerce',
    value: 'Shopify Theme & App Developer',
  },
  {
    icon: Palette,
    label: 'Creative Craft',
    value: 'UI/UX & Graphic Design',
  },
]

const focusPillars = [
  'Interactive & motion-driven React & Next.js interfaces',
  'Scalable Node.js, Express, MongoDB & Prisma backends',
  'Custom Shopify Theme 2.0 storefronts & embedded Remix apps',
  'Figma design systems paired with pixel-accurate CSS engineering',
]

export default function About() {
  const reduced = useReducedMotionPref()
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [28, -28])
  const badgeY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-18, 18])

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
    <section className="section section-border-top about" id="about" ref={sectionRef}>
      <div className="container">
        <div className="eyebrow">
          <span className="eyebrow__num">01</span>
          <span className="eyebrow__line" />
          <span>About Me</span>
        </div>

        <div className="about__grid">
          {/* Editorial Left Column */}
          <div className="about__content">
            <SplitTextReveal
              as="h2"
              text="Not Just Writing Code. Building Experiences."
              accentWords={['Building', 'Experiences']}
              className="display-title about__title"
            />

            <motion.p
              className="about__lead"
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.65, delay: 0.1 }}
            >
              I&apos;m <strong>{SITE_META.owner}</strong> — a BCA Graduate (2024), Full Stack Web
              Developer, Frontend Engineer, and Shopify Developer with hands-on experience in UI/UX
              and graphic design.
            </motion.p>

            <motion.p
              className="about__body"
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.65, delay: 0.18 }}
            >
              I build digital products where visual clarity meets engineering reliability — combining
              expressive frontend interfaces, scalable full-stack architectures, and conversion-focused
              Shopify storefronts and embedded apps.
            </motion.p>

            {/* Verified Profile Cards */}
            <div className="about__facts">
              {profileHighlights.map((item, idx) => (
                <motion.div
                  key={item.label}
                  className="about__fact studio-card"
                  initial={reduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.5, delay: 0.08 * idx }}
                >
                  <div className="about__fact-icon">
                    <item.icon size={18} strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="about__fact-label">{item.label}</p>
                    <p className="about__fact-val">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Focus Pillars */}
            <ul className="about__pillars">
              {focusPillars.map((pillar, i) => (
                <motion.li
                  key={pillar}
                  className="about__pillar"
                  initial={reduced ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.45, delay: 0.06 * i }}
                >
                  <CheckCircle2 size={16} className="about__pillar-icon" aria-hidden="true" />
                  <span>{pillar}</span>
                </motion.li>
              ))}
            </ul>

            <div className="about__cta-row">
              <MagneticButton
                as="button"
                type="button"
                className="btn-lime"
                onClick={() => scrollTo('#contact')}
              >
                <span>Start a Conversation</span>
                <ArrowUpRight size={17} />
              </MagneticButton>
              <a
                href="#experience"
                className="btn-outline"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('#experience')
                }}
              >
                View Timeline
              </a>
            </div>
          </div>

          {/* Right Editorial Portrait Column */}
          <div className="about__visual-col">
            <motion.div className="about__portrait-frame" style={{ y: imageY }}>
              <div className="about__corner about__corner--tl" aria-hidden="true" />
              <div className="about__corner about__corner--br" aria-hidden="true" />

              <img
                src={profilePhoto}
                alt="Shivansh Pareek — Full Stack & Shopify Developer"
                className="about__portrait-img"
                loading="lazy"
                decoding="async"
              />

              <div className="about__portrait-overlay" aria-hidden="true" />

              <div className="about__portrait-caption">
                <span className="about__portrait-name">SHIVANSH PAREEK</span>
                <span className="about__portrait-role">Founder · Shivansh Web Studios</span>
              </div>
            </motion.div>

            {/* Floating Discipline Tag Card */}
            <motion.div className="about__float-card" style={{ y: badgeY }}>
              <span className="about__float-eyebrow">FOCUS AREAS</span>
              <div className="about__float-tags">
                <span>Interactive UI</span>
                <span>Full Stack Apps</span>
                <span>Shopify 2.0</span>
                <span>UI/UX Systems</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
