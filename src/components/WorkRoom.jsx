import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Eye, Layers, Lock } from 'lucide-react'
import { ARCHIVE_PROJECTS, FEATURED_PROJECTS } from '../data/portfolioData'
import useReducedMotionPref from '../hooks/useReducedMotionPref'
import GalleryScene3D from './GalleryScene3D'
import SplitTextReveal from './SplitTextReveal'
import { ScrambleText } from './ScrambleText'
import ProjectModal from './ProjectModal'
import './WorkRoom.css'

function ExhibitionScreen({ project, isHovered, reduced, eager = false }) {
  const screenRef = useRef(null)
  const imgRef = useRef(null)
  const monitorRef = useRef(null)
  const [scrollDist, setScrollDist] = useState(0)

  useEffect(() => {
    const measure = () => {
      if (!screenRef.current || !imgRef.current) return
      setScrollDist(Math.max(0, imgRef.current.offsetHeight - screenRef.current.clientHeight))
    }
    measure()
    window.addEventListener('resize', measure, { passive: true })
    return () => window.removeEventListener('resize', measure)
  }, [])

  const targetOffset = !reduced && isHovered && scrollDist > 0 ? -Math.min(scrollDist, 420) : 0

  const onTiltMove = (e) => {
    if (reduced || !monitorRef.current) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    monitorRef.current.style.transform = `rotateY(${(nx * 10).toFixed(2)}deg) rotateX(${(-ny * 7).toFixed(2)}deg)`
  }

  const onTiltLeave = () => {
    if (monitorRef.current) {
      monitorRef.current.style.transform = ''
    }
  }

  return (
    <div
      className="work-stage"
      data-cursor-label="INSPECT EXHIBIT"
      onMouseMove={onTiltMove}
      onMouseLeave={onTiltLeave}
    >
      <div className="work-monitor" ref={monitorRef}>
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
            <em className="work-monitor__ping">
              {project.liveUrl ? '200 OK' : 'BUILD'}
            </em>
          </div>

          <motion.div
            className="work-monitor__screen"
            ref={screenRef}
            initial={reduced ? false : { clipPath: 'inset(6% 0% 6% 0% round 10px)', opacity: 0.75 }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 10px)', opacity: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              ref={imgRef}
              src={project.image}
              alt={`${project.title} live preview`}
              className="work-monitor__img"
              loading={eager ? 'eager' : 'lazy'}
              decoding="async"
              onLoad={() => {
                if (screenRef.current && imgRef.current) {
                  setScrollDist(
                    Math.max(0, imgRef.current.offsetHeight - screenRef.current.clientHeight)
                  )
                }
              }}
              style={{ transform: `translate3d(0, ${targetOffset}px, 0)` }}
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
  const metricsRef = useRef([])
  const [hoveredId, setHoveredId] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)

  // Cache layout geometry on resize so scroll pass never forces reflow (zero layout thrashing)
  useEffect(() => {
    if (reduced) return undefined
    let raf = 0

    const cacheMetrics = () => {
      metricsRef.current = cardRefs.current.map((card) => {
        if (!card) return null
        return {
          topOffset: parseFloat(getComputedStyle(card).top) || 92,
          height: card.offsetHeight || 1,
        }
      })
    }

    const updateStack = () => {
      raf = 0
      const cards = cardRefs.current
      const metrics = metricsRef.current
      for (let i = 0; i < cards.length; i++) {
        const card = cards[i]
        const next = cards[i + 1]
        const m = metrics[i]
        if (!card || !m) continue
        let progress = 0
        if (next) {
          const nextTop = next.getBoundingClientRect().top
          progress = Math.min(1, Math.max(0, (m.topOffset + m.height - nextTop) / m.height))
        }
        card.style.transform = progress > 0 ? `scale(${(1 - progress * 0.05).toFixed(4)})` : ''
      }
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateStack)
    }

    const onResize = () => {
      cacheMetrics()
      onScroll()
    }

    cacheMetrics()
    updateStack()

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [reduced])

  const handleCardSpot = (e) => {
    if (reduced) return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--spot-x', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`)
    e.currentTarget.style.setProperty('--spot-y', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`)
  }

  return (
    <div className="work-room">
      <GalleryScene3D reduced={reduced} />

      <section className="room-section work-room__section">
        <div className="container">
          <div className="work-room__header">
            <div>
              <div className="lux-eyebrow">
                <span className="lux-eyebrow__line" />
                <ScrambleText text="ROOM 02 // exhibits.gallery.ts" />
              </div>
              <SplitTextReveal
                as="h1"
                text="SELECTED WORKS & DIGITAL EXPERIENCES."
                accentWords={['DIGITAL', 'EXPERIENCES']}
                className="lux-display work-room__title"
                immediate
              />
            </div>
            <p className="lux-lead">
              A curated exhibition of live web platforms, luxury Shopify storefronts, and embedded
              merchant software — inspect any piece to examine its architecture.
            </p>
          </div>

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
                  onMouseMove={handleCardSpot}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <div className="work-card__spotlight" aria-hidden="true" />

                  <div className="work-card__inner">
                    <div className="work-card__info">
                      <div className="work-card__meta">
                        <span className="work-card__num">{project.wing}</span>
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
                          <span>Inspect Exhibit</span>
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
                      <ExhibitionScreen
                        project={project}
                        isHovered={hoveredId === project.id}
                        reduced={reduced}
                        eager={index === 0}
                      />
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="work-archive">
            <div className="work-archive__head">
              <span className="lux-eyebrow">
                <span className="lux-eyebrow__line" />
                Additional Exhibition Archive
              </span>
            </div>

            <div className="work-archive__grid">
              {ARCHIVE_PROJECTS.map((project, idx) => (
                <motion.article
                  key={project.id}
                  className="work-archive-card velvet-card"
                  initial={reduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <div className="work-archive-card__top">
                    <span className="work-card__num">{project.wing}</span>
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
