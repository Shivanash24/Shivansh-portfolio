import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AppWindow,
  ArrowRight,
  Atom,
  Blocks,
  Code2,
  Compass,
  Gauge,
  Layers,
  Layout,
  PenTool,
  Rocket,
  ShoppingBag,
  Sparkles,
  Store,
} from 'lucide-react'
import { PROCESS_STEPS, SERVICES_LIST } from '../data/portfolioData'
import useReducedMotionPref from '../hooks/useReducedMotionPref'
import WorkshopScene3D from './WorkshopScene3D'
import SplitTextReveal from './SplitTextReveal'
import MagneticButton from './MagneticButton'
import { ScrambleText } from './ScrambleText'
import './ServicesRoom.css'

const SERVICE_ICONS = {
  'full-stack-development': Code2,
  'react-development': Atom,
  'shopify-store-development': Store,
  'shopify-custom-theme': Layers,
  'shopify-app-development': Blocks,
  'ui-ux-design': PenTool,
  'ecommerce-development': ShoppingBag,
  'landing-page-development': Layout,
  'website-redesign': Gauge,
  'web-application-development': AppWindow,
}

const PROCESS_ICONS = [Compass, Layers, PenTool, Code2, Rocket]

export default function ServicesRoom({ onInquireService }) {
  const reduced = useReducedMotionPref()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [activeStep, setActiveStep] = useState(0)

  const activeService = SERVICES_LIST[selectedIndex] || SERVICES_LIST[0]
  const ActiveIcon = SERVICE_ICONS[activeService.id] || Code2

  return (
    <div className="services-room">
      <WorkshopScene3D activeColor={activeService.accentHex} reduced={reduced} />

      <div className="services-room__content">
        <section className="room-section">
          <div className="container">
            <div className="services-room__head">
              <div>
                <div className="lux-eyebrow">
                  <span className="lux-eyebrow__line" />
                  <ScrambleText text="ROOM 03 // architecture.workshop" />
                </div>
                <SplitTextReveal
                  as="h1"
                  text="WHAT I CAN CREATE FOR YOU."
                  accentWords={['CREATE', 'FOR', 'YOU']}
                  className="lux-display services-room__title"
                  immediate
                />
              </div>
              <p className="lux-lead">
                Explore each creative workstation — hover or select a discipline to inspect its
                scope, architecture, and launch path.
              </p>
            </div>

            {/* Active Workstation Inspector */}
            <motion.div
              key={activeService.id}
              className="workshop-console velvet-card"
              initial={reduced ? false : { opacity: 0.75, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
            >
              <div className="workshop-console__left">
                <div className="workshop-console__station">
                  <Sparkles size={14} />
                  <span>{activeService.station}</span>
                </div>
                <h2 className="workshop-console__title">{activeService.title}</h2>
                <p className="workshop-console__desc">{activeService.desc}</p>

                <div className="workshop-pipeline" aria-label="Service architecture pipeline">
                  <div className="workshop-pipeline__track" aria-hidden="true">
                    <span className="workshop-pipeline__pulse" />
                  </div>
                  <div className="workshop-pipeline__nodes">
                    <span>01. {activeService.highlights[0] || 'Client UI'}</span>
                    <span>02. {activeService.highlights[1] || 'Core Logic'}</span>
                    <span>03. {activeService.highlights[2] || 'API / Deploy'}</span>
                  </div>
                </div>
              </div>

              <div className="workshop-console__right">
                <div className="workshop-console__icon" aria-hidden="true">
                  <ActiveIcon size={26} strokeWidth={1.6} />
                </div>
                <ul className="workshop-console__pills">
                  {activeService.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <MagneticButton
                  as="button"
                  type="button"
                  className="btn-champagne"
                  onClick={() => onInquireService(activeService.title)}
                >
                  <span>Inquire About This</span>
                  <ArrowRight size={15} />
                </MagneticButton>
              </div>
            </motion.div>

            {/* All 10 Services Workstation Grid */}
            <div className="services-room__grid">
              {SERVICES_LIST.map((service, idx) => {
                const Icon = SERVICE_ICONS[service.id] || Code2
                const isSelected = idx === selectedIndex
                return (
                  <article
                    key={service.id}
                    className={`lux-service-card velvet-card${isSelected ? ' is-selected' : ''}`}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onFocus={() => setSelectedIndex(idx)}
                  >
                    <div className="lux-service-card__top">
                      <span className="lux-service-card__icon" aria-hidden="true">
                        <Icon size={19} strokeWidth={1.65} />
                      </span>
                      <span className="lux-service-card__num">{service.num}</span>
                    </div>

                    <h3 className="lux-service-card__title">{service.title}</h3>
                    <p className="lux-service-card__desc">{service.desc}</p>

                    <ul className="lux-service-card__tags">
                      {service.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      className="lux-service-card__cta"
                      onClick={() => onInquireService(service.title)}
                    >
                      <span>Inquire About This</span>
                      <ArrowRight size={15} />
                    </button>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* Studio Process */}
        <section className="room-section room-divider services-process">
          <div className="container">
            <div className="services-process__head">
              <div className="lux-eyebrow">
                <span className="lux-eyebrow__line" />
                <span>Workshop Methodology</span>
              </div>
              <SplitTextReveal
                as="h2"
                text="From First Sketch to Launch."
                accentWords={['Launch']}
                className="lux-heading"
              />
            </div>

            <div className="services-process__rail" aria-hidden="true">
              <div
                className="services-process__rail-fill"
                style={{ transform: `scaleX(${(activeStep + 1) / PROCESS_STEPS.length})` }}
              />
            </div>

            <div className="services-process__grid">
              {PROCESS_STEPS.map((step, i) => {
                const Icon = PROCESS_ICONS[i] || Compass
                const isActive = activeStep === i
                return (
                  <article
                    key={step.num}
                    className={`lux-process-step velvet-card${isActive ? ' is-active' : ''}`}
                    onMouseEnter={() => setActiveStep(i)}
                    onFocus={() => setActiveStep(i)}
                    tabIndex={0}
                  >
                    <div className="lux-process-step__top">
                      <span>{step.num}</span>
                      <span className="lux-process-step__icon" aria-hidden="true">
                        <Icon size={16} strokeWidth={1.65} />
                      </span>
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
