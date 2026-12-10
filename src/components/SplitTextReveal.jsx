import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import useReducedMotionPref from '../hooks/useReducedMotionPref'

/**
 * Word-based editorial heading reveal with smooth vertical mask clip.
 * Uses useInView on the un-translated heading container so programmatic anchor jumps always reveal reliably.
 */
export default function SplitTextReveal({
  text,
  as = 'h2',
  className = '',
  accentWords = [],
  delay = 0,
  immediate = false,
}) {
  const reduced = useReducedMotionPref()
  const headingRef = useRef(null)
  const inView = useInView(headingRef, { once: true, amount: 0.01 })
  const words = text.split(' ')
  const Tag = as
  const shouldShow = immediate || inView

  if (reduced) {
    return (
      <Tag className={className} ref={headingRef}>
        {words.map((word, idx) => {
          const clean = word.replace(/[.,!?]/g, '')
          const isAccent = accentWords.includes(clean)
          return (
            <span key={idx} className={isAccent ? 'accent-word' : undefined}>
              {word}
              {idx < words.length - 1 ? ' ' : ''}
            </span>
          )
        })}
      </Tag>
    )
  }

  return (
    <Tag className={className} ref={headingRef}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?]/g, '')
        const isAccent = accentWords.includes(clean)

        return (
          <span
            key={idx}
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              verticalAlign: 'bottom',
              paddingBottom: '0.06em',
              marginBottom: '-0.06em',
              marginRight: idx < words.length - 1 ? '0.26em' : 0,
            }}
          >
            <motion.span
              style={{ display: 'inline-block' }}
              className={isAccent ? 'accent-word' : undefined}
              initial={{ y: '100%', opacity: 0 }}
              animate={shouldShow ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
              transition={{
                duration: 0.48,
                delay: delay + idx * 0.03,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        )
      })}
    </Tag>
  )
}
