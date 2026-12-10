import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Eye, Layers, Lock } from 'lucide-react'
import { ADDITIONAL_PROJECTS, FEATURED_PROJECTS } from '../data/portfolioData'
import useReducedMotionPref from '../hooks/useReducedMotionPref'
import SplitTextReveal from './SplitTextReveal'
import ProjectModal from './ProjectModal'
import './Projects.css'

function MonitorPreview({ project, isHovered, reduced }) {
  const screenRef = useRef(null)
  const imgRef = useRef(null)
  const [scrollDist, setScrollDist] = useState(0)

  useEffect(() => {
    const measure = () => {
      if (!screenRef.current || !imgRef.current) return
      const dist = Math.max(0, imgRef.current.offsetHeight - screenRef.current.clientHeight)
      setScrollDist(dist)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const targetOffset = !reduced && isHovered && scrollDist > 0 ? -Math.min(scrollDist, 420) : 0

  return (
    <div className="project-stage" data-cursor-label="VIEW">
      <div className="project-monitor">
        <div className="project-monitor__body">
          <div className="project-monitor__chrome" aria-hidden="true">
            <span />
            <span />
            <span />
            <div className="project-monitor__url">
              {project.liveUrl ? project.liveUrl.replace('https://', '') : project.title.toLowerCase().replace(/\s+/g, '-')}
            </div>
          </div>
          <div className="project-monitor__screen" ref={screenRef}>
            <img
              ref={imgRef}
              src={project.image}
              alt={`${project.title} interface screenshot`}
              className="project-monitor__img"
              loading="lazy"
              decoding="async"
              onLoad={() => {
                if (screenRef.current && imgRef.current) {
                  setScrollDist(Math.max(0, imgRef.current.offsetHeight - screenRef.current.clientHeight))
                }
              }}
              style={{
                transform: `translate3d(0, ${targetOffset}px, 0)`,
              }}
            />
            <div className="project-monitor__glare" aria-hidden="true" />
          </div>
        </div>
        <div className="project-monitor__neck" aria-hidden="true" />
        <div className="project-monitor__foot" aria-hidden="true" />
      </div>
    </div>
  )
}

export default function Projects() {
  const reduced = useReducedMotionPref()
  const stackRef = useRef(null)
  const cardRefs = useRef([])
  const [hoveredCard, setHoveredCard] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)

  // Sticky stacking scale + dim effect inspired by editorial showcase
  useEffect(() => {
    if (reduced) return undefined
    let raf = 0

    const updateStack = () => {
      raf = 0
      const cards = cardRefs.current.filter(Boolean)
      cards.forEach((card, i) => {
        const next = cards[i + 1]
        const dimEl = card.querySelector('.project-stack-card__dim')
        let progress = 0
        if (next) {
          const topOffset = parseFloat(getComputedStyle(card).top) || 96
          const height = card.offsetHeight || 1
          const nextTop = next.getBoundingClientRect().top
          progress = Math.min(1, Math.max(0, (topOffset + height - nextTop) / height))
        }
        card.style.transform = progress > 0 ? `scale(${(1 - progress * 0.055).toFixed(4)})` : ''
        if (dimEl) {
          dimEl.style.opacity = (progress * 0.34).toFixed(3)
        }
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
    <section className="section section-border-top projects" id="projects">
      <div className="container">
        <div className="projects__header">
          <div>
            <div className="eyebrow">
              <span className="eyebrow__num">04</span>
              <span className="eyebrow__line" />
              <span>Selected Works</span>
            </div>
            <SplitTextReveal
              as="h2"
              text="Featured Projects & Case Studies."
              accentWords={['Featured', 'Projects']}
              className="display-title"
            />
          </div>
          <p className="section-lead">
            Verified web platforms, luxury Shopify storefronts, and embedded merchant software —
            each presented inside an interactive studio stage.
          </p>
        </div>

        {/* Sticky Stacking Showcase */}
        <div className="projects__stack" ref={stackRef}>
          {FEATURED_PROJECTS.map((project, index) => {
            const isFlipped = index % 2 === 1
            return (
              <article
                key={project.id}
                ref={(el) => {
                  cardRefs.current[index] = el
                }}
                className={`project-stack-card${isFlipped ? ' is-flipped' : ''}`}
                style={{ '--stack-index': index }}
                onMouseEnter={() => setHoveredCard(project.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="project-stack-card__inner">
                  {/* Editorial Info Column */}
                  <div className="project-stack-card__info">
                    <div className="project-stack-card__meta">
                      <span className="project-stack-card__num">{project.num}</span>
                      <span className="project-stack-card__line" aria-hidden="true" />
                      <span className="project-stack-card__cat">{project.category}</span>
                    </div>

                    <h3 className="project-stack-card__title">{project.title}</h3>
                    <p className="project-stack-card__sub">{project.subtitle}</p>
                    <p className="project-stack-card__desc">{project.description}</p>

                    <ul className="project-stack-card__tags">
                      {project.tech.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>

                    <div className="project-stack-card__actions">
                      <button
                        type="button"
                        className="btn-lime"
                        onClick={() => setSelectedProject(project)}
                      >
                        <Eye size={16} />
                        <span>View Project</span>
                      </button>

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline"
                        >
                          <span>Live Site</span>
                          <ArrowUpRight size={16} />
                        </a>
                      ) : (
                        <span className="project-stack-card__status">
                          <Lock size={13} />
                          <span>{project.status}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Interactive 3D Monitor Stage */}
                  <div
                    className="project-stack-card__visual"
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${project.title} details`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setSelectedProject(project)
                      }
                    }}
                  >
                    <MonitorPreview
                      project={project}
                      isHovered={hoveredCard === project.id}
                      reduced={reduced}
                    />
                  </div>
                </div>
                <div className="project-stack-card__dim" aria-hidden="true" />
              </article>
            )
          })}
        </div>

        {/* Additional Verified Builds */}
        <div className="projects__archive">
          <div className="projects__archive-head">
            <span className="eyebrow__num">ARCHIVE // ADDITIONAL BUILDS</span>
            <p>More established engineering &amp; e-commerce builds from the studio archive.</p>
          </div>

          <div className="projects__archive-grid">
            {ADDITIONAL_PROJECTS.map((project, idx) => (
              <motion.article
                key={project.id}
                className="archive-card studio-card"
                initial={reduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div className="archive-card__top">
                  <span className="archive-card__num">{project.num}</span>
                  <span className="archive-card__badge">
                    <Layers size={12} />
                    {project.status}
                  </span>
                </div>

                <h3 className="archive-card__title">{project.title}</h3>
                <p className="archive-card__sub">{project.subtitle}</p>
                <p className="archive-card__desc">{project.description}</p>

                <ul className="archive-card__tags">
                  {project.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="archive-card__btn"
                  onClick={() => setSelectedProject(project)}
                >
                  <span>View Project Details</span>
                  <ArrowUpRight size={15} />
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}
