import { useRef, useState } from 'react'

/**
 * Magnetic interactive wrapper for primary CTAs and icon buttons.
 * Gracefully degrades to normal static element on touch devices or reduced motion.
 */
export default function MagneticButton({
  as = 'button',
  children,
  className = '',
  strength = 0.28,
  onClick,
  ...props
}) {
  const ref = useRef(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    setOffset({ x: relX * strength, y: relY * strength })
  }

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 })
  }

  const Tag = as

  return (
    <Tag
      ref={ref}
      className={className}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x.toFixed(2)}px, ${offset.y.toFixed(2)}px, 0)`,
        transition: offset.x === 0 && offset.y === 0
          ? 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)'
          : 'transform 0.12s ease-out',
      }}
      {...props}
    >
      {children}
    </Tag>
  )
}
