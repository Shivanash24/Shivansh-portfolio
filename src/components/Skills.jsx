import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Atom,
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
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
import { SKILL_CATEGORIES } from '../data/portfolioData'
import useReducedMotionPref from '../hooks/useReducedMotionPref'
import SplitTextReveal from './SplitTextReveal'
import './Skills.css'

const ICON_MAP = {
  'React.js': Atom,
  'Next.js': Layers,
  'Remix': Zap,
  'JavaScript': Braces,
  'Tailwind CSS': Wind,
  'Polaris': LayoutTemplate,
  'HTML': Code2,
  'CSS': Paintbrush,
  'Node.js': Server,
  'Express.js': Cpu,
  'MongoDB': Database,
  'Mongoose': Database,
  'Prisma': FileCode2,
  'Shopify Liquid': ShoppingBag,
  'Shopify CLI': Terminal,
  'Shopify Theme Development': LayoutTemplate,
  'Shopify App Development': ShoppingBag,
  'Dawn Theme': Sparkles,
  'Theme 2.0': Layers,
  'Figma': Shapes,
  'Adobe Illustrator': PenTool,
  'Photoshop': Palette,
  'Canva': Wand2,
  'Vite': Zap,
  'Three.js / R3F': Sparkles,
  'GSAP & Framer Motion': Wind,
  'Git & GitHub': GitBranch,
}

export default function Skills() {
  const reduced = useReducedMotionPref()
  const [activeCategory, setActiveCategory] = useState('all')
  const [hoveredSkill, setHoveredSkill] = useState(null)

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeCategory)

  return (
    <section className="section section-border-top skills" id="skills">
      <div className="container">
        <div className="skills__header">
          <div>
            <div className="eyebrow">
              <span className="eyebrow__num">02</span>
              <span className="eyebrow__line" />
              <span>Skills &amp; Technology</span>
            </div>
            <SplitTextReveal
              as="h2"
              text="Tools Built For Production."
              accentWords={['Production']}
              className="display-title"
            />
          </div>
          <p className="section-lead">
            A modern full-stack, Shopify, and design toolkit focused on shipping fast, resilient,
            and visually distinctive products.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="skills__tabs" role="tablist" aria-label="Skill categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`skills__tab${activeCategory === 'all' ? ' is-active' : ''}`}
          >
            All Disciplines
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`skills__tab${activeCategory === cat.id ? ' is-active' : ''}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Categorized Grid */}
        <div className="skills__groups">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => (
              <motion.div
                key={category.id}
                layout={!reduced}
                initial={reduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="skills__group"
              >
                <div className="skills__group-head">
                  <div>
                    <h3 className="skills__group-title">{category.label}</h3>
                    <p className="skills__group-summary">{category.summary}</p>
                  </div>
                  <span className="skills__group-count">
                    {String(category.items.length).padStart(2, '0')} ITEMS
                  </span>
                </div>

                <div className="skills__cards">
                  {category.items.map((item, idx) => {
                    const Icon = ICON_MAP[item.name] || Code2
                    const isFocused = hoveredSkill === `${category.id}-${item.name}`
                    return (
                      <motion.div
                        key={item.name}
                        className={`skill-tile studio-card${isFocused ? ' is-focused' : ''}`}
                        onMouseEnter={() => setHoveredSkill(`${category.id}-${item.name}`)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        onFocus={() => setHoveredSkill(`${category.id}-${item.name}`)}
                        onBlur={() => setHoveredSkill(null)}
                        tabIndex={0}
                        initial={reduced ? false : { opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-20px' }}
                        transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.28) }}
                      >
                        <div className="skill-tile__top">
                          <span className="skill-tile__icon" aria-hidden="true">
                            <Icon size={19} strokeWidth={1.75} />
                          </span>
                          <span className="skill-tile__tag">{item.tag}</span>
                        </div>

                        <h4 className="skill-tile__name">{item.name}</h4>
                        <p className="skill-tile__detail">{item.detail}</p>
                      </motion.div>
                    )
                  })}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
