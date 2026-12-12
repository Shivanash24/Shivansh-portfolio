import { lazy, Suspense, useEffect, useRef, useState } from 'react'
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

const ROOM_SHORT = {
  about: 'LIBRARY',
  work: 'GALLERY',
  services: 'WORKSHOP',
  contact: 'LOUNGE',
}

const DEVELOPER_ROLES = [
  'Full Stack Web Developer',
  'Shopify App & Theme Architect',
  'React & Next.js Engineer',
  'Creative UI / 3D Developer',
]

const STACK_PILLS = ['React', 'Next.js', 'Node.js', 'Shopify Liquid', 'Three.js']

function DoorSchematic({ doorId }) {
  if (doorId === 'about') {
    return (
      <div className="door-schematic door-schematic--code" aria-hidden="true">
        <span>01 <em>const</em> dev = &quot;Shivansh&quot;;</span>
        <span>02 degree: &quot;BCA &apos;24&quot;;</span>
        <span>03 stack: [&quot;MERN&quot;, &quot;Next&quot;];</span>
        <span>04 ready: <b>true</b>;</span>
      </div>
    )
  }

  if (doorId === 'work') {
    return (
      <div className="door-schematic door-schematic--work" aria-hidden="true">
        <div className="door-mini-browser">
          <div className="door-mini-browser__top">
            <i /><i /><i />
            <span>200 OK</span>
          </div>
          <div className="door-mini-browser__grid">
            <span>HostVault</span>
            <span>Wokl</span>
            <span>Himmat</span>
            <span>ShopFrame</span>
          </div>
        </div>
      </div>
    )
  }

  if (doorId === 'services') {
    return (
      <div className="door-schematic door-schematic--services" aria-hidden="true">
        <div className="door-mini-node">UI / Theme</div>
        <div className="door-mini-pipe"><span /></div>
        <div className="door-mini-node">API / Logic</div>
        <div className="door-mini-pipe"><span /></div>
        <div className="door-mini-node">DB / Edge</div>
      </div>
    )
  }

  return (
    <div className="door-schematic door-schematic--contact" aria-hidden="true">
      <div className="door-radar">
        <span className="door-radar__ring door-radar__ring--a" />
        <span className="door-radar__ring door-radar__ring--b" />
        <span className="door-radar__core" />
      </div>
      <span className="door-radar__tag">POST /connect · 24h</span>
    </div>
  )
}

