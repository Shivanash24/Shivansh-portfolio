import { useRef, useState } from 'react'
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
import emailjs from '@emailjs/browser'
import { SERVICES_LIST, SITE_META } from '../data/portfolioData'
import useReducedMotionPref from '../hooks/useReducedMotionPref'
import LoungeScene3D from './LoungeScene3D'
import SplitTextReveal from './SplitTextReveal'
import MagneticButton from './MagneticButton'
import { ScrambleText } from './ScrambleText'
import './ContactRoom.css'

// Replace with your live EmailJS credentials when deploying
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

export default function ContactRoom({ preselectedService = '', onServiceChange }) {
  const reduced = useReducedMotionPref()
  const formRef = useRef(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: 'Prefer not to specify',
    message: '',
  })
  const projectType = preselectedService || 'Full Stack Web Development'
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

  const buildSummary = () =>
    `Hi Shivansh! I'm ${formData.name || 'interested in working together'}.\n\nProject Type: ${projectType}\nBudget: ${formData.budget}\nEmail: ${formData.email}\n\nDetails:\n${formData.message}`

  const openWhatsApp = (withBrief = false) => {
    const text = withBrief
      ? buildSummary()
      : `Hi Shivansh! I visited your portfolio and would love to discuss a ${projectType} project.`
    window.open(
      `https://wa.me/${SITE_META.whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  const openMailClient = () => {
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${projectType} — ${formData.name}`)
    const body = encodeURIComponent(buildSummary())
    window.location.href = `mailto:${SITE_META.email}?subject=${subject}&body=${body}`
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    const isPlaceholder =
      EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID' ||
      EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID' ||
      EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY'

    setStatus('loading')

    if (isPlaceholder) {
      setTimeout(() => setStatus('fallback'), 300)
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
      setFormData({ name: '', email: '', budget: 'Prefer not to specify', message: '' })
      onServiceChange?.('Full Stack Web Development')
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
    <div className="contact-room">
      <LoungeScene3D reduced={reduced} />

      <section className="room-section contact-room__section">
        <div className="container">
          <div className="contact-room__head">
            <div className="lux-eyebrow">
              <span className="lux-eyebrow__line" />
              <ScrambleText text="ROOM 04 // dispatch.endpoint.ts" />
            </div>

            <SplitTextReveal
              as="h1"
              text="LET'S BUILD SOMETHING EXTRAORDINARY."
              accentWords={['EXTRAORDINARY']}
              className="lux-display contact-room__title"
              immediate
            />

            <p className="lux-lead">
              Have an idea, a project or an opportunity? Let&apos;s turn it into something
              meaningful.
            </p>
          </div>

          <div className="contact-room__grid">
            <motion.div
              className="contact-room__panel velvet-card"
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div className="contact-room__avail">
                <span className="contact-room__avail-dot" />
                <span>{SITE_META.availability} · {SITE_META.location}</span>
              </div>

              <h2>Direct Correspondence</h2>
              <p className="contact-room__panel-desc">
                Reach out directly via email or WhatsApp, or share your brief using the lounge
                inquiry form.
              </p>

              <div className="contact-room__channels">
                <button type="button" className="contact-channel" onClick={copyEmail}>
                  <span className="contact-channel__icon">
                    <Mail size={17} />
                  </span>
                  <div className="contact-channel__meta">
                    <span>Email</span>
                    <strong>{SITE_META.email}</strong>
                  </div>
                  <span className="contact-channel__action">
                    {copied ? <><Check size={13} /> Copied</> : <><Copy size={13} /> Copy</>}
                  </span>
                </button>

                <button
                  type="button"
                  className="contact-channel"
                  onClick={() => openWhatsApp(false)}
                >
                  <span className="contact-channel__icon">
                    <MessageCircle size={17} />
                  </span>
                  <div className="contact-channel__meta">
                    <span>WhatsApp</span>
                    <strong>{SITE_META.whatsappDisplay}</strong>
                  </div>
                  <span className="contact-channel__action">
                    Chat <ArrowUpRight size={13} />
                  </span>
                </button>
              </div>

              <div className="contact-room__socials">
                <span>Profiles</span>
                <div>
                  <a href={SITE_META.github} target="_blank" rel="noopener noreferrer">
                    GitHub <ArrowUpRight size={13} />
                  </a>
                  <a href={SITE_META.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn <ArrowUpRight size={13} />
                  </a>
                  <a href={`mailto:${SITE_META.email}`}>
                    Mailto <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              {status === 'success' ? (
                <div className="contact-room__success velvet-card">
                  <span className="contact-room__success-icon">
                    <Sparkles size={22} />
                  </span>
                  <h2>Message Received</h2>
                  <p>Thank you for reaching out. Expect a thoughtful response within 24 hours.</p>
                  <button type="button" className="btn-champagne" onClick={() => setStatus('idle')}>
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form
                  ref={formRef}
                  className="contact-room__form velvet-card"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <div className="contact-room__row">
                    <div className={`contact-field${errors.name ? ' has-error' : ''}`}>
                      <label htmlFor="contact-name">Your Name *</label>
                      <input
                        id="contact-name"
                        type="text"
                        name="from_name"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => handleField('name', e.target.value)}
                        autoComplete="name"
                        required
                      />
                      {errors.name && <span className="contact-field__err" role="alert">{errors.name}</span>}
                    </div>

                    <div className={`contact-field${errors.email ? ' has-error' : ''}`}>
                      <label htmlFor="contact-email">Email Address *</label>
                      <input
                        id="contact-email"
                        type="email"
                        name="from_email"
                        placeholder="you@domain.com"
                        value={formData.email}
                        onChange={(e) => handleField('email', e.target.value)}
                        autoComplete="email"
                        required
                      />
                      {errors.email && <span className="contact-field__err" role="alert">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="contact-room__row">
                    <div className="contact-field">
                      <label htmlFor="contact-type">Project Type</label>
                      <select
                        id="contact-type"
                        name="project_type"
                        value={projectType}
                        onChange={(e) => onServiceChange?.(e.target.value)}
                      >
                        {SERVICES_LIST.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Other / Custom Collaboration">Other / Custom Collaboration</option>
                      </select>
                    </div>

                    <div className="contact-field">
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

                  <div className={`contact-field${errors.message ? ' has-error' : ''}`}>
                    <label htmlFor="contact-message">Project Details *</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      placeholder="Share your vision, timeline, and goals..."
                      value={formData.message}
                      onChange={(e) => handleField('message', e.target.value)}
                      required
                    />
                    {errors.message && <span className="contact-field__err" role="alert">{errors.message}</span>}
                  </div>

                  <input type="hidden" name="subject" value={`${projectType} (${formData.budget})`} />
                  <input type="hidden" name="to_name" value="Shivansh" />

                  <div className="contact-dispatch-preview" aria-live="polite">
                    <span className="dispatch-method">POST /inquiry</span>
                    <span className="dispatch-payload">
                      service: &quot;{projectType}&quot; · budget: &quot;{formData.budget}&quot;
                    </span>
                    <span className={`dispatch-state${formData.name && formData.email && formData.message ? ' is-ready' : ''}`}>
                      {formData.name && formData.email && formData.message ? 'READY' : 'DRAFT'}
                    </span>
                  </div>

                  <div className="contact-room__actions">
                    <MagneticButton
                      as="button"
                      type="submit"
                      className="btn-champagne"
                      disabled={status === 'loading'}
                    >
                      <Send size={15} />
                      <span>{status === 'loading' ? 'Sending...' : 'Send Inquiry'}</span>
                    </MagneticButton>

                    <button
                      type="button"
                      className="btn-velvet"
                      onClick={() => openWhatsApp(true)}
                    >
                      <MessageCircle size={15} />
                      <span>WhatsApp Brief</span>
                    </button>
                  </div>

                  {status === 'fallback' && (
                    <div className="contact-room__fallback" role="status">
                      <AlertTriangle size={16} />
                      <div>
                        <p>
                          EmailJS keys are awaiting configuration — send your prefilled brief
                          immediately via WhatsApp or your Email app:
                        </p>
                        <div className="contact-room__fallback-btns">
                          <button type="button" onClick={() => openWhatsApp(true)}>
                            Open WhatsApp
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
    </div>
  )
}
