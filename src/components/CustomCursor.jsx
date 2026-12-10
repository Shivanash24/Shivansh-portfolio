import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [label, setLabel] = useState('')
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!isFinePointer || isReduced) return undefined

    document.body.classList.add('has-custom-cursor')

    let mouseX = -120
    let mouseY = -120
    let ringX = -120
    let ringY = -120
    let rafId = 0

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      setVisible(true)
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
      }

      const target = e.target instanceof Element ? e.target : null
      const labeledEl = target?.closest('[data-cursor-label]')
      const interactiveEl = target?.closest('a, button, input, select, textarea, [data-cursor-hover]')

      if (labeledEl) {
        setLabel(labeledEl.getAttribute('data-cursor-label') || '')
        setHovering(true)
      } else if (interactiveEl) {
        setLabel('')
        setHovering(true)
      } else {
        setLabel('')
        setHovering(false)
      }
    }

    const onLeave = () => setVisible(false)

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16
      ringY += (mouseY - ringY) * 0.16
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) translate(-50%, -50%)`
      }
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    rafId = requestAnimationFrame(tick)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className={`custom-cursor-dot${visible && !label ? ' visible' : ''}`}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className={`custom-cursor-ring${visible ? ' visible' : ''}${hovering ? ' is-hovering' : ''}${label ? ' has-label' : ''}`}
        aria-hidden="true"
      >
        {label}
      </div>
    </>
  )
}
