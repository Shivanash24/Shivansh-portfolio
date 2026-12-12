import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import useReducedMotionPref from './hooks/useReducedMotionPref'
import useSmoothScroll from './hooks/useSmoothScroll'
import { studioAudio } from './utils/studioAudio'
import CustomCursor from './components/CustomCursor'
import Loader from './components/Loader'
import ScrollProgress from './components/ScrollProgress'
import DoorHallway from './components/DoorHallway'
import RoomShell from './components/RoomShell'
import WhatsAppButton from './components/WhatsAppButton'
import TerminalModal from './components/TerminalModal'
import './App.css'

const roomLoaders = {
  about: () => import('./components/AboutRoom'),
  work: () => import('./components/WorkRoom'),
  services: () => import('./components/ServicesRoom'),
  contact: () => import('./components/ContactRoom'),
}

const AboutRoom = lazy(roomLoaders.about)
const WorkRoom = lazy(roomLoaders.work)
const ServicesRoom = lazy(roomLoaders.services)
const ContactRoom = lazy(roomLoaders.contact)

const VALID_DOORS = ['about', 'work', 'services', 'contact']

function parseDoorFromHash() {
  if (typeof window === 'undefined') return null
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase()
  if (raw === 'projects') return 'work'
  if (raw === 'experience' || raw === 'skills') return 'about'
  return VALID_DOORS.includes(raw) ? raw : null
}

function RoomFallback() {
  return (
    <div className="room-loading" aria-live="polite">
      <span className="room-loading__dot" />
      <span>Entering Room...</span>
    </div>
  )
}

export default function App() {
  const reduced = useReducedMotionPref()
  const [loaded, setLoaded] = useState(false)
  const [activeDoor, setActiveDoor] = useState(parseDoorFromHash)
  const [isExitingRoom, setIsExitingRoom] = useState(false)
  const [selectedService, setSelectedService] = useState('')
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)

  useSmoothScroll(reduced || !activeDoor)

  useEffect(() => {
    const warm = () => {
      Object.values(roomLoaders).forEach((load) => load?.())
    }
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(warm, { timeout: 2200 })
      return () => window.cancelIdleCallback(id)
    }
    const timer = window.setTimeout(warm, 1400)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const syncFromHistory = () => {
      const next = parseDoorFromHash()
      setIsExitingRoom(false)
      setActiveDoor(next)
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('popstate', syncFromHistory)
    window.addEventListener('hashchange', syncFromHistory)
    return () => {
      window.removeEventListener('popstate', syncFromHistory)
      window.removeEventListener('hashchange', syncFromHistory)
    }
  }, [])

  const handleLoadComplete = useCallback(() => {
    setLoaded(true)
  }, [])

  const prefetchDoor = useCallback((doorId) => {
    roomLoaders[doorId]?.()
  }, [])

  const navigateToDoor = useCallback((doorId) => {
    if (!VALID_DOORS.includes(doorId)) return
    setIsExitingRoom(false)
    window.history.pushState({ door: doorId }, '', `#/${doorId}`)
    setActiveDoor(doorId)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const returnToDoors = useCallback(() => {
    if (isExitingRoom) return
    studioAudio.playDoorReturn()
    if (reduced) {
      window.history.pushState({ door: null }, '', '#/')
      setActiveDoor(null)
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    setIsExitingRoom(true)
    window.setTimeout(() => {
      window.history.pushState({ door: null }, '', '#/')
      setActiveDoor(null)
      setIsExitingRoom(false)
      window.scrollTo({ top: 0, behavior: 'instant' })
    }, 340)
  }, [isExitingRoom, reduced])

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev
      studioAudio.setEnabled(next)
      return next
    })
  }, [])

  const handleInquireService = useCallback(
    (serviceTitle) => {
      setSelectedService(serviceTitle)
      navigateToDoor('contact')
    },
    [navigateToDoor]
  )

  return (
    <>
      {!loaded && <Loader onComplete={handleLoadComplete} />}

      <div className="lux-ambient" aria-hidden="true" />
      <CustomCursor />
      {activeDoor && <ScrollProgress />}

      {!activeDoor ? (
        <DoorHallway
          onEnterDoor={navigateToDoor}
          onPrefetchDoor={prefetchDoor}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          onOpenTerminal={() => setTerminalOpen(true)}
        />
      ) : (
        <RoomShell
          key={`room-${activeDoor}`}
          activeDoorId={activeDoor}
          isExiting={isExitingRoom}
          onSelectDoor={navigateToDoor}
          onPrefetchDoor={prefetchDoor}
          onReturnToDoors={returnToDoors}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          onOpenTerminal={() => setTerminalOpen(true)}
        >
          <Suspense fallback={<RoomFallback />}>
            {activeDoor === 'about' && <AboutRoom onOpenDoor={navigateToDoor} />}
            {activeDoor === 'work' && <WorkRoom />}
            {activeDoor === 'services' && (
              <ServicesRoom onInquireService={handleInquireService} />
            )}
            {activeDoor === 'contact' && (
              <ContactRoom
                preselectedService={selectedService}
                onServiceChange={setSelectedService}
              />
            )}
          </Suspense>
        </RoomShell>
      )}

      {activeDoor && <WhatsAppButton />}
      <TerminalModal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </>
  )
}
