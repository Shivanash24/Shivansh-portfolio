import { lazy, Suspense, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import { DOORS, SITE_META } from '../data/portfolioData'
import useReducedMotionPref from '../hooks/useReducedMotionPref'
import { studioAudio } from '../utils/studioAudio'
import './DoorHallway.css'

const HallwayAtmosphere3D = lazy(() => import('./HallwayAtmosphere3D'))

export default function DoorHallway({
  onEnterDoor,
  soundEnabled,
  onToggleSound,
}) {
  const reduced = useReducedMotionPref()
  const [hoveredDoor, setHoveredDoor] = useState(null)
  const [openingDoor, setOpeningDoor] = useState(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const handleOpen = (doorId) => {
    if (openingDoor) return
    setOpeningDoor(doorId)
    studioAudio.playDoorOpen()

    const delay = reduced ? 160 : 920
    setTimeout(() => {
      onEnterDoor(doorId)
    }, delay)
  }

  return (
    <section
      className={`hallway${openingDoor ? ' is-entering' : ''}`}
      aria-label="Entrance Hallway — Choose a door"
    >
      {/* Ambient 3D Particles & Camera Drift */}
      <Suspense fallback={null}>
        <HallwayAtmosphere3D reduced={reduced} isMobile={isMobile} />
      </Suspense>

      {/* Architectural Perspective Floor & Lighting Fog */}
      <div className="hallway__ceiling-glow" aria-hidden="true" />
      <div className="hallway__floor" aria-hidden="true">
        <div className="hallway__floor-grid" />
      </div>
      <div className="hallway__vignette" aria-hidden="true" />

      {/* Top Studio Bar */}
      <header className="hallway__topbar">
        <div className="hallway__brand">
          <span className="hallway__brand-dot" aria-hidden="true" />
          <span className="hallway__brand-name">{SITE_META.owner}</span>
          <span className="hallway__brand-sep" aria-hidden="true">/</span>
          <span className="hallway__brand-studio">{SITE_META.brand}</span>
        </div>

        <button
          type="button"
          className="hallway__sound-btn"
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Mute ambient sound effects' : 'Enable subtle sound effects'}
        >
          {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
        </button>
      </header>

      {/* Center Architectural Stage */}
      <div className="hallway__stage">
        <motion.div
          className="hallway__intro"
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="hallway__concept">BEYOND THE SCREEN — ENTER MY CREATIVE WORLD</p>
          <h1 className="hallway__title">STEP INTO MY WORLD</h1>
          <p className="hallway__subtitle">
            Four doors. Four experiences. One creative mind.
          </p>
        </motion.div>

        {/* Four 3D Architectural Doors */}
        <div className="doors-gallery" role="navigation" aria-label="Portfolio sections">
          {DOORS.map((door, idx) => {
            const isHovered = hoveredDoor === door.id
            const isOpening = openingDoor === door.id
            const isReceding = openingDoor && openingDoor !== door.id

            return (
              <motion.button
                key={door.id}
                type="button"
                className={`door-bay door-bay--${door.motif}${isHovered ? ' is-hovered' : ''}${isOpening ? ' is-opening' : ''}${isReceding ? ' is-receding' : ''}`}
                data-cursor-label="CLICK TO OPEN"
                onMouseEnter={() => {
                  setHoveredDoor(door.id)
                  studioAudio.playDoorHover()
                }}
                onMouseLeave={() => setHoveredDoor(null)}
                onFocus={() => setHoveredDoor(door.id)}
                onBlur={() => setHoveredDoor(null)}
                onClick={() => handleOpen(door.id)}
                aria-label={`${door.doorLabel}: ${door.subtitle}. Click to open.`}
                initial={reduced ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.12 + idx * 0.09, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Architectural Outer Frame & Jamb */}
                <div className="door-frame">
                  <div className="door-frame__lintel" aria-hidden="true">
                    <span className="door-frame__roman">{door.roman}</span>
                  </div>

                  {/* Interior Threshold Light (revealed when door swings open) */}
                  <div className="door-cavity" aria-hidden="true">
                    <div className="door-cavity__glow" />
                    <span className="door-cavity__hint">ENTERING {door.num}</span>
                  </div>

                  {/* Physical Hinged 3D Door Slab */}
                  <div className="door-slab" aria-hidden="true">
                    <div className="door-slab__face">
                      {/* Motif Architecture */}
                      <div className="door-slab__ornament">
                        <span className="door-slab__crest">{door.roman}</span>
                        <div className="door-slab__pattern" />
                      </div>

                      {/* Champagne Metallic Handle */}
                      <div className="door-slab__handle">
                        <span className="door-slab__handle-plate" />
                        <span className="door-slab__handle-bar" />
                      </div>

                      {/* Subtle Surface Sheen */}
                      <div className="door-slab__sheen" />
                    </div>

                    {/* 3D Thickness Edge */}
                    <div className="door-slab__edge" />
                  </div>
                </div>

                {/* Door Plaque & Caption */}
                <div className="door-caption">
                  <span className="door-caption__code">{door.doorLabel}</span>
                  <strong className="door-caption__title">{door.title}</strong>
                  <span className="door-caption__sub">{door.subtitle}</span>
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* Bottom Instruction */}
        <motion.div
          className="hallway__footer-hint"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <span className="hallway__hint-line" aria-hidden="true" />
          <p>Choose a door to explore.</p>
          <span className="hallway__hint-line" aria-hidden="true" />
        </motion.div>
      </div>

      {/* Warm Champagne Bloom Veil During Door Entry */}
      <div className={`hallway__light-transition${openingDoor ? ' is-active' : ''}`} aria-hidden="true" />
    </section>
  )
}
