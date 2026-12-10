import { lazy, Suspense, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Send,
  Sparkles,
} from 'lucide-react'
import { SERVICES_LIST, SITE_META } from '../data/portfolioData'
import useReducedMotionPref from '../hooks/useReducedMotionPref'
import SplitTextReveal from './SplitTextReveal'
import MagneticButton from './MagneticButton'
import './Contact.css'

const Contact3DCanvas = lazy(() => import('./Contact3DCanvas'))

// Replace these with your active EmailJS credentials when deploying
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

const BUDGET_OPTIONS = [
  'Prefer not to specify',
  'Under $500 / ₹40k',
  '$500 – $1,500',
  '$1,500 – $3,500',
  '$3,500+',
]

export default function Contact({ preselectedService = '', onServiceChange }) {
  const reduced = useReducedMotionPref()
  const formRef = useRef(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: 'Prefer not to specify',
    message: '',
  })
  const projectType = preselectedService || 'Website Development'
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | fallback
  const [copied, setCopied] = useState(false)

  const validate = () => {
    const errs = {}
    if (!formData.name.trim()) errs.name = 'Please enter your name.'
    if (!formData.email.trim()) errs.email = 'Please enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address.'
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = 'Please share at least 10 characters about your project.'
    }
    return errs
  }

  const handleField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }))
    if (status === 'fallback') setStatus('idle')
  }

  const buildSummaryText = () => {
    return `Hi Shivansh! I'm ${formData.name || 'interested in working together'}.\n\nProject Type: ${projectType}\nBudget: ${formData.budget}\nEmail: ${formData.email}\n\nDetails:\n${formData.message}`
  }

  const openWhatsApp = (withFormDetails = false) => {
    const text = withFormDetails
      ? buildSummaryText()
      : `Hi Shivansh! I visited Shivansh Web Studios and would love to discuss a ${projectType} project.`
    window.open(
      `https://wa.me/${SITE_META.whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  const openMailClient = () => {
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${projectType} — ${formData.name}`)
    const body = encodeURIComponent(buildSummaryText())
    window.location.href = `mailto:${SITE_META.email}?subject=${subject}&body=${body}`
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    const isPlaceholderConfig =
      EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID' ||
      EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID' ||
      EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY'

    setStatus('loading')

    if (isPlaceholderConfig) {
      // Preserve EmailJS flow when configured, and gracefully offer instant WhatsApp/Email handoff when unconfigured
      setTimeout(() => {
        setStatus('fallback')
      }, 350)
      return
    }

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      )
      setStatus('success')
      setFormData({
        name: '',
        email: '',
        budget: 'Prefer not to specify',
        message: '',
      })
      onServiceChange?.('Website Development')
    } catch {
      setStatus('fallback')
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      openMailClient()
    }
  }

  return (
    <section className="section section-border-top contact" id="contact">
      <Suspense fallback={null}>
        <Contact3DCanvas reduced={reduced} />
      </Suspense>

      <div className="container contact__container">
        <div className="contact__header">
          <div className="eyebrow">
            <span className="eyebrow__num">07</span>
            <span className="eyebrow__line" />
            <span>Start a Project</span>
          </div>

          <SplitTextReveal
            as="h2"
            text="Have an Idea? Let's Build Something Extraordinary."
            accentWords={['Something', 'Extraordinary']}
            className="display-title contact__title"
          />

          <p className="section-lead">
            Available for freelance collaborations, custom Shopify builds, and full-stack web
            engineering. Expect a thoughtful response within 24 hours.
          </p>
        </div>

        <div className="contact__grid">
          {/* Direct Channels Column */}
          <motion.div
            className="contact__info"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="contact__panel studio-card">
              <div className="contact__avail">
                <span className="contact__avail-dot" />
                <span>{SITE_META.availability} · {SITE_META.location}</span>
              </div>

              <h3 className="contact__panel-title">Direct Channels</h3>
              <p className="contact__panel-desc">
                Prefer a quick chat or direct email? Reach out directly via email or WhatsApp.
              </p>

              <div className="contact__channels">
                <button
                  type="button"
                  className="contact__channel"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                >
                  <span className="contact__channel-icon">
                    <Mail size={18} />
                  </span>
                  <div className="contact__channel-meta">
                    <span>Email Address</span>
                    <strong>{SITE_META.email}</strong>
                  </div>
                  <span className="contact__channel-action">
                    {copied ? <><Check size={13} /> Copied</> : <><Copy size={13} /> Copy</>}
                  </span>
                </button>

                <button
                  type="button"
                  className="contact__channel"
                  onClick={() => openWhatsApp(false)}
                >
                  <span className="contact__channel-icon contact__channel-icon--lime">
                    <MessageCircle size={18} />
                  </span>
                  <div className="contact__channel-meta">
                    <span>WhatsApp Direct</span>
                    <strong>{SITE_META.whatsappDisplay}</strong>
                  </div>
                  <span className="contact__channel-action">
                    Chat <ArrowUpRight size={13} />
                  </span>
                </button>
              </div>

              <div className="contact__socials">
                <span className="contact__socials-label">Connect Elsewhere</span>
                <div className="contact__social-links">
                  <a
                    href={SITE_META.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__social-pill"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={14} />
                  </a>
                  <a
                    href={SITE_META.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__social-pill"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight size={14} />
                  </a>
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="contact__social-pill"
                  >
                    <span>Mailto</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Interactive Inquiry Form */}
          <motion.div
            className="contact__form-wrap"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {status === 'success' ? (
              <div className="contact__success studio-card">
                <div className="contact__success-icon">
                  <Sparkles size={26} />
                </div>
                <h3>Inquiry Received</h3>
                <p>
                  Thank you for reaching out. Your project brief has been sent — I&apos;ll reply
                  within 24 hours.
                </p>
                <button type="button" className="btn-lime" onClick={() => setStatus('idle')}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                className="contact__form studio-card"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="contact__row">
                  <div className={`contact__field${errors.name ? ' has-error' : ''}`}>
                    <label htmlFor="contact-name">Your Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="from_name"
                      placeholder="Alex Morgan"
                      value={formData.name}
                      onChange={(e) => handleField('name', e.target.value)}
                      autoComplete="name"
                      required
                    />
                    {errors.name && <span className="contact__error" role="alert">{errors.name}</span>}
                  </div>

                  <div className={`contact__field${errors.email ? ' has-error' : ''}`}>
                    <label htmlFor="contact-email">Email Address *</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="from_email"
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => handleField('email', e.target.value)}
                      autoComplete="email"
                      required
                    />
                    {errors.email && <span className="contact__error" role="alert">{errors.email}</span>}
                  </div>
                </div>

                <div className="contact__row">
                  <div className="contact__field">
                    <label htmlFor="contact-type">Project Type</label>
                    <select
                      id="contact-type"
                      name="project_type"
                      value={projectType}
                      onChange={(e) => onServiceChange?.(e.target.value)}
                    >
                      {SERVICES_LIST.map((srv) => (
                        <option key={srv.id} value={srv.title}>
                          {srv.title}
                        </option>
                      ))}
                      <option value="Other / Custom Collaboration">Other / Custom Collaboration</option>
                    </select>
                  </div>

                  <div className="contact__field">
                    <label htmlFor="contact-budget">Budget (Optional)</label>
                    <select
                      id="contact-budget"
                      name="budget"
                      value={formData.budget}
                      onChange={(e) => handleField('budget', e.target.value)}
                    >
                      {BUDGET_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={`contact__field${errors.message ? ' has-error' : ''}`}>
                  <label htmlFor="contact-message">Project Details *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your goals, timeline, and what you're looking to build..."
                    value={formData.message}
                    onChange={(e) => handleField('message', e.target.value)}
                    required
                  />
                  {errors.message && <span className="contact__error" role="alert">{errors.message}</span>}
                </div>

                {/* Hidden compatibility fields for EmailJS template */}
                <input
                  type="hidden"
                  name="subject"
                  value={`${projectType} (${formData.budget})`}
                />
                <input type="hidden" name="to_name" value="Shivansh" />

                <div className="contact__actions">
                  <MagneticButton
                    as="button"
                    type="submit"
                    className="btn-lime"
                    disabled={status === 'loading'}
                  >
                    <Send size={16} />
                    <span>{status === 'loading' ? 'Sending...' : 'Send Project Brief'}</span>
                  </MagneticButton>

                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => openWhatsApp(true)}
                  >
                    <MessageCircle size={16} />
                    <span>Send via WhatsApp</span>
                  </button>
                </div>

                {status === 'fallback' && (
                  <div className="contact__fallback" role="status">
                    <AlertTriangle size={16} />
                    <div>
                      <p>
                        Direct mail relay isn&apos;t active on this local preview — send your
                        prefilled brief immediately via WhatsApp or your Email app:
                      </p>
                      <div className="contact__fallback-btns">
                        <button type="button" onClick={() => openWhatsApp(true)}>
                          Open WhatsApp with Brief
                        </button>
                        <button type="button" onClick={openMailClient}>
                          Open Email App
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
