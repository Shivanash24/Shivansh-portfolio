import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import {
  ArrowRight,
  Blocks,
  Code2,
  Gauge,
  Globe,
  Layout,
  Layers,
  PenTool,
  ShoppingBag,
  Store,
} from 'lucide-react'
import { SERVICES_LIST } from '../data/portfolioData'
import useReducedMotionPref from '../hooks/useReducedMotionPref'
import SplitTextReveal from './SplitTextReveal'
import './Services.css'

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

function ServiceCard({ service, index, reduced, onSelectService }) {
  const Icon = SERVICE_ICONS[service.id] || Globe
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 })
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 })

  const rotateX = useTransform(smoothY, [0, 1], reduced ? [0, 0] : [6, -6])
  const rotateY = useTransform(smoothX, [0, 1], reduced ? [0, 0] : [-6, 6])

  const handleMove = (e) => {
    if (reduced || window.matchMedia('(pointer: coarse)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width)
    mouseY.set((e.clientY - rect.top) / rect.height)
  }

  const handleLeave = () => {
    mouseX.set(0.5)
    mouseY.set(0.5)
  }

  return (
    <motion.article
      className="service-tile studio-card"
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
    >
      <div className="service-tile__head">
        <span className="service-tile__icon" aria-hidden="true">
          <Icon size={20} strokeWidth={1.75} />
        </span>
        <span className="service-tile__num">{service.num}</span>
      </div>

      <h3 className="service-tile__title">{service.title}</h3>
      <p className="service-tile__desc">{service.desc}</p>

      <ul className="service-tile__tags">
        {service.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>

      <button
        type="button"
        className="service-tile__cta"
        onClick={() => onSelectService?.(service.title)}
      >
        <span>Start this project</span>
        <ArrowRight size={15} />
      </button>
    </motion.article>
  )
}

export default function Services({ onSelectService }) {
  const reduced = useReducedMotionPref()

  return (
    <section className="section section-border-top services" id="services">
      <div className="container">
        <div className="services__header">
          <div>
            <div className="eyebrow">
              <span className="eyebrow__num">03</span>
              <span className="eyebrow__line" />
              <span>Services</span>
            </div>
            <SplitTextReveal
              as="h2"
              text="Capabilities Tailored For Modern Brands."
              accentWords={['Modern', 'Brands']}
              className="display-title"
            />
          </div>
          <p className="section-lead">
            From high-converting Shopify builds and custom apps to full-stack web platforms and
            product interfaces — crafted end to end.
          </p>
        </div>

        <div className="services__grid">
          {SERVICES_LIST.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              reduced={reduced}
              onSelectService={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
