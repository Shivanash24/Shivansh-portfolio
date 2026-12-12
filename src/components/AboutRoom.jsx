import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Atom,
  ArrowUpRight,
  BookOpen,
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
} from 'lucide-react'
import {
  ABOUT_FACTS,
  EXPERIENCE_TIMELINE,
  SITE_META,
  SKILL_CATEGORIES,
} from '../data/portfolioData'
import useReducedMotionPref from '../hooks/useReducedMotionPref'
import LibraryScene3D from './LibraryScene3D'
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
  const timelineRef = useRef(null)
  const spineRef = useRef(null)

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
            start: 'top 74%',
            end: 'bottom 68%',
            scrub: 0.35,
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
      {/* Spatial 3D Luxury Creative Library Backdrop */}
      <LibraryScene3D reduced={reduced} />

      <div className="about-room__content">
        {/* Library Entrance Bay */}
        <section className="room-section about-hero">
          <div className="container">
            <div className="lux-eyebrow">
              <span className="lux-eyebrow__line" />
              <span>ROOM 01 // LUXURY CREATIVE LIBRARY</span>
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
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.14 }}
                >
                  I&apos;m <strong>{SITE_META.owner}</strong> — a Full Stack Developer and Creative
                  Developer passionate about building modern digital experiences.
                </motion.p>

                <motion.p
                  className="about-hero__body"
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.22 }}
                >
                  As a BCA Graduate (2024) with roots across full-stack architecture, Shopify Theme
                  2.0 &amp; embedded apps, React engineering, and UI/UX &amp; graphic design, I
                  approach every website like an architectural space.
                </motion.p>

                <div className="about-hero__actions">
                  <MagneticButton
                    as="button"
                    type="button"
                    className="btn-champagne"
                    onClick={() => onOpenDoor('work')}
                  >
                    <span>Enter Door 02 — Art Gallery</span>
                    <ArrowUpRight size={15} />
                  </MagneticButton>
                  <button
                    type="button"
                    className="btn-velvet"
                    onClick={() => onOpenDoor('contact')}
                  >
                    Enter Private Lounge
                  </button>
                </div>
              </div>

              {/* Floating Profile Dossier Panel (Optional photo slot preserved in code) */}
              <motion.aside
                className="library-dossier velvet-card"
                aria-label="Developer dossier"
                initial={reduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.25 }}
              >
                <div className="library-dossier__head">
                  <BookOpen size={16} />
                  <span>CURATED ARCHIVE // DOSSIER</span>
                </div>

                {/* Optional future portrait slot: drop an <img> here without altering grid */}
                <div className="library-dossier__facts">
                  {ABOUT_FACTS.map((fact) => (
                    <div key={fact.label} className="library-dossier__fact">
                      <span>{fact.label}</span>
                      <strong>{fact.value}</strong>
                    </div>
                  ))}
                </div>

                <div className="library-dossier__note">
                  <span>DISCIPLINES</span>
                  <p>
                    Full Stack Engineering · Shopify Apps &amp; Themes · React Interfaces · UI/UX
                    &amp; Graphic Craft
                  </p>
                </div>
              </motion.aside>
            </div>
          </div>
        </section>

        {/* Interactive Library Volumes — Skills & Technology */}
        <section className="room-section room-divider about-skills">
          <div className="container">
            <div className="about-skills__head">
              <div>
                <div className="lux-eyebrow">
                  <span className="lux-eyebrow__line" />
                  <span>Technology Volumes</span>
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
                  All Volumes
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
                    initial={reduced ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.35 }}
                    className="about-skills__group"
                  >
                    <div className="about-skills__group-bar">
                      <div className="about-skills__vol-title">
                        <span>{cat.volume}</span>
                        <h3>{cat.label}</h3>
                      </div>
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

        {/* Animated Experience Chronicle */}
        <section className="room-section room-divider about-exp">
          <div className="container">
            <div className="about-exp__head">
              <div className="lux-eyebrow">
                <span className="lux-eyebrow__line" />
                <span>Chronicle &amp; Experience</span>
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
                      initial={reduced ? false : { opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.5, delay: i * 0.06 }}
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
    </div>
  )
}
