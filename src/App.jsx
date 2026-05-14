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
import WhatsAppButton from './components/WhatsAppButton'
import Footer from './components/Footer'

function App() {
  const { dotRef, ringRef } = useCursor()
  useScrollReveal()
  useSmoothScroll()

  return (
    <div className="app">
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
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App