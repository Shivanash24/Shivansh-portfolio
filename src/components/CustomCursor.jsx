import { useEffect, useRef } from 'react'

/**
 * Zero-re-render custom pointer cursor with auto-sleeping rAF lerp loop.
 */
export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const hoverMq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!hoverMq.matches || isReduced) return undefined

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return undefined

    document.body.classList.add('has-custom-cursor')

    let mouseX = -120
    let mouseY = -120
    let ringX = -120
    let ringY = -120
    let rafId = 0
    let sleeping = true
    let currentLabel = ''
    let isVisible = false
    let isHovering = false

    const setClass = (el, cls, active) => {
      if (active) el.classList.add(cls)
      else el.classList.remove(cls)
    }

    const tick = () => {
      const dx = mouseX - ringX
      const dy = mouseY - ringY
      ringX += dx * 0.18
      ringY += dy * 0.18

      ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%)`

      if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15) {
        ringX = mouseX
        ringY = mouseY
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
        sleeping = true
        rafId = 0
        return
      }
      rafId = requestAnimationFrame(tick)
    }

    const wake = () => {
      if (sleeping) {
        sleeping = false
        rafId = requestAnimationFrame(tick)
      }
    }

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY

      if (!isVisible) {
        isVisible = true
        setClass(ring, 'visible', true)
      }

      const target = e.target instanceof Element ? e.target : null
      const labeledEl = target?.closest('[data-cursor-label]')
      const nextLabel = labeledEl ? labeledEl.getAttribute('data-cursor-label') || '' : ''
      const nextHover = Boolean(
        nextLabel || target?.closest('a, button, input, select, textarea, [data-cursor-hover]')
      )

      if (nextLabel !== currentLabel) {
        currentLabel = nextLabel
        ring.textContent = nextLabel
        setClass(ring, 'has-label', Boolean(nextLabel))
      }

      setClass(dot, 'visible', !nextLabel)
      if (!nextLabel) {
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
      }

      if (nextHover !== isHovering) {
        isHovering = nextHover
        setClass(ring, 'is-hovering', nextHover)
      }

      wake()
    }

    const clearLabelState = () => {
      if (currentLabel) {
        currentLabel = ''
        ring.textContent = ''
        setClass(ring, 'has-label', false)
      }
      if (isHovering) {
        isHovering = false
        setClass(ring, 'is-hovering', false)
      }
    }

    const onLeave = () => {
      isVisible = false
      clearLabelState()
      setClass(dot, 'visible', false)
      setClass(ring, 'visible', false)
    }

    const onVis = () => {
      if (document.visibilityState === 'hidden' && rafId) {
        cancelAnimationFrame(rafId)
        rafId = 0
        sleeping = true
      }
    }

    const onHashOrPointerDown = () => {
      clearLabelState()
    }

    const onMqChange = (e) => {
      if (!e.matches) {
        onLeave()
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('touchstart', onLeave, { passive: true })
    window.addEventListener('pointerdown', onHashOrPointerDown, { passive: true })
    window.addEventListener('click', onHashOrPointerDown, { passive: true })
    window.addEventListener('hashchange', onHashOrPointerDown)
    window.addEventListener('popstate', onHashOrPointerDown)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('visibilitychange', onVis)
    hoverMq.addEventListener?.('change', onMqChange)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('touchstart', onLeave)
      window.removeEventListener('pointerdown', onHashOrPointerDown)
      window.removeEventListener('click', onHashOrPointerDown)
      window.removeEventListener('hashchange', onHashOrPointerDown)
      window.removeEventListener('popstate', onHashOrPointerDown)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('visibilitychange', onVis)
      hoverMq.removeEventListener?.('change', onMqChange)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
    </>
  )
}
