import { useEffect, useRef, useState } from 'react'
import useReducedMotionPref from '../hooks/useReducedMotionPref'

const GLYPHS = '01<>/{}_*#+$@'

/**
 * Lightweight developer cipher-decode reveal.
 * Runs once when mounted/visible and cleans up immediately (~360ms).
 */
export function ScrambleText({ text, trigger = 'mount', className = '' }) {
  const reduced = useReducedMotionPref()
  const [display, setDisplay] = useState(text)
  const elRef = useRef(null)
  const ranRef = useRef(false)

  useEffect(() => {
    if (reduced) return undefined

    let timer = 0
    let observer = null

    const runScramble = () => {
      if (ranRef.current) return
      ranRef.current = true
      let frame = 0
      const len = text.length
      const totalFrames = 9

      timer = window.setInterval(() => {
        frame += 1
        const revealCount = Math.floor((frame / totalFrames) * len)
        let out = ''
        for (let i = 0; i < len; i++) {
          const ch = text[i]
          if (ch === ' ' || i < revealCount) {
            out += ch
          } else {
            out += GLYPHS[(i * 7 + frame * 3) % GLYPHS.length]
          }
        }
        setDisplay(out)
        if (frame >= totalFrames) {
          clearInterval(timer)
          setDisplay(text)
        }
      }, 24)
    }

    if (trigger === 'view' && elRef.current && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            runScramble()
            observer?.disconnect()
          }
        },
        { threshold: 0.25 }
      )
      observer.observe(elRef.current)
    } else {
      runScramble()
    }

    return () => {
      clearInterval(timer)
      observer?.disconnect()
    }
  }, [text, trigger, reduced])

  return (
    <span ref={elRef} className={className}>
      {reduced ? text : display}
    </span>
  )
}

/**
 * Crisp developer role typewriter cycling widget with zero rAF overhead.
 */
export function RoleTypeCycler({ roles }) {
  const reduced = useReducedMotionPref()
  const [roleIdx, setRoleIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(() => (roles[0] ? roles[0].length : 0))
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduced || !roles.length) return undefined

    const current = roles[roleIdx] || ''
    let delay = deleting ? 28 : 55

    if (!deleting && charIdx === current.length) {
      delay = 1850
    } else if (deleting && charIdx === 0) {
      delay = 220
    }

    const id = window.setTimeout(() => {
      if (!deleting && charIdx === current.length) {
        setDeleting(true)
      } else if (deleting && charIdx > 0) {
        setCharIdx((c) => c - 1)
      } else if (deleting && charIdx === 0) {
        setDeleting(false)
        setRoleIdx((i) => (i + 1) % roles.length)
      } else {
        setCharIdx((c) => c + 1)
      }
    }, delay)

    return () => clearTimeout(id)
  }, [roles, roleIdx, charIdx, deleting, reduced])

  const activeText = reduced ? roles[0] || '' : (roles[roleIdx] || '').slice(0, charIdx)

  return (
    <span className="dev-role-cycler" aria-live="polite">
      <span className="dev-role-cycler__prompt">&gt;_</span>
      <span className="dev-role-cycler__text">{activeText}</span>
      <span className="dev-role-cycler__cursor" aria-hidden="true" />
    </span>
  )
}
