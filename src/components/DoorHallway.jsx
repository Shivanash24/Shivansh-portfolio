import { lazy, Suspense, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Terminal, Volume2, VolumeX } from 'lucide-react'
import { DOORS, SITE_META } from '../data/portfolioData'
import useReducedMotionPref from '../hooks/useReducedMotionPref'
import { studioAudio } from '../utils/studioAudio'
import { RoleTypeCycler, ScrambleText } from './ScrambleText'
import './DoorHallway.css'

const DOOR_MODULES = {
  about: 'about.tsx',
  work: 'exhibits.json',
  services: 'studio.config',
  contact: 'dispatch.api',
}

const DEVELOPER_ROLES = [
  'Full Stack Web Developer',
  'Shopify App & Theme Architect',
  'React & Next.js Engineer',
  'Creative UI / 3D Developer',
]

const HallwayAtmosphere3D = lazy(() => import('./HallwayAtmosphere3D'))

export default function DoorHallway({
  onEnterDoor,
  onPrefetchDoor,
  soundEnabled,
  onToggleSound,
  onOpenTerminal,
}) {
  const reduced = useReducedMotionPref()
  const [hoveredDoor, setHoveredDoor] = useState(null)
  const [openingDoor, setOpeningDoor] = useState(null)
  const timerRef = useRef(0)

  const handleOpen = (doorId) => {
    if (openingDoor) return
    onPrefetchDoor?.(doorId)
    setOpeningDoor(doorId)
    studioAudio.playDoorOpen()

    const delay = reduced ? 140 : 820
    clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      onEnterDoor(doorId)
    }, delay)
  }

  return (
    <section
      className={`hallway${openingDoor ? ' is-entering' : ''}`}
      aria-label="Entrance Hallway — Choose a door"
    >
      {/* Lightweight 3D Atmospheric Particle Field */}
      <Suspense fallback={null}>
        <HallwayAtmosphere3D reduced={reduced} paused={Boolean(openingDoor)} />
      </Suspense>

      {/* Architectural Perspective Floor & Pre-Feathered Lighting */}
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
          <span className="hallway__dev-status" aria-hidden="true">
            ~/shivansh.dev $ status --available
          </span>
        </div>

        <div className="hallway__actions">
          {onOpenTerminal && (
            <button
              type="button"
              className="hallway__sound-btn"
              onClick={onOpenTerminal}
              aria-label="Open interactive developer terminal"
            >
              <Terminal size={14} />
              <span>CLI</span>
            </button>
          )}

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
        </div>
      </header>

      {/* Center Architectural Stage */}
      <div className="hallway__stage">
        <motion.div
          className="hallway__intro"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="hallway__concept">
            <ScrambleText text="BEYOND THE SCREEN — ENTER MY CREATIVE WORLD" />
          </p>
          <h1 className="hallway__title">STEP INTO MY WORLD</h1>
          <p className="hallway__subtitle">
            Four doors. Four experiences. One creative mind.
          </p>
          <RoleTypeCycler roles={DEVELOPER_ROLES} />
        </motion.div>

        {/* Four 3D Architectural Doors */}
        <div className="doors-gallery" role="navigation" aria-label="Portfolio rooms">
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
                  onPrefetchDoor?.(door.id)
                  studioAudio.playDoorHover()
                }}
                onMouseLeave={() => setHoveredDoor(null)}
                onFocus={() => {
                  setHoveredDoor(door.id)
                  onPrefetchDoor?.(door.id)
                }}
                onBlur={() => setHoveredDoor(null)}
                onClick={() => handleOpen(door.id)}
                aria-label={`${door.doorLabel}: ${door.roomName}. Click to open.`}
                initial={reduced ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 + idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="door-frame">
                  <div className="door-frame__lintel" aria-hidden="true">
                    <span className="door-frame__roman">{door.roman}</span>
                  </div>

                  {/* Interior Threshold Light */}
                  <div className="door-cavity" aria-hidden="true">
                    <div className="door-cavity__glow" />
                    <span className="door-cavity__hint">ENTERING {door.num}</span>
                  </div>

                  {/* Physical Hinged 3D Door Slab */}
                  <div className="door-slab" aria-hidden="true">
                    <div className="door-slab__face">
                      <div className="door-slab__ornament">
                        <span className="door-slab__crest">{door.roman}</span>
                        <div className="door-slab__pattern" />
                        <span className="door-slab__module">{DOOR_MODULES[door.id]}</span>
                      </div>

                      <div className="door-slab__handle">
                        <span className="door-slab__handle-plate" />
                        <span className="door-slab__handle-bar" />
                      </div>

                      <div className="door-slab__sheen" />
                    </div>
                    <div className="door-slab__edge" />
                  </div>
                </div>

                <div className="door-caption">
                  <span className="door-caption__code">{door.doorLabel}</span>
                  <strong className="door-caption__title">{door.title}</strong>
                  <span className="door-caption__sub">{door.subtitle}</span>
                </div>
              </motion.button>
            )
          })}
        </div>

        <motion.div
          className="hallway__footer-hint"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          <span className="hallway__hint-line" aria-hidden="true" />
          <p>Choose a door to explore.</p>
          <span className="hallway__hint-line" aria-hidden="true" />
        </motion.div>
      </div>

      {/* Warm Champagne Threshold Transition Veil */}
      <div className={`hallway__light-transition${openingDoor ? ' is-active' : ''}`} aria-hidden="true" />
    </section>
  )
}
