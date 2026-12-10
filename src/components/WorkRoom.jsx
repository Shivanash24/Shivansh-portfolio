import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Eye, Layers, Lock } from 'lucide-react'
import { ARCHIVE_PROJECTS, FEATURED_PROJECTS } from '../data/portfolioData'
import useReducedMotionPref from '../hooks/useReducedMotionPref'
import SplitTextReveal from './SplitTextReveal'
import ProjectModal from './ProjectModal'
import './WorkRoom.css'

function EditorialMonitor({ project, isHovered, reduced }) {
  const screenRef = useRef(null)
  const imgRef = useRef(null)
  const [scrollDist, setScrollDist] = useState(0)

  useEffect(() => {
    const measure = () => {
      if (!screenRef.current || !imgRef.current) return
      setScrollDist(Math.max(0, imgRef.current.offsetHeight - screenRef.current.clientHeight))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const targetOffset = !reduced && isHovered && scrollDist > 0 ? -Math.min(scrollDist, 420) : 0

  return (
    <div className="work-stage" data-cursor-label="INSPECT">
      <div className="work-monitor">
        <div className="work-monitor__body">
          <div className="work-monitor__chrome" aria-hidden="true">
            <span />
            <span />
            <span />
            <div className="work-monitor__url">
              {project.liveUrl
                ? project.liveUrl.replace('https://', '')
                : project.title.toLowerCase().replace(/\s+/g, '-')}
            </div>
          </div>

          <motion.div
            className="work-monitor__screen"
            ref={screenRef}
            initial={reduced ? false : { clipPath: 'inset(8% 0% 8% 0% round 10px)', opacity: 0.7 }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 10px)', opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              ref={imgRef}
              src={project.image}
              alt={`${project.title} live preview`}
              className="work-monitor__img"
              loading="lazy"
              decoding="async"
              onLoad={() => {
                if (screenRef.current && imgRef.current) {
                  setScrollDist(
                    Math.max(0, imgRef.current.offsetHeight - screenRef.current.clientHeight)
                  )
                }
              }}
              style={{
                transform: `translate3d(0, ${targetOffset}px, 0)`,
              }}
            />
            <div className="work-monitor__glare" aria-hidden="true" />
          </motion.div>
        </div>
        <div className="work-monitor__neck" aria-hidden="true" />
        <div className="work-monitor__foot" aria-hidden="true" />
      </div>
    </div>
  )
}

export default function WorkRoom() {
  const reduced = useReducedMotionPref()
  const cardRefs = useRef([])
  const [hoveredId, setHoveredId] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    if (reduced) return undefined
    let raf = 0

    const updateStack = () => {
      raf = 0
      const cards = cardRefs.current.filter(Boolean)
      cards.forEach((card, i) => {
        const next = cards[i + 1]
        const dimEl = card.querySelector('.work-card__dim')
        let progress = 0
        if (next) {
          const topOffset = parseFloat(getComputedStyle(card).top) || 96
          const height = card.offsetHeight || 1
          const nextTop = next.getBoundingClientRect().top
          progress = Math.min(1, Math.max(0, (topOffset + height - nextTop) / height))
        }
        card.style.transform = progress > 0 ? `scale(${(1 - progress * 0.05).toFixed(4)})` : ''
        if (dimEl) dimEl.style.opacity = (progress * 0.32).toFixed(3)
      })
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateStack)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    updateStack()

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [reduced])

  return (
    <div className="work-room">
      <section className="room-section">
        <div className="container">
          <div className="work-room__header">
            <div>
              <div className="lux-eyebrow">
                <span className="lux-eyebrow__line" />
                <span>DOOR 02 — MY WORK</span>
              </div>
              <SplitTextReveal
                as="h1"
                text="CURATED DIGITAL ARCHITECTURE."
                accentWords={['DIGITAL', 'ARCHITECTURE']}
                className="lux-display work-room__title"
                immediate
              />
            </div>
            <p className="lux-lead">
              A selection of live web platforms, luxury Shopify commerce experiences, and custom
              embedded applications — crafted end to end.
            </p>
          </div>

          {/* Sticky Editorial Project Gallery */}
          <div className="work-stack">
            {FEATURED_PROJECTS.map((project, index) => {
              const flipped = index % 2 === 1
              return (
                <article
                  key={project.id}
                  ref={(el) => {
                    cardRefs.current[index] = el
                  }}
                  className={`work-card velvet-card${flipped ? ' is-flipped' : ''}`}
                  style={{ '--stack-i': index }}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <div className="work-card__inner">
                    <div className="work-card__info">
                      <div className="work-card__meta">
                        <span className="work-card__num">{project.num}</span>
                        <span className="work-card__line" aria-hidden="true" />
                        <span className="work-card__cat">{project.category}</span>
                      </div>

                      <h2 className="work-card__title">{project.title}</h2>
                      <p className="work-card__sub">{project.subtitle}</p>
                      <p className="work-card__desc">{project.description}</p>

                      <ul className="work-card__tags">
                        {project.tech.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>

                      <div className="work-card__actions">
                        <button
                          type="button"
                          className="btn-champagne"
                          onClick={() => setSelectedProject(project)}
                        >
                          <Eye size={15} />
                          <span>Inspect Project</span>
                        </button>

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-velvet"
                          >
                            <span>Visit Live Site</span>
                            <ArrowUpRight size={15} />
                          </a>
                        ) : (
                          <span className="work-card__status">
                            <Lock size={13} />
                            <span>{project.status}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div
                      className="work-card__visual"
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${project.title}`}
                      onClick={() => setSelectedProject(project)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setSelectedProject(project)
                        }
                      }}
                    >
                      <EditorialMonitor
                        project={project}
                        isHovered={hoveredId === project.id}
                        reduced={reduced}
                      />
                    </div>
                  </div>
                  <div className="work-card__dim" aria-hidden="true" />
                </article>
              )
            })}
          </div>

          {/* Archive Builds */}
          <div className="work-archive">
            <div className="work-archive__head">
              <span className="lux-eyebrow">
                <span className="lux-eyebrow__line" />
                Additional Selected Builds
              </span>
            </div>

            <div className="work-archive__grid">
              {ARCHIVE_PROJECTS.map((project, idx) => (
                <motion.article
                  key={project.id}
                  className="work-archive-card velvet-card"
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                >
                  <div className="work-archive-card__top">
                    <span className="work-card__num">{project.num}</span>
                    <span className="work-archive-card__badge">
                      <Layers size={12} />
                      {project.status}
                    </span>
                  </div>

                  <h3>{project.title}</h3>
                  <p className="work-card__sub">{project.subtitle}</p>
                  <p className="work-card__desc">{project.description}</p>

                  <ul className="work-card__tags">
                    {project.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className="work-archive-card__btn"
                    onClick={() => setSelectedProject(project)}
                  >
                    <span>View Case Summary</span>
                    <ArrowUpRight size={15} />
                  </button>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  )
}
