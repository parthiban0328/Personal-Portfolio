import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Background from './components/Background'
import Marquee from './components/Marquee'
import ScrollProgress from './components/ScrollProgress'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Timeline from './sections/Timeline'
import Certifications from './sections/Certifications'
import Achievements from './sections/Achievements'
import Contact from './sections/Contact'
import useTheme from './hooks/useTheme'

const AdminPanel = lazy(() => import('./admin/AdminPanel'))
const isAdminUrl = () => window.location.hash === '#admin' || /\/admin\/?$/.test(window.location.pathname)

export default function App() {
  const { theme, toggle } = useTheme()
  const [ready, setReady] = useState(false)
  const [admin, setAdmin] = useState(isAdminUrl)
  const done = useCallback(() => setReady(true), [])
  const closeAdmin = useCallback(() => {
    setAdmin(false)
    if (window.location.hash === '#admin') history.replaceState(null, '', window.location.pathname)
  }, [])

  // Hold scrolling while the preloader is up.
  useEffect(() => {
    document.body.style.overflow = ready ? '' : 'hidden'
  }, [ready])

  // Admin Mode: Ctrl/Cmd + Shift + A, or the #admin hash.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') { e.preventDefault(); setAdmin((a) => !a) }
    }
    const onHash = () => isAdminUrl() && setAdmin(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('hashchange', onHash)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('hashchange', onHash) }
  }, [])

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <AnimatePresence>{!ready && <Preloader onDone={done} />}</AnimatePresence>
      <Background ready={ready} />
      <ScrollProgress />
      <Cursor />
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <AnimatePresence>
        {admin && (
          <Suspense fallback={null}>
            <AdminPanel onClose={closeAdmin} />
          </Suspense>
        )}
      </AnimatePresence>
    </>
  )
}
