import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useReducedMotionPref from '../hooks/useReducedMotionPref'
import './Loader.css'

export default function Loader({ onComplete }) {
  const reduced = useReducedMotionPref()
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(!reduced)

  useEffect(() => {
    if (reduced) {
      onComplete?.()
      return undefined
    }

    let val = 0
    const timer = setInterval(() => {
      val += 16
      if (val >= 100) {
        val = 100
        setProgress(100)
        clearInterval(timer)
        setTimeout(() => {
          setVisible(false)
          setTimeout(() => onComplete?.(), 420)
        }, 160)
      } else {
        setProgress(val)
      }
    }, 40)

    return () => clearInterval(timer)
  }, [reduced, onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="lux-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        >
          <div className="lux-loader__inner">
            <span className="lux-loader__kicker">BEYOND THE SCREEN</span>
            <h2 className="lux-loader__name">Shivansh Pareek</h2>
            <div className="lux-loader__bar">
              <div className="lux-loader__fill" style={{ width: `${progress}%` }} />
            </div>
            <span className="lux-loader__pct">{String(progress).padStart(2, '0')}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
