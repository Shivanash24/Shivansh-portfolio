import { useCallback, useState } from 'react'
import useReducedMotionPref from './hooks/useReducedMotionPref'
import useSmoothScroll from './hooks/useSmoothScroll'
import CustomCursor from './components/CustomCursor'
import Loader from './components/Loader'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Services from './components/Services'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Process from './components/Process'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import TerminalModal from './components/TerminalModal'
import './App.css'

export default function App() {
  const reduced = useReducedMotionPref()
  const [loaded, setLoaded] = useState(false)
  const [selectedService, setSelectedService] = useState('')
  const [terminalOpen, setTerminalOpen] = useState(false)

  useSmoothScroll(reduced)

  const handleLoadingComplete = useCallback(() => {
    setLoaded(true)
  }, [])

  const handleSelectService = (serviceTitle) => {
    setSelectedService(serviceTitle)
    const contactEl = document.getElementById('contact')
    if (!contactEl) return
    if (window.__lenis) {
      window.__lenis.scrollTo(contactEl, { offset: -20 })
    } else {
      contactEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {!loaded && <Loader onComplete={handleLoadingComplete} />}

      <div className="studio-backdrop" aria-hidden="true" />
      <div className="studio-grid-lines" aria-hidden="true" />

      <CustomCursor />
      <ScrollProgress />
      <Navbar onOpenTerminal={() => setTerminalOpen(true)} />

      <main className={`studio-main${loaded ? ' is-ready' : ''}`}>
        <Hero />
        <About />
        <Skills />
        <Services onSelectService={handleSelectService} />
        <Projects />
        <Experience />
        <Process />
        <Contact preselectedService={selectedService} onServiceChange={setSelectedService} />
      </main>

      <Footer onOpenTerminal={() => setTerminalOpen(true)} />
      <WhatsAppButton />
      <TerminalModal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </>
  )
}
