import { useEffect, useRef, useState } from 'react'

/**
 * Observes a DOM container so off-screen 3D canvases pause their frameloop automatically.
 */
export default function useViewportActive(rootMargin = '120px') {
  const ref = useRef(null)
  const [active, setActive] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting)
      },
      { rootMargin, threshold: 0.01 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [rootMargin])

  return [ref, active]
}
