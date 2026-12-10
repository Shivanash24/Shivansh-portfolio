import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { SITE_META } from '../data/portfolioData'
import './TerminalModal.css'

const COMMANDS = {
  help: 'Commands: about · skills · projects · experience · contact · clear',
  about:
    'Shivansh Pareek — BCA Graduate (2024), Full Stack Web Developer, Shopify Developer & Creative UI/UX Designer.',
  skills:
    'Frontend: React.js, Next.js, Remix, Tailwind CSS, Polaris | Backend: Node.js, Express, MongoDB, Prisma | Shopify: Liquid, CLI, Theme 2.0, Apps',
  projects:
    '1. HostVault (hostvault.online)\n2. Wokl Music Studio (wokl-studios.vercel.app)\n3. Studio Himmat (studiohimmat.com)\n4. ShopFrame — Navbar Builder Pro\n5. Leheriya Exports\n6. React Employee Management System',
  experience:
    '• Full Stack Web Developer — Freelance / Shivansh Web Studios (2023–Present)\n• Shopify App & Theme Developer — Shopify Partner (2022–Present)\n• Frontend & E-Commerce Developer — Studio Himmat (2022–2023)\n• BCA Graduate (2024) — Java, UI/UX & Graphic Design Foundations',
  contact: `Email: ${SITE_META.email} | WhatsApp: ${SITE_META.whatsappDisplay} | GitHub: ${SITE_META.github}`,
}

export default function TerminalModal({ open, onClose }) {
  const [history, setHistory] = useState([
    { type: 'output', text: 'Shivansh Web Studios // Interactive CLI v3.0' },
    { type: 'output', text: 'Type "help" to inspect available commands.' },
  ])
  const [input, setInput] = useState('')
  const inputRef = useRef(null)
  const endRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    setTimeout(() => inputRef.current?.focus(), 80)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [history])

  const handleKeyDown = (e) => {
    if (e.key !== 'Enter') return
    const cmd = input.trim().toLowerCase()
    setInput('')

    if (cmd === 'clear') {
      setHistory([])
      return
    }

    const next = [...history, { type: 'input', text: input }]
    if (COMMANDS[cmd]) {
      next.push({ type: 'output', text: COMMANDS[cmd] })
    } else if (cmd) {
      next.push({ type: 'error', text: `Unknown command "${cmd}". Try "help".` })
    }
    setHistory(next)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cli-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Studio Terminal"
        >
          <motion.div
            className="cli-window"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => {
              e.stopPropagation()
              inputRef.current?.focus()
            }}
          >
            <div className="cli-window__bar">
              <div className="cli-window__dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="cli-window__title">visitor@shivansh-studio: ~</span>
              <button type="button" className="cli-window__close" onClick={onClose} aria-label="Close terminal">
                <X size={16} />
              </button>
            </div>

            <div className="cli-window__body">
              {history.map((line, i) => (
                <div key={i} className={`cli-line cli-line--${line.type}`}>
                  {line.type === 'input' && <span className="cli-prompt">❯ </span>}
                  <span>{line.text}</span>
                </div>
              ))}
              <div className="cli-input-row">
                <span className="cli-prompt">❯ </span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="type a command..."
                  autoComplete="off"
                  spellCheck="false"
                  aria-label="Terminal command input"
                />
              </div>
              <div ref={endRef} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
