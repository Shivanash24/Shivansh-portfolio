import { useEffect } from 'react'

export default function useScrollReveal(className = 'fade-in') {
  useEffect(() => {
    const reveal = () => {
      const elements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in')
      
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible')
              observer.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.05, rootMargin: '0px 0px -50px 0px' }
      )

      elements.forEach((el) => observer.observe(el))
      return observer
    }

    const obs = reveal()
    // Re-scan after a short delay to catch any components that mounted late
    const timer = setTimeout(reveal, 1000)

    return () => {
      obs.disconnect()
      clearTimeout(timer)
    }
  }, [])
}
