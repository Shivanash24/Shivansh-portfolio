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
      val += 14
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
    }, 45)

    return () => clearInterval(timer)
  }, [reduced, onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="studio-loader"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.95 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        >
          <div className="studio-loader__inner">
            <div className="studio-loader__brand">
              <span className="studio-loader__dot" />
              <span>SHIVANSH WEB STUDIOS</span>
            </div>
            <div className="studio-loader__counter">
              {String(progress).padStart(2, '0')}
            </div>
            <div className="studio-loader__bar">
              <div
                className="studio-loader__fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
