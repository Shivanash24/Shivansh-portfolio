import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Grid2x2,
  Terminal,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { DOORS, SITE_META } from '../data/portfolioData'
import './RoomShell.css'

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
  const currentIdx = DOORS.findIndex((d) => d.id === activeDoorId)
  const currentDoor = DOORS[currentIdx] || DOORS[0]
  const prevDoor = DOORS[(currentIdx - 1 + DOORS.length) % DOORS.length]
  const nextDoor = DOORS[(currentIdx + 1) % DOORS.length]

  const scrollToTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0)
    else window.scrollTo({ top: 0, behavior: 'smooth' })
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

      {/* Cross-Room Navigation & Luxury Footer */}
      <footer className="room-footer">
        <div className="container">
          <div className="room-pager" aria-label="Section navigation">
            <button
              type="button"
              className="room-pager__card"
              onMouseEnter={() => onPrefetchDoor?.(prevDoor.id)}
              onClick={() => onSelectDoor(prevDoor.id)}
            >
              <span className="room-pager__dir">
                <ArrowLeft size={14} /> Previous Room
              </span>
              <strong className="room-pager__title">{prevDoor.title}</strong>
              <span className="room-pager__sub">{prevDoor.roomName}</span>
            </button>

            <button
              type="button"
              className="room-pager__center"
              onClick={onReturnToDoors}
            >
              <Grid2x2 size={16} />
              <span>Back to the Doors</span>
            </button>

            <button
              type="button"
              className="room-pager__card room-pager__card--right"
              onMouseEnter={() => onPrefetchDoor?.(nextDoor.id)}
              onClick={() => onSelectDoor(nextDoor.id)}
            >
              <span className="room-pager__dir">
                Next Room <ArrowRight size={14} />
              </span>
              <strong className="room-pager__title">{nextDoor.title}</strong>
              <span className="room-pager__sub">{nextDoor.roomName}</span>
            </button>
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
