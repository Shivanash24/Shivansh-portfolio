import { useState } from 'react'
import { motion } from 'framer-motion'
import { Compass, Layers, PenTool, Code2, Rocket } from 'lucide-react'
import { PROCESS_STEPS } from '../data/portfolioData'
import useReducedMotionPref from '../hooks/useReducedMotionPref'
import SplitTextReveal from './SplitTextReveal'
import './Process.css'

const STEP_ICONS = [Compass, Layers, PenTool, Code2, Rocket]

export default function Process() {
  const reduced = useReducedMotionPref()
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section className="section section-border-top process" id="process">
      <div className="container">
        <div className="process__header">
          <div>
            <div className="eyebrow">
              <span className="eyebrow__num">06</span>
              <span className="eyebrow__line" />
              <span>How I Work</span>
            </div>
            <SplitTextReveal
              as="h2"
              text="A Deliberate Five-Stage Process."
              accentWords={['Five-Stage', 'Process']}
              className="display-title"
            />
          </div>
          <p className="section-lead">
            Every project moves through a structured creative and engineering pipeline — keeping
            strategy, design, and code tightly aligned.
          </p>
        </div>

        {/* Interactive Progress Track */}
        <div className="process__rail" aria-hidden="true">
          <div
            className="process__rail-fill"
            style={{ width: `${((activeStep + 1) / PROCESS_STEPS.length) * 100}%` }}
          />
        </div>

        <div className="process__grid">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = STEP_ICONS[idx] || Compass
            const isActive = activeStep === idx
            return (
              <motion.article
                key={step.num}
                className={`process-step studio-card${isActive ? ' is-active' : ''}`}
                onMouseEnter={() => setActiveStep(idx)}
                onFocus={() => setActiveStep(idx)}
                tabIndex={0}
                initial={reduced ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.48, delay: idx * 0.08 }}
              >
                <div className="process-step__top">
                  <span className="process-step__num">{step.num}</span>
                  <span className="process-step__icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.75} />
                  </span>
                </div>

                <h3 className="process-step__title">{step.title}</h3>
                <span className="process-step__sub">{step.subtitle}</span>
                <p className="process-step__desc">{step.desc}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
