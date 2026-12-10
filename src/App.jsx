import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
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

const AboutRoom = lazy(() => import('./components/AboutRoom'))
const WorkRoom = lazy(() => import('./components/WorkRoom'))
const ServicesRoom = lazy(() => import('./components/ServicesRoom'))
const ContactRoom = lazy(() => import('./components/ContactRoom'))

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
      <span>Preparing Space...</span>
    </div>
  )
}

export default function App() {
  const reduced = useReducedMotionPref()
  const [loaded, setLoaded] = useState(false)
  const [activeDoor, setActiveDoor] = useState(parseDoorFromHash)
  const [selectedService, setSelectedService] = useState('')
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)

  // Smooth scroll only inside scrollable rooms
  useSmoothScroll(reduced || !activeDoor)

  // Sync browser Back / Forward navigation without page reloads
  useEffect(() => {
    const syncFromHistory = () => {
      const next = parseDoorFromHash()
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

  const navigateToDoor = useCallback((doorId) => {
    if (!VALID_DOORS.includes(doorId)) return
    window.history.pushState({ door: doorId }, '', `#/${doorId}`)
    setActiveDoor(doorId)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const returnToDoors = useCallback(() => {
    studioAudio.playDoorReturn()
    window.history.pushState({ door: null }, '', '#/')
    setActiveDoor(null)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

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

      <AnimatePresence mode="wait">
        {!activeDoor ? (
          <motion.div
            key="hallway"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0, transition: { duration: 0.35 } }}
            transition={{ duration: 0.55 }}
          >
            <DoorHallway
              onEnterDoor={navigateToDoor}
              soundEnabled={soundEnabled}
              onToggleSound={toggleSound}
            />
          </motion.div>
        ) : (
          <motion.div
            key={`room-${activeDoor}`}
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <RoomShell
              activeDoorId={activeDoor}
              onSelectDoor={navigateToDoor}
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
          </motion.div>
        )}
      </AnimatePresence>

      {activeDoor && <WhatsAppButton />}
      <TerminalModal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </>
  )
}
