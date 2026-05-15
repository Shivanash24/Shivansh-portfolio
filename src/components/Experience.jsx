import { motion } from 'framer-motion'
import { Briefcase, ShoppingBag, Sparkles, Check } from 'lucide-react'
import './Experience.css'

const experiences = [
  {
    id: 1,
    role: 'Full Stack Developer',
    company: 'Freelance / Self-Employed',
    period: '2023 – Present',
    type: 'Full-time',
    description: 'Building premium web applications, SaaS products, and custom digital solutions for clients worldwide. Specializing in React, Node.js, and MongoDB-backed full-stack systems.',
    highlights: [
      'Delivered 15+ production web applications',
      'Built custom REST APIs and backend services',
      'Optimized frontend performance to 95+ Lighthouse scores',
    ],
    icon: Briefcase, accent: '#8b5cf6',
  },
  {
    id: 2,
    role: 'Shopify App Developer',
    company: 'Shopify Partner',
    period: '2022 – Present',
    type: 'Partner',
    description: 'Developing and publishing Shopify apps using Remix, Polaris, and the Shopify Admin API. Created billing-integrated SaaS apps that help merchants customize and grow their stores.',
    highlights: [
      'Published Navbar Builder Pro on Shopify App Store',
      'Implemented subscription billing with Shopify Billing API',
      'Built Theme App Extensions for storefront injection',
    ],
    icon: ShoppingBag, accent: '#00ff88',
  },
  {
    id: 3,
    role: 'Frontend Developer',
    company: 'Studio Himmat',
    period: '2022 – 2023',
    type: 'Contract',
    description: 'Designed and developed the official website for Studio Himmat, a luxury fashion brand. Created an immersive visual experience with premium animations and brand-aligned aesthetics.',
    highlights: [
      'Crafted luxury UI with custom animations',
      'Integrated e-commerce functionality',
      'Achieved 40% improvement in page load speed',
    ],
    icon: Sparkles, accent: '#ff006e',
  },
]

export default function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="exp__orb" aria-hidden="true" />
      <div className="container">
        <motion.div 
          className="experience__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-label">Career</p>
          <h2 className="section-title">
            Professional <span className="gradient-text">Journey</span>
          </h2>
          <p className="section-subtitle">
            A track record of building impactful products and growing as a developer.
          </p>
        </motion.div>

        <div className="experience__timeline">
          {experiences.map((exp, i) => (
            <motion.div 
              key={exp.id} 
              className="experience__item" 
              style={{ '--exp-accent': exp.accent }}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              {/* Timeline spine */}
              <div className="experience__spine">
                <motion.div 
                  className="experience__dot"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', bounce: 0.5, delay: (i * 0.2) + 0.3 }}
                >
                  <div className="experience__dot-ring" />
                  <span className="experience__dot-icon">
                    <exp.icon size={16} strokeWidth={2.5} />
                  </span>
                </motion.div>
                {i < experiences.length - 1 && <div className="experience__line" />}
              </div>

              {/* Card */}
              <motion.div 
                className="glass-card experience__card"
                whileHover={{ y: -5, boxShadow: `0 10px 30px -10px ${exp.accent}40` }}
                transition={{ duration: 0.2 }}
              >
                <div className="experience__card-accent" />
                <div className="experience__card-top">
                  <div className="experience__meta">
                    <h3 className="experience__role">{exp.role}</h3>
                    <p className="experience__company">{exp.company}</p>
                  </div>
                  <div className="experience__period-wrap">
                    <span className="experience__period">{exp.period}</span>
                    <span className="badge experience__type">{exp.type}</span>
                  </div>
                </div>

                <p className="experience__desc">{exp.description}</p>

                <ul className="experience__highlights">
                  {exp.highlights.map((h, idx) => (
                    <li key={idx} className="experience__highlight">
                      <span className="experience__check" aria-hidden="true">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}