import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaTimes } from 'react-icons/fa'
import { formatRange } from '../lib/format'
import { EASE } from '../lib/motion'

/** Accessible detail dialog: Escape closes, focus is trapped, background scroll is locked. */
export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    const prevFocus = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') return onClose()
      if (e.key !== 'Tab') return
      const f = dialogRef.current.querySelectorAll('a[href], button:not([disabled])')
      if (!f.length) return
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      prevFocus?.focus?.()
    }
  }, [onClose])

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={dialogRef}
        className="modal glass"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <button ref={closeRef} type="button" className="icon-btn modal__close" onClick={onClose} aria-label="Close project details">
          <FaTimes aria-hidden="true" />
        </button>
        <span className="chip chip--soft">{project.category}</span>
        <h3 id="project-modal-title">{project.title}</h3>
        <p className="project-card__dates">{formatRange(project.startDate, project.endDate)}</p>
        <p className="modal__desc">{project.description}</p>
        {project.highlights?.length > 0 && (
          <ul className="modal__list">
            {project.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
        )}
        <ul className="chips" aria-label="Tech stack">
          {project.techStack.map((t) => <li key={t} className="chip">{t}</li>)}
        </ul>
        <div className="modal__actions">
          {project.githubUrl && <a className="btn btn--ghost" href={project.githubUrl} target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true" /> View code</a>}
          {project.liveUrl && <a className="btn btn--primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer"><FaExternalLinkAlt aria-hidden="true" /> Open live demo</a>}
        </div>
      </motion.div>
    </motion.div>
  )
}
