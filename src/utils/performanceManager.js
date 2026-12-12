import { useEffect, useState } from 'react'

/**
 * Computes conservative rendering budgets based on device hardware,
 * viewport size, and reduced-motion preference so 60fps stays realistic.
 */
export function getPerformanceProfile() {
  if (typeof window === 'undefined') {
    return {
      isMobile: false,
      isLowPower: false,
      dpr: [1, 1.5],
      particleScale: 1,
      allowHeavyMotion: true,
    }
  }

  const isMobile = window.innerWidth < 768
  const isTablet = window.innerWidth >= 768 && window.innerWidth < 1080
  const cores = navigator.hardwareConcurrency || 4
  const memory = navigator.deviceMemory || 4
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false
  const isLowPower = reduced || cores <= 4 || memory <= 4

  return {
    isMobile,
    isTablet,
    isLowPower,
    dpr: isMobile ? [1, 1.2] : isLowPower ? [1, 1.35] : [1, 1.6],
    particleScale: isMobile ? 0.35 : isTablet ? 0.65 : isLowPower ? 0.6 : 1,
    allowHeavyMotion: !reduced && !isMobile,
  }
}

export function usePerformanceProfile() {
  const [profile, setProfile] = useState(getPerformanceProfile)

  useEffect(() => {
    let timer = 0
    const onResize = () => {
      clearTimeout(timer)
      timer = window.setTimeout(() => {
        setProfile(getPerformanceProfile())
      }, 180)
    }
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return profile
}

export function useTabVisible() {
  const [visible, setVisible] = useState(() =>
    typeof document === 'undefined' ? true : document.visibilityState !== 'hidden'
  )

  useEffect(() => {
    const onChange = () => setVisible(document.visibilityState !== 'hidden')
    document.addEventListener('visibilitychange', onChange)
    return () => document.removeEventListener('visibilitychange', onChange)
  }, [])

  return visible
}
