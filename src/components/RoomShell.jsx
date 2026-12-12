import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  Grid2x2,
  Terminal,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { DOORS, SITE_META } from '../data/portfolioData'
import useReducedMotionPref from '../hooks/useReducedMotionPref'
import { studioAudio } from '../utils/studioAudio'
import './RoomShell.css'

const DOOR_MODULES = {
  about: 'about.tsx',
  work: 'exhibits.json',
  services: 'studio.config',
  contact: 'dispatch.api',
}

export default function RoomShell({
  activeDoorId,
  isExiting = false,
  onSelectDoor,
  onPrefetchDoor,
  onReturnToDoors,
  soundEnabled,
  onToggleSound,
  onOpenTerminal,
  children,
}) {
  const reduced = useReducedMotionPref()
  const [openingNextId, setOpeningNextId] = useState(null)
  const navTimerRef = useRef(0)

  const currentIdx = DOORS.findIndex((d) => d.id === activeDoorId)
  const currentDoor = DOORS[currentIdx] || DOORS[0]
  const portalDoors = DOORS.filter((d) => d.id !== activeDoorId)

  useEffect(() => {
    return () => clearTimeout(navTimerRef.current)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleEnterPortalDoor = (doorId) => {
    if (openingNextId) return
    onPrefetchDoor?.(doorId)
    setOpeningNextId(doorId)
    studioAudio.playDoorOpen()

    clearTimeout(navTimerRef.current)
    navTimerRef.current = window.setTimeout(() => {
      setOpeningNextId(null)
      onSelectDoor(doorId)
    }, reduced ? 100 : 440)
  }

  return (
    <div className={`room-shell${isExiting ? ' is-exiting' : ''}`}>
      {/* Persistent Top Room Navigation */}
      <header className="room-nav">
        <div className="room-nav__inner">
          <button
            type="button"
            className="room-nav__back"
            onClick={onReturnToDoors}
          >
            <ArrowLeft size={15} />
            <span>Back to the doors</span>
          </button>

          <div className="room-nav__indicator" aria-live="polite">
            <span className="room-nav__badge">
              {currentDoor.num} // {currentDoor.roomName}
            </span>
          </div>

          <div className="room-nav__controls">
            <nav className="room-nav__switcher" aria-label="Switch doors">
              {DOORS.map((door) => (
                <button
                  key={door.id}
                  type="button"
                  onClick={() => onSelectDoor(door.id)}
                  onMouseEnter={() => onPrefetchDoor?.(door.id)}
                  className={`room-nav__pill${door.id === activeDoorId ? ' is-active' : ''}`}
                  aria-current={door.id === activeDoorId ? 'page' : undefined}
                  title={`${door.doorLabel} — ${door.roomName}`}
                >
                  <span className="room-nav__pill-num">{door.num}</span>
                  <span className="room-nav__pill-label">{door.title}</span>
                </button>
              ))}
            </nav>

            <button
              type="button"
              className="room-nav__icon-btn"
              onClick={onToggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Mute sound effects' : 'Enable subtle sound effects'}
              title={soundEnabled ? 'Sound On' : 'Sound Off'}
            >
              {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
            </button>

            {onOpenTerminal && (
              <button
                type="button"
                className="room-nav__icon-btn"
                onClick={onOpenTerminal}
                aria-label="Open Studio CLI"
                title="Studio CLI"
              >
                <Terminal size={15} />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Spatial Room Environment */}
      <main className="room-shell__main">{children}</main>

      {/* Interactive 3D Exit Doors + Studio Footer */}
      <footer className="room-footer">
        <div className="container">
          <div className="room-portals">
            <div className="room-portals__head">
              <div>
                <p className="room-portals__eyebrow">NEXT CORRIDOR // STEP STRAIGHT THROUGH</p>
                <h2 className="room-portals__title">Continue Exploring Through Another Door.</h2>
              </div>

              <button
                type="button"
                className="room-portals__hallway-btn"
                onClick={onReturnToDoors}
              >
                <Grid2x2 size={15} />
                <span>Main 4-Door Hallway</span>
              </button>
            </div>

            <nav className="room-portals__grid" aria-label="Direct doors to other sections">
              {portalDoors.map((door) => {
                const isOpening = openingNextId === door.id
                return (
                  <button
                    key={door.id}
                    type="button"
                    className={`portal-door portal-door--${door.motif}${isOpening ? ' is-opening' : ''}`}
                    data-cursor-label="CLICK TO OPEN"
                    onMouseEnter={() => {
                      onPrefetchDoor?.(door.id)
                      studioAudio.playDoorHover()
                    }}
                    onFocus={() => onPrefetchDoor?.(door.id)}
                    onClick={() => handleEnterPortalDoor(door.id)}
                    aria-label={`Open ${door.doorLabel}: ${door.title}`}
                  >
                    <div className="portal-door__frame">
                      <div className="portal-door__lintel" aria-hidden="true">
                        <span>{door.roman}</span>
                      </div>

                      <div className="portal-door__cavity" aria-hidden="true">
                        <div className="portal-door__glow" />
                        <span className="portal-door__enter">ENTERING {door.num}</span>
                      </div>

                      <div className="portal-door__slab" aria-hidden="true">
                        <div className="portal-door__face">
                          <span className="portal-door__roman">{door.roman}</span>
                          <div className="portal-door__motif" />
                          <span className="portal-door__module">{DOOR_MODULES[door.id]}</span>
                          <span className="portal-door__knob" />
                        </div>
                        <div className="portal-door__edge" />
                      </div>
                    </div>

                    <div className="portal-door__meta">
                      <span className="portal-door__code">{door.doorLabel}</span>
                      <strong className="portal-door__name">{door.title}</strong>
                      <span className="portal-door__sub">{door.roomName}</span>
                    </div>
                  </button>
                )
              })}
            </nav>
          </div>

          <div className="room-footer__meta">
            <div>
              <p className="room-footer__brand">{SITE_META.brand}</p>
              <p className="room-footer__copy">
                © {new Date().getFullYear()} {SITE_META.owner}. Crafted in Dark Violet &amp; Champagne.
              </p>
            </div>

            <div className="room-footer__links">
              <a href={`mailto:${SITE_META.email}`}>{SITE_META.email}</a>
              <a href={SITE_META.github} target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRight size={13} />
              </a>
              <a href={SITE_META.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <ArrowUpRight size={13} />
              </a>
              <button type="button" className="room-footer__top" onClick={scrollToTop}>
                <span>Top</span>
                <ArrowUp size={13} />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
