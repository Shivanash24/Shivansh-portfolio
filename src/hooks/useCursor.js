import { useEffect, useRef } from 'react'

export default function useCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mouseX = 0, mouseY = 0
    let ringX = 0, ringY = 0
    let animId

    const moveCursor = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
    }

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.25
      ringY += (mouseY - ringY) * 0.25
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      animId = requestAnimationFrame(animateRing)
    }

    const onMouseEnterLink = () => ring.classList.add('hovered')
    const onMouseLeaveLink = () => ring.classList.remove('hovered')

    document.addEventListener('mousemove', moveCursor)
    animId = requestAnimationFrame(animateRing)

    const interactives = document.querySelectorAll('a, button, [data-cursor-hover]')
    interactives.forEach(el => {
      el.addEventListener('mouseenter', onMouseEnterLink)
      el.addEventListener('mouseleave', onMouseLeaveLink)
    })

    return () => {
      document.removeEventListener('mousemove', moveCursor)
      cancelAnimationFrame(animId)
    }
  }, [])

  return { dotRef, ringRef }
}
