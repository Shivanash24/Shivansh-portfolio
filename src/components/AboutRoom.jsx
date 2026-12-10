import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Atom,
  Braces,
  Briefcase,
  Check,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GraduationCap,
  Layers,
  LayoutTemplate,
  Paintbrush,
  Palette,
  PenTool,
  Server,
  Shapes,
  ShoppingBag,
  Sparkles,
  Terminal,
  Wand2,
  Wind,
  Zap,
  ArrowUpRight,
} from 'lucide-react'
import {
  ABOUT_FACTS,
  EXPERIENCE_TIMELINE,
  SITE_META,
  SKILL_CATEGORIES,
} from '../data/portfolioData'
import useReducedMotionPref from '../hooks/useReducedMotionPref'
import AboutSculpture3D from './AboutSculpture3D'
import SplitTextReveal from './SplitTextReveal'
import MagneticButton from './MagneticButton'
import './AboutRoom.css'

gsap.registerPlugin(ScrollTrigger)

const SKILL_ICONS = {
  HTML: Code2,
  CSS: Paintbrush,
  JavaScript: Braces,
  React: Atom,
  'Next.js': Layers,
  Remix: Zap,
  'Tailwind CSS': Wind,
  Polaris: LayoutTemplate,
  'Node.js': Server,
  Express: Cpu,
  MongoDB: Database,
  Mongoose: Database,
  Prisma: FileCode2,
  Liquid: ShoppingBag,
  'Shopify CLI': Terminal,
  'Shopify Theme Development': LayoutTemplate,
  'Shopify App Development': ShoppingBag,
  'Dawn Theme': Sparkles,
  'Theme 2.0': Layers,
  Figma: Shapes,
  Canva: Wand2,
  Illustrator: PenTool,
  Photoshop: Palette,
}

const EXP_ICONS = {
  'exp-studio': Briefcase,
  'exp-shopify': ShoppingBag,
  'exp-himmat': Sparkles,
  'exp-bca': GraduationCap,
}

