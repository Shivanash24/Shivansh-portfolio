import './App.css'
import useCursor from './hooks/useCursor'
import useScrollReveal from './hooks/useScrollReveal'
import useSmoothScroll from './hooks/useSmoothScroll'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import GitHubStats from './components/GitHubStats'
import Contact from './components/Contact'
import TerminalSection from './components/TerminalSection'
import WhatsAppButton from './components/WhatsAppButton'
import Footer from './components/Footer'
import Loader from './components/Loader'
import AudioToggle from './components/AudioToggle'
import { useState } from 'react'

function App() {
  const { dotRef, ringRef } = useCursor()
  const [isLoaded, setIsLoaded] = useState(false)
  useScrollReveal()
  useSmoothScroll()

  return (
    <>
      {!isLoaded && <Loader onLoadingComplete={() => setIsLoaded(true)} />}
      
      <div className={`app ${isLoaded ? 'loaded' : ''}`} style={{ opacity: isLoaded ? 1 : 0, transition: 'opacity 0.5s ease-in' }}>
        {/* Custom cursor */}
        <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef} />

      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Services />
        <Testimonials />
        <GitHubStats />
        <TerminalSection />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
      <AudioToggle />
    </div>
    </>
  )
}

export default App