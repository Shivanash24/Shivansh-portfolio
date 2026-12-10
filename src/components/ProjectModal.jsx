import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Layers, X } from 'lucide-react'
import './ProjectModal.css'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined
    document.documentElement.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            className="project-modal"
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="project-modal__header">
              <div className="project-modal__meta">
                <span className="project-modal__num">{project.num}</span>
                <span className="project-modal__cat">{project.category}</span>
              </div>
              <button
                type="button"
                className="project-modal__close"
                onClick={onClose}
                aria-label="Close project details"
              >
                <X size={19} />
              </button>
            </div>

            <div className="project-modal__body">
              <div className="project-modal__intro">
                <h3 id="project-modal-title" className="project-modal__title">
                  {project.title}
                </h3>
                <p className="project-modal__subtitle">{project.subtitle}</p>
                <p className="project-modal__desc">{project.description}</p>

                <div className="project-modal__grid-info">
                  <div>
                    <span className="project-modal__info-label">Role</span>
                    <p className="project-modal__info-val">{project.role}</p>
                  </div>
                  <div>
                    <span className="project-modal__info-label">Status</span>
                    <p className="project-modal__info-val">{project.status}</p>
                  </div>
                </div>

                <div className="project-modal__stack">
                  <span className="project-modal__info-label">Technologies</span>
                  <div className="project-modal__tags">
                    {project.tech.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>

                {project.highlights?.length > 0 && (
                  <div className="project-modal__highlights">
                    <span className="project-modal__info-label">Key Execution</span>
                    <ul>
                      {project.highlights.map((h) => (
                        <li key={h}>
                          <CheckCircle2 size={15} aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="project-modal__actions">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-champagne"
                    >
                      <span>Visit Live Website</span>
                      <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <span className="project-modal__private-note">
                      <Layers size={15} />
                      <span>Private / Client Build</span>
                    </span>
                  )}

                  <button type="button" className="btn-velvet" onClick={onClose}>
                    Close Preview
                  </button>
                </div>
              </div>

              {project.image && (
                <div className="project-modal__visual">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="project-modal__img"
                  />
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