export default function AboutRoom({ onOpenDoor }) {
  const reduced = useReducedMotionPref()
  const [activeSkillCat, setActiveSkillCat] = useState('all')
  const heroRef = useRef(null)
  const timelineRef = useRef(null)
  const spineRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const sculptureY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 40])

  useEffect(() => {
    if (reduced || !timelineRef.current || !spineRef.current) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(
        spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.4,
          },
        }
      )
    }, timelineRef)

    return () => ctx.revert()
  }, [reduced])

  const visibleCategories =
    activeSkillCat === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeSkillCat)

  return (
    <div className="about-room">
      {/* Editorial Intro + 3D Architectural Sculpture (No Personal Photo) */}
      <section className="room-section about-hero" ref={heroRef}>
        <div className="container">
          <div className="lux-eyebrow">
            <span className="lux-eyebrow__line" />
            <span>DOOR 01 — ABOUT ME</span>
          </div>

          <div className="about-hero__grid">
            <div className="about-hero__copy">
              <SplitTextReveal
                as="h1"
                text="THE PERSON BEHIND THE PIXELS."
                accentWords={['BEHIND', 'THE', 'PIXELS']}
                className="lux-display about-hero__title"
                immediate
              />

              <motion.p
                className="about-hero__lead"
                initial={reduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                I&apos;m <strong>{SITE_META.owner}</strong> — a BCA Graduate (2024), Full Stack Web
                Developer, Shopify Developer, React Engineer, and UI/UX &amp; Graphic Designer
                crafting architectural, conversion-focused digital experiences.
              </motion.p>

              <motion.p
                className="about-hero__body"
                initial={reduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                My work lives at the intersection of editorial design sensibility and scalable web
                engineering — from custom Shopify Theme 2.0 storefronts and embedded Remix apps to
                motion-driven React and Next.js platforms.
              </motion.p>

              <div className="about-hero__facts">
                {ABOUT_FACTS.map((fact) => (
                  <div key={fact.label} className="about-fact velvet-card">
                    <span>{fact.label}</span>
                    <strong>{fact.value}</strong>
                  </div>
                ))}
              </div>

              <div className="about-hero__actions">
                <MagneticButton
                  as="button"
                  type="button"
                  className="btn-champagne"
                  onClick={() => onOpenDoor('work')}
                >
                  <span>Explore Door 02 — Work</span>
                  <ArrowUpRight size={15} />
                </MagneticButton>
                <button
                  type="button"
                  className="btn-velvet"
                  onClick={() => onOpenDoor('contact')}
                >
                  Start a Conversation
                </button>
              </div>
            </div>

            {/* Abstract 3D Architectural Visual (Flexible slot for future photo if desired) */}
            <motion.div className="about-hero__visual" style={{ y: sculptureY }}>
              <div className="about-alcove velvet-card">
                <div className="about-alcove__corner about-alcove__corner--tl" aria-hidden="true" />
                <div className="about-alcove__corner about-alcove__corner--br" aria-hidden="true" />
                <div className="about-alcove__arch" aria-hidden="true" />

                {/* Optional future portrait slot: replace or layer inside .about-alcove without changing grid */}
                <AboutSculpture3D reduced={reduced} />

                <div className="about-alcove__caption">
                  <span>SHIVANSH PAREEK</span>
                  <small>Design · Code · Shopify Architecture</small>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Skills & Technology Matrix */}
      <section className="room-section room-divider about-skills">
        <div className="container">
          <div className="about-skills__head">
            <div>
              <div className="lux-eyebrow">
                <span className="lux-eyebrow__line" />
                <span>Technical &amp; Creative Arsenal</span>
              </div>
              <SplitTextReveal
                as="h2"
                text="Disciplines & Technologies."
                accentWords={['Technologies']}
                className="lux-heading"
              />
            </div>

            <div className="about-skills__tabs" role="tablist" aria-label="Skill disciplines">
              <button
                type="button"
                role="tab"
                aria-selected={activeSkillCat === 'all'}
                onClick={() => setActiveSkillCat('all')}
                className={`about-skills__tab${activeSkillCat === 'all' ? ' is-active' : ''}`}
              >
                All
              </button>
              {SKILL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSkillCat === cat.id}
                  onClick={() => setActiveSkillCat(cat.id)}
                  className={`about-skills__tab${activeSkillCat === cat.id ? ' is-active' : ''}`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="about-skills__groups">
            <AnimatePresence mode="popLayout">
              {visibleCategories.map((cat) => (
                <motion.div
                  key={cat.id}
                  layout={!reduced}
                  initial={reduced ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.38 }}
                  className="about-skills__group"
                >
                  <div className="about-skills__group-bar">
                    <h3>{cat.label}</h3>
                    <p>{cat.summary}</p>
                  </div>

                  <div className="about-skills__grid">
                    {cat.items.map((item) => {
                      const Icon = SKILL_ICONS[item.name] || Code2
                      return (
                        <article key={item.name} className="lux-skill-card velvet-card">
                          <div className="lux-skill-card__top">
                            <span className="lux-skill-card__icon" aria-hidden="true">
                              <Icon size={18} strokeWidth={1.65} />
                            </span>
                            <span className="lux-skill-card__tag">{item.tag}</span>
                          </div>
                          <h4>{item.name}</h4>
                          <p>{item.detail}</p>
                        </article>
                      )
                    })}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="room-section room-divider about-exp">
        <div className="container">
          <div className="about-exp__head">
            <div className="lux-eyebrow">
              <span className="lux-eyebrow__line" />
              <span>Journey &amp; Experience</span>
            </div>
            <SplitTextReveal
              as="h2"
              text="Experience & Foundations."
              accentWords={['Foundations']}
              className="lux-heading"
            />
          </div>

          <div className="about-timeline" ref={timelineRef}>
            <div className="about-timeline__track" aria-hidden="true">
              <div className="about-timeline__fill" ref={spineRef} />
            </div>

            <div className="about-timeline__list">
              {EXPERIENCE_TIMELINE.map((exp, i) => {
                const Icon = EXP_ICONS[exp.id] || Briefcase
                return (
                  <motion.article
                    key={exp.id}
                    className="about-timeline__item"
                    initial={reduced ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.55, delay: i * 0.08 }}
                  >
                    <div className="about-timeline__node" aria-hidden="true">
                      <Icon size={16} strokeWidth={1.75} />
                    </div>

                    <div className="about-timeline__card velvet-card">
                      <div className="about-timeline__top">
                        <div>
                          <span className="about-timeline__type">{exp.type}</span>
                          <h3>{exp.role}</h3>
                          <p className="about-timeline__company">{exp.company}</p>
                        </div>
                        <span className="about-timeline__period">{exp.period}</span>
                      </div>

                      <p className="about-timeline__desc">{exp.description}</p>

                      <ul className="about-timeline__highlights">
                        {exp.highlights.map((h) => (
                          <li key={h}>
                            <Check size={14} aria-hidden="true" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
