import { useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { useSmoothScroll } from './hooks/useSmoothScroll.js'
import { useActiveSection } from './hooks/useActiveSection.js'
import { useTheme } from './hooks/useTheme.js'
import { prefersReducedMotion } from './utils/motion.js'
import Navbar from './components/Navbar.jsx'
import ActivityBar from './components/ActivityBar.jsx'
import Sidebar from './components/Sidebar.jsx'
import EditorTabs from './components/EditorTabs.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Certifications from './components/Certifications.jsx'
import Learning from './components/Learning.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import StatusBar from './components/StatusBar.jsx'

export default function App() {
  const { scrollTo } = useSmoothScroll()
  const activeId = useActiveSection()
  const { theme, toggleTheme } = useTheme()
  const [explorerOpen, setExplorerOpen] = useState(true)
  const [loaded, setLoaded] = useState(false)

  const navigate = (id) => scrollTo(`#${id}`)

  // Hide the loading screen once the page has loaded, or after 2.5s at the latest
  // (so a slow or blocked font request can never leave the page covered).
  useEffect(() => {
    const fallback = setTimeout(() => setLoaded(true), 2500)
    const onLoad = () => setTimeout(() => setLoaded(true), 250)
    if (document.readyState === 'complete') {
      onLoad()
    } else {
      window.addEventListener('load', onLoad, { once: true })
    }
    return () => {
      clearTimeout(fallback)
      window.removeEventListener('load', onLoad)
    }
  }, [])

  // Slow background glow movement. Skipped when reduced motion is requested.
  useEffect(() => {
    if (prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      gsap.to('.orb--a', { x: 60, y: -40, duration: 14, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      gsap.to('.orb--b', { x: -50, y: 50, duration: 18, repeat: -1, yoyo: true, ease: 'sine.inOut' })
    })
    return () => ctx.revert()
  }, [])

  return (
    <>
      <div className={`loader ${loaded ? 'is-hidden' : ''}`} role="status" aria-label="Loading">
        <p>
          <span className="tok tok-kw">const</span> <span className="tok tok-var">portfolio</span>{' '}
          <span className="tok tok-punc">=</span> <span className="tok tok-fn">load</span>
          <span className="tok tok-punc">();</span>
        </p>
      </div>

      <div className="bg-orbs" aria-hidden="true">
        <span className="orb orb--a" />
        <span className="orb orb--b" />
      </div>

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Navbar activeId={activeId} onNavigate={navigate} theme={theme} onToggleTheme={toggleTheme} />

      <div className="workspace">
        <ActivityBar
          explorerOpen={explorerOpen}
          onToggleExplorer={() => setExplorerOpen((open) => !open)}
          activeId={activeId}
          onNavigate={navigate}
        />

        {explorerOpen && <Sidebar activeId={activeId} onNavigate={navigate} />}

        <div className="editor">
          <EditorTabs activeId={activeId} onNavigate={navigate} />

          <main id="main" className="editor__content">
            <Hero onNavigate={navigate} />
            <About />
            <Skills />
            <Projects />
            <Certifications />
            <Learning />
            <Contact />
          </main>

          <Footer onBackToTop={() => navigate('home')} />
        </div>
      </div>

      <StatusBar activeId={activeId} />
    </>
  )
}
