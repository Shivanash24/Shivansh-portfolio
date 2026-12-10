import { useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import {
  ArrowRight,
  Blocks,
  Code2,
  Compass,
  Gauge,
  Globe,
  Layers,
  Layout,
  PenTool,
  Rocket,
  ShoppingBag,
  Store,
} from 'lucide-react'
import { PROCESS_STEPS, SERVICES_LIST } from '../data/portfolioData'
import useReducedMotionPref from '../hooks/useReducedMotionPref'
import SplitTextReveal from './SplitTextReveal'
import './ServicesRoom.css'

const SERVICE_ICONS = {
  'website-development': Globe,
  'full-stack-development': Code2,
  'shopify-store-development': Store,
  'shopify-custom-theme': Layers,
  'shopify-app-development': Blocks,
  'ui-ux-design': PenTool,
  'ecommerce-development': ShoppingBag,
  'landing-page-development': Layout,
  'website-redesign-optimization': Gauge,
}

const PROCESS_ICONS = [Compass, Layers, PenTool, Code2, Rocket]

function LuxuryServiceCard({ service, index, reduced, onInquire }) {
  const Icon = SERVICE_ICONS[service.id] || Globe
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const sx = useSpring(mx, { stiffness: 200, damping: 24 })
  const sy = useSpring(my, { stiffness: 200, damping: 24 })
  const rotateX = useTransform(sy, [0, 1], reduced ? [0, 0] : [5, -5])
  const rotateY = useTransform(sx, [0, 1], reduced ? [0, 0] : [-5, 5])

  const onMove = (e) => {
    if (reduced || window.matchMedia('(pointer: coarse)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }

  const onLeave = () => {
    mx.set(0.5)
    my.set(0.5)
  }

  return (
    <motion.article
      className="lux-service-card velvet-card"
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
    >
      <div className="lux-service-card__top">
        <span className="lux-service-card__icon" aria-hidden="true">
          <Icon size={19} strokeWidth={1.65} />
        </span>
        <span className="lux-service-card__num">{service.num}</span>
      </div>

      <h2 className="lux-service-card__title">{service.title}</h2>
      <p className="lux-service-card__desc">{service.desc}</p>

      <ul className="lux-service-card__tags">
        {service.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>

      <button
        type="button"
        className="lux-service-card__cta"
        onClick={() => onInquire(service.title)}
      >
        <span>Inquire About This</span>
        <ArrowRight size={15} />
      </button>
    </motion.article>
  )
}

export default function ServicesRoom({ onInquireService }) {
  const reduced = useReducedMotionPref()
  const [activeStep, setActiveStep] = useState(0)

  return (
    <div className="services-room">
      <section className="room-section">
        <div className="container">
          <div className="services-room__head">
            <div>
              <div className="lux-eyebrow">
                <span className="lux-eyebrow__line" />
                <span>DOOR 03 — SERVICES</span>
              </div>
              <SplitTextReveal
                as="h1"
                text="CRAFTING EXPERIENCES WITH PRECISION."
                accentWords={['PRECISION']}
                className="lux-display services-room__title"
                immediate
              />
            </div>
            <p className="lux-lead">
              Thoughtful digital engineering, bespoke Shopify storefronts and apps, and editorial
              UI/UX tailored to brands that refuse to blend in.
            </p>
          </div>

          <div className="services-room__grid">
            {SERVICES_LIST.map((service, idx) => (
              <LuxuryServiceCard
                key={service.id}
                service={service}
                index={idx}
                reduced={reduced}
                onInquire={onInquireService}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Studio Process */}
      <section className="room-section room-divider services-process">
        <div className="container">
          <div className="services-process__head">
            <div className="lux-eyebrow">
              <span className="lux-eyebrow__line" />
              <span>Methodology</span>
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
              style={{ width: `${((activeStep + 1) / PROCESS_STEPS.length) * 100}%` }}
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
  )
}
