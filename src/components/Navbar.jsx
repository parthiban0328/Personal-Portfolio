import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaBars, FaTimes, FaMoon, FaSun, FaDownload } from 'react-icons/fa'
import useScrollSpy from '../hooks/useScrollSpy'
import MagneticButton from './MagneticButton'
import { profile } from '../data/profile'
import { EASE } from '../lib/motion'

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]
const IDS = ['home', ...NAV_LINKS.map((l) => l.id)]

export default function Navbar({ theme, onToggleTheme }) {
  const active = useScrollSpy(IDS)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <nav className="navbar__inner" aria-label="Primary">
        <a href="#home" className="navbar__brand" aria-label="Parthiban M, back to top">
          <span className="navbar__logo" aria-hidden="true">PM</span>
          <span className="navbar__name">Parthiban M</span>
        </a>

        <ul className="navbar__links">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className={active === l.id ? 'is-active' : ''} aria-current={active === l.id ? 'true' : undefined}>
                {active === l.id && <motion.span layoutId="nav-pill" className="navbar__pill" transition={{ duration: 0.5, ease: EASE }} />}
                <span>{l.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar__actions">
          <button type="button" className="icon-btn" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            {theme === 'dark' ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
          </button>
          <MagneticButton as="a" href={profile.resumeUrl} download="Parthiban_M_Resume.pdf" className="navbar__resume">
            <FaDownload aria-hidden="true" /> Download Resume
          </MagneticButton>
          <button
            type="button"
            className="icon-btn navbar__burger"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className={active === l.id ? 'is-active' : ''} onClick={() => setOpen(false)}>{l.label}</a>
                </li>
              ))}
              <li>
                <a href={profile.resumeUrl} download="Parthiban_M_Resume.pdf" className="mobile-menu__resume" onClick={() => setOpen(false)}>
                  <FaDownload aria-hidden="true" /> Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
