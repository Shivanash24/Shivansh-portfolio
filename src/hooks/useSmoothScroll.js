import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Keeps GSAP ScrollTrigger synchronized with native browser compositor scrolling
 * (zero JS wheel-hijacking lag or idle ticker loops).
 */
export default function useSmoothScroll(disabled = false) {
  useEffect(() => {
    if (disabled) return undefined

    const handleAnchorClick = (e) => {
      const target = e.target.closest('a[href^="#"]')
      if (!target) return
      const href = target.getAttribute('href')
      if (!href || href === '#' || href.startsWith('#/')) return
      const el = document.querySelector(href)
      if (el) {
        e.preventDefault()
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }

    document.addEventListener('click', handleAnchorClick)
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())

    return () => {
      cancelAnimationFrame(id)
      document.removeEventListener('click', handleAnchorClick)
    }
  }, [disabled])
}