function DoorRoomInterior({ doorId, num }) {
  return (
    <div className={`door-room door-room--${doorId}`} aria-hidden="true">
      <div className="door-room__spotlight" />
      <div className="door-room__wall door-room__wall--left" />
      <div className="door-room__wall door-room__wall--right" />
      <div className="door-room__floor">
        <span className="door-room__runner" />
      </div>

      {/* Room-Specific Architectural Focal Point */}
      <div className="door-room__center">
        {doorId === 'about' && (
          <div className="mini-library">
            <span className="mini-library__orbit" />
            <span className="mini-library__core" />
          </div>
        )}
        {doorId === 'work' && (
          <div className="mini-gallery">
            <span className="mini-gallery__frame mini-gallery__frame--side" />
            <span className="mini-gallery__frame mini-gallery__frame--main" />
            <span className="mini-gallery__frame mini-gallery__frame--side" />
          </div>
        )}
        {doorId === 'services' && (
          <div className="mini-workshop">
            <span className="mini-workshop__ring" />
            <span className="mini-workshop__prism" />
          </div>
        )}
        {doorId === 'contact' && (
          <div className="mini-lounge">
            <span className="mini-lounge__arch" />
            <span className="mini-lounge__lamp" />
          </div>
        )}
      </div>

      <span className="door-room__label">
        {num} // {ROOM_SHORT[doorId]}
      </span>
    </div>
  )
}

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
  const stageRef = useRef(null)
  const timerRef = useRef(0)

  useEffect(() => {
    return () => clearTimeout(timerRef.current)
  }, [])

  const handleOpen = (doorId, e) => {
    if (openingDoor) return
    onPrefetchDoor?.(doorId)

    // Aim the camera walk-through zoom straight into the clicked door frame
    if (stageRef.current && e?.currentTarget) {
      const stageRect = stageRef.current.getBoundingClientRect()
      const frame = e.currentTarget.querySelector('.door-frame') || e.currentTarget
      const doorRect = frame.getBoundingClientRect()
      const ox = (((doorRect.left + doorRect.width / 2) - stageRect.left) / stageRect.width) * 100
      const oy = (((doorRect.top + doorRect.height * 0.56) - stageRect.top) / stageRect.height) * 100
      stageRef.current.style.setProperty('--enter-ox', `${ox.toFixed(1)}%`)
      stageRef.current.style.setProperty('--enter-oy', `${oy.toFixed(1)}%`)
    }

    setOpeningDoor(doorId)
    studioAudio.playDoorOpen()

    const delay = reduced ? 120 : 760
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
      {/* Lightweight 3D Atmospheric Particle Field & Orbital Rings */}
      <Suspense fallback={null}>
        <HallwayAtmosphere3D reduced={reduced} paused={Boolean(openingDoor)} />
      </Suspense>

      {/* Static Architectural CAD Grid & Pre-Feathered Lighting */}
      <div className="hallway__blueprint" aria-hidden="true" />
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
      <div className="hallway__stage" ref={stageRef}>
        <motion.div
          className="hallway__intro"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="hallway__concept">
            <ScrambleText text="BEYOND THE SCREEN — ENTER MY CREATIVE WORLD" />
          </p>
          <h1 className="hallway__title">STEP INTO MY WORLD</h1>
          <p className="hallway__subtitle">
            Four doors. Four experiences. One creative mind.
          </p>

          <div className="hallway__dev-bar">
            <RoleTypeCycler roles={DEVELOPER_ROLES} />
            <ul className="hallway__stack-strip" aria-label="Core technologies">
              {STACK_PILLS.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Four 3D Architectural Developer Portal Doors */}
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
                onClick={(e) => handleOpen(door.id, e)}
                aria-label={`${door.doorLabel}: ${door.roomName}. Click to open.`}
                initial={reduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 + idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="door-frame">
                  <div className="door-frame__lintel" aria-hidden="true">
                    <span className="door-frame__led" />
                    <span className="door-frame__roman">{door.num} // {door.roman}</span>
                  </div>

                  {/* Miniature 3D Architectural Room Revealed Behind Open Door */}
                  <div className="door-cavity" aria-hidden="true">
                    <DoorRoomInterior doorId={door.id} num={door.num} />
                  </div>

                  {/* Physical Hinged 3D Door Slab with Live Dev Schematic */}
                  <div className="door-slab" aria-hidden="true">
                    <div className="door-slab__face">
                      <div className="door-slab__ornament">
                        <div className="door-slab__top-bar">
                          <span className="door-slab__crest">{door.roman}</span>
                          <span className="door-slab__module">{DOOR_MODULES[door.id]}</span>
                        </div>
                        <div className="door-slab__pattern">
                          <DoorSchematic doorId={door.id} />
                        </div>
                      </div>

                      <div className="door-slab__handle">
                        <span className="door-slab__handle-plate" />
                        <span className="door-slab__handle-bar" />
                      </div>

                      <div className="door-slab__sheen" />
                    </div>
                    <div className="door-slab__edge" />
                  </div>

                  {/* Warm Illuminated Sill Beam */}
                  <div className="door-frame__threshold" aria-hidden="true" />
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
          className="hallway__footer-bar"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <span className="hallway__hud-meta">BUILD // REACT · NEXT · SHOPIFY · 3D</span>
          <div className="hallway__footer-hint">
            <span className="hallway__hint-line" aria-hidden="true" />
            <p>Choose a door to explore.</p>
            <span className="hallway__hint-line" aria-hidden="true" />
          </div>
          <span className="hallway__hud-meta">4 INTERACTIVE CHAMBERS</span>
        </motion.div>
      </div>

      {/* Smooth Dark-Plum Crossfade Veil After Stepping Through Doorway */}
      <div className={`hallway__room-veil${openingDoor ? ' is-active' : ''}`} aria-hidden="true" />
    </section>
  )
}
