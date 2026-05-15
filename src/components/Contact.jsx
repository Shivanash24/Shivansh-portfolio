import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import './Contact.css'

// Replace these with your actual EmailJS credentials
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'
const WHATSAPP_NUMBER = '918619286709'

export default function Contact() {
  const formRef = useRef(null)
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors,   setErrors]   = useState({})
  const [status,   setStatus]   = useState('idle')
  const [copied,   setCopied]   = useState(false)

  const validate = () => {
    const errs = {}
    if (!formData.name.trim())    errs.name = 'Name is required.'
    if (!formData.email.trim())   errs.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errs.email = 'Enter a valid email.'
    if (!formData.message.trim() || formData.message.trim().length < 10)
      errs.message = 'Message must be at least 10 characters.'
    return errs
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setStatus('loading')
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY)
      setStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  const handleWhatsApp = () => {
    const text = encodeURIComponent(`Hi Shivansh! I saw your portfolio and would love to connect. ${formData.name ? 'I\'m ' + formData.name + ' and I\'m' : 'I\'m'} interested in discussing a project.`)
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('shivanshpareek3@gmail.com')
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="contact__orb contact__orb--1" aria-hidden="true" />
      <div className="contact__orb contact__orb--2" aria-hidden="true" />

      <div className="container">
        <motion.div 
          className="contact__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title">
            Let's Build Something <span className="gradient-text">Amazing</span>
          </h2>
          <p className="section-subtitle">
            Have a project in mind? I'm available for freelance work, Shopify development, and full-stack projects.
          </p>
        </motion.div>

        <div className="contact__grid">
          {/* Info panel */}
          <motion.div 
            className="contact__info"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="glass-card contact__info-card">
              <h3 className="contact__info-title">Contact Info</h3>

              <div className="contact__info-items">
                {/* Email */}
                <button className="contact__info-item" onClick={copyEmail} title="Click to copy">
                  <div className="contact__info-icon">
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div>
                    <p className="contact__info-label">Email</p>
                    <p className="contact__info-value">shivanshpareek3@gmail.com</p>
                  </div>
                  <span className="contact__copy-indicator">{copied ? '✓ Copied!' : 'Copy'}</span>
                </button>

                {/* WhatsApp */}
                <button className="contact__info-item" onClick={handleWhatsApp}>
                  <div className="contact__info-icon contact__info-icon--green">
                    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                      <path d="M12.004 2C6.478 2 2 6.478 2 12.004c0 1.792.474 3.555 1.372 5.1L2 22l4.938-1.355A10.005 10.005 0 0 0 12.004 22C17.53 22 22 17.528 22 12.004S17.53 2 12.004 2zm0 18.191a8.18 8.18 0 0 1-4.16-1.132l-.299-.178-3.089.849.841-3.062-.194-.311A8.19 8.19 0 0 1 3.813 12.004c0-4.52 3.675-8.194 8.191-8.194 4.517 0 8.191 3.674 8.191 8.194 0 4.517-3.674 8.191-8.191 8.191z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="contact__info-label">WhatsApp</p>
                    <p className="contact__info-value">+91 86192 86709</p>
                  </div>
                </button>

                {/* Response time */}
                <div className="contact__info-item contact__info-item--static">
                  <div className="contact__info-icon">
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>
                    </svg>
                  </div>
                  <div>
                    <p className="contact__info-label">Response Time</p>
                    <p className="contact__info-value">Within 24 hours</p>
                  </div>
                </div>
              </div>

              <div className="contact__availability">
                <div className="contact__avail-dot" />
                <span>Currently available for new projects</span>
              </div>
            </div>

            {/* Quick connect terminal */}
            <div className="terminal contact__terminal">
              <div className="terminal__bar">
                <div className="terminal__dot terminal__dot--red" />
                <div className="terminal__dot terminal__dot--yellow" />
                <div className="terminal__dot terminal__dot--green" />
                <span className="terminal__title">quick-connect.sh</span>
              </div>
              <div className="terminal__line"><span className="terminal__prompt">❯ </span><span className="terminal__cmd">ping shivansh</span></div>
              <div className="terminal__line"><span className="terminal__success">✓ Developer is online and available</span></div>
              <div className="terminal__line"><span className="terminal__prompt">❯ </span><span className="terminal__cmd">status --work</span></div>
              <div className="terminal__line" style={{ color: 'var(--accent-green)' }}>Open to: Freelance / Contract / Full-time</div>
              <div className="terminal__line"><span className="terminal__prompt">❯ </span><span className="terminal__cursor" /></div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            className="contact__form-wrap"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {status === 'success' ? (
              <div className="glass-card contact__success">
                <div className="contact__success-icon">🚀</div>
                <h3>Message Sent!</h3>
                <p>Thanks for reaching out, {formData.name || 'friend'}! I'll get back to you within 24 hours.</p>
                <button className="btn-primary" onClick={() => setStatus('idle')}>Send Another</button>
              </div>
            ) : (
              <form ref={formRef} className="glass-card contact__form" onSubmit={handleSubmit} noValidate>
                <h3 className="contact__form-title">Send a Message</h3>

                <div className="contact__form-row">
                  {/* Name */}
                  <div className={`contact__field${errors.name ? ' contact__field--error' : ''}`}>
                    <label htmlFor="contact-name" className="contact__label">Full Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="from_name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={e => handleChange({ target: { name: 'name', value: e.target.value } })}
                      className="contact__input"
                      autoComplete="name"
                      required
                    />
                    {errors.name && <p className="contact__error" role="alert">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div className={`contact__field${errors.email ? ' contact__field--error' : ''}`}>
                    <label htmlFor="contact-email" className="contact__label">Email Address *</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="from_email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={e => handleChange({ target: { name: 'email', value: e.target.value } })}
                      className="contact__input"
                      autoComplete="email"
                      required
                    />
                    {errors.email && <p className="contact__error" role="alert">{errors.email}</p>}
                  </div>
                </div>

                {/* Subject */}
                <div className="contact__field">
                  <label htmlFor="contact-subject" className="contact__label">Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    placeholder="Project inquiry, collaboration..."
                    value={formData.subject}
                    onChange={e => handleChange({ target: { name: 'subject', value: e.target.value } })}
                    className="contact__input"
                  />
                </div>

                {/* Message */}
                <div className={`contact__field${errors.message ? ' contact__field--error' : ''}`}>
                  <label htmlFor="contact-message" className="contact__label">Message *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project, timeline, and budget..."
                    value={formData.message}
                    onChange={e => handleChange({ target: { name: 'message', value: e.target.value } })}
                    className="contact__input contact__textarea"
                    required
                  />
                  {errors.message && <p className="contact__error" role="alert">{errors.message}</p>}
                </div>

                <div className="contact__form-actions">
                  <button type="submit" className="btn-primary contact__submit" disabled={status === 'loading'}>
                    {status === 'loading' ? (
                      <><span className="contact__spinner" aria-hidden="true" />Sending...</>
                    ) : (
                      <><svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>Send Message</>
                    )}
                  </button>
                  <button type="button" className="btn-secondary" onClick={handleWhatsApp}>
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12.004 2C6.478 2 2 6.478 2 12.004c0 1.792.474 3.555 1.372 5.1L2 22l4.938-1.355A10.005 10.005 0 0 0 12.004 22C17.53 22 22 17.528 22 12.004S17.53 2 12.004 2zm0 18.191a8.18 8.18 0 0 1-4.16-1.132l-.299-.178-3.089.849.841-3.062-.194-.311A8.19 8.19 0 0 1 3.813 12.004c0-4.52 3.675-8.194 8.191-8.194 4.517 0 8.191 3.674 8.191 8.194 0 4.517-3.674 8.191-8.191 8.191z"/></svg>
                    WhatsApp
                  </button>
                </div>

                {status === 'error' && (
                  <p className="contact__send-error" role="alert">
                    ⚠️ Something went wrong. Please try via WhatsApp or email directly.
                  </p>
                )}

                <input type="hidden" name="to_name" value="Shivansh" />
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}