import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Briefcase, Check, GraduationCap, ShoppingBag, Sparkles } from 'lucide-react'
import { EXPERIENCE_TIMELINE } from '../data/portfolioData'
import useReducedMotionPref from '../hooks/useReducedMotionPref'
import SplitTextReveal from './SplitTextReveal'
import './Experience.css'

const EXP_ICONS = {
  'exp-fullstack': Briefcase,
  'exp-shopify': ShoppingBag,
  'exp-himmat': Sparkles,
  'exp-foundation': GraduationCap,
}

export default function Experience() {
  const reduced = useReducedMotionPref()
  const timelineRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  })

  const spineScale = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [0, 1])

  return (
    <section className="section section-border-top experience" id="experience">
      <div className="container">
        <div className="experience__header">
          <div>
            <div className="eyebrow">
              <span className="eyebrow__num">05</span>
              <span className="eyebrow__line" />
              <span>Experience &amp; Background</span>
            </div>
            <SplitTextReveal
              as="h2"
              text="Professional Journey & Craft."
              accentWords={['Journey', 'Craft']}
              className="display-title"
            />
          </div>
          <p className="section-lead">
            A grounded track record across full-stack engineering, Shopify apps &amp; storefronts,
            UI/UX design, graphic design, and software foundations.
          </p>
        </div>

        <div className="experience__timeline" ref={timelineRef}>
          {/* Animated Scroll-Linked Spine */}
          <div className="experience__spine-track" aria-hidden="true">
            <motion.div
              className="experience__spine-fill"
              style={{ scaleY: spineScale }}
            />
          </div>

          <div className="experience__items">
            {EXPERIENCE_TIMELINE.map((exp, idx) => {
              const Icon = EXP_ICONS[exp.id] || Briefcase
              return (
                <motion.article
                  key={exp.id}
                  className="experience__item"
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="experience__node" aria-hidden="true">
                    <Icon size={16} strokeWidth={2} />
                  </div>

                  <div className="experience__card studio-card">
                    <div className="experience__card-top">
                      <div>
                        <span className="experience__type">{exp.type}</span>
                        <h3 className="experience__role">{exp.role}</h3>
                        <p className="experience__company">{exp.company}</p>
                      </div>
                      <span className="experience__period">{exp.period}</span>
                    </div>

                    <p className="experience__desc">{exp.description}</p>

                    <ul className="experience__highlights">
                      {exp.highlights.map((item) => (
                        <li key={item}>
                          <Check size={14} className="experience__check" aria-hidden="true" />
                          <span>{item}</span>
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
  )
}
