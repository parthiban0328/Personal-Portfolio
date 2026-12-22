import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FaTimes, FaPlus, FaTrash, FaEdit, FaDownload, FaCopy, FaUndo } from 'react-icons/fa'
import useProjects from '../hooks/useProjects'
import { saveProject, deleteProject, resetProjects, hasLocalChanges, exportProjectsJson, slugify } from '../lib/projectStore'

const blank = { id: '', title: '', description: '', highlights: '', techStack: '', category: 'Full Stack', image: '', githubUrl: '', liveUrl: '', startDate: '', endDate: '', featured: false }
const toForm = (p) => ({ ...p, highlights: (p.highlights || []).join('\n'), techStack: (p.techStack || []).join(', '), featured: !!p.featured })
const okUrl = (u) => !u || /^https?:\/\//i.test(u)

/**
 * Hidden Admin Mode (Ctrl/Cmd + Shift + A, or visit /#admin).
 * Changes are saved in THIS browser's localStorage only. Use "Export JSON" and paste into src/data/projects.js to publish them.
 */
export default function AdminPanel({ onClose }) {
  const projects = useProjects()
  const [form, setForm] = useState(blank)
  const [editing, setEditing] = useState(false)
  const [errors, setErrors] = useState({})
  const [note, setNote] = useState('')
  const closeRef = useRef(null)

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', onKey) }
  }, [onClose])

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!form.title.trim()) er.title = 'Title is required.'
    if (!form.description.trim()) er.description = 'Description is required.'
    if (!form.techStack.trim()) er.techStack = 'Add at least one technology.'
    if (!okUrl(form.githubUrl.trim())) er.githubUrl = 'Must start with http:// or https://'
    if (!okUrl(form.liveUrl.trim())) er.liveUrl = 'Must start with http:// or https://'
    setErrors(er)
    if (Object.keys(er).length) return

    let id = form.id
    if (!editing) {
      id = slugify(form.title)
      if (projects.some((p) => p.id === id)) id = `${id}-${Date.now().toString(36)}`
    }
    saveProject({
      id,
      title: form.title.trim(),
      description: form.description.trim(),
      highlights: form.highlights.split('\n').map((s) => s.trim()).filter(Boolean),
      techStack: form.techStack.split(',').map((s) => s.trim()).filter(Boolean),
      category: form.category.trim() || 'Other',
      image: form.image.trim(),
      githubUrl: form.githubUrl.trim(),
      liveUrl: form.liveUrl.trim(),
      startDate: form.startDate,
      endDate: form.endDate,
      featured: form.featured,
    })
    setNote(editing ? 'Project updated.' : 'Project added.')
    setForm(blank); setEditing(false)
  }

  const download = () => {
    const blob = new Blob([exportProjectsJson()], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'projects.json'
    a.click()
    URL.revokeObjectURL(a.href)
    setNote('Downloaded projects.json.')
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(exportProjectsJson()); setNote('Copied JSON to clipboard.') }
    catch { setNote('Copy failed. Use the download button instead.') }
  }

  const txt = (k, label, extra = {}) => (
    <div className={`field ${errors[k] ? 'field--error' : ''}`}>
      <label htmlFor={`adm-${k}`}>{label}</label>
      <input id={`adm-${k}`} value={form[k]} onChange={set(k)} {...extra} />
      {errors[k] && <p className="field__error">{errors[k]}</p>}
    </div>
  )

  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div className="modal modal--wide glass admin" role="dialog" aria-modal="true" aria-labelledby="admin-title"
        initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }}>
        <button ref={closeRef} type="button" className="icon-btn modal__close" onClick={onClose} aria-label="Close admin panel"><FaTimes aria-hidden="true" /></button>
        <h3 id="admin-title">Admin Mode: projects</h3>
        <p className="muted">Changes are stored in this browser only. Export the JSON and paste it into <code>src/data/projects.js</code> to make them permanent for everyone.</p>
        <p className="sr-only" role="status">{note}</p>
        {note && <p className="admin__note" aria-hidden="true">{note}</p>}

        <div className="admin__grid">
          <div>
            <h4>Your projects ({projects.length})</h4>
            <ul className="admin__list">
              {projects.map((p) => (
                <li key={p.id}>
                  <span>{p.title}</span>
                  <span className="admin__row-actions">
                    <button type="button" className="icon-btn" aria-label={`Edit ${p.title}`} onClick={() => { setForm(toForm(p)); setEditing(true); setErrors({}) }}><FaEdit aria-hidden="true" /></button>
                    <button type="button" className="icon-btn" aria-label={`Delete ${p.title}`} onClick={() => { if (window.confirm(`Delete "${p.title}"?`)) { deleteProject(p.id); setNote('Project deleted.') } }}><FaTrash aria-hidden="true" /></button>
                  </span>
                </li>
              ))}
            </ul>
            <div className="admin__tools">
              <button type="button" className="btn btn--ghost btn--sm" onClick={download}><FaDownload aria-hidden="true" /> Export JSON</button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={copy}><FaCopy aria-hidden="true" /> Copy JSON</button>
              <button type="button" className="btn btn--ghost btn--sm" disabled={!hasLocalChanges()} onClick={() => { if (window.confirm('Discard all local changes and go back to projects.js?')) { resetProjects(); setNote('Local changes cleared.') } }}><FaUndo aria-hidden="true" /> Reset</button>
            </div>
          </div>

          <form onSubmit={submit} noValidate>
            <h4>{editing ? `Edit: ${form.title}` : 'Add a project'}</h4>
            {txt('title', 'Title')}
            <div className={`field ${errors.description ? 'field--error' : ''}`}>
              <label htmlFor="adm-description">Description</label>
              <textarea id="adm-description" rows={3} value={form.description} onChange={set('description')} />
              {errors.description && <p className="field__error">{errors.description}</p>}
            </div>
            <div className="field">
              <label htmlFor="adm-highlights">Highlights (one per line, optional)</label>
              <textarea id="adm-highlights" rows={3} value={form.highlights} onChange={set('highlights')} />
            </div>
            {txt('techStack', 'Tech stack (comma separated)', { placeholder: 'React.js, Spring Boot, MySQL' })}
            {txt('category', 'Category', { placeholder: 'Full Stack' })}
            {txt('image', 'Cover image URL or /public path (optional)')}
            {txt('githubUrl', 'GitHub URL', { type: 'url' })}
            {txt('liveUrl', 'Live demo URL', { type: 'url' })}
            <div className="admin__dates">
              {txt('startDate', 'Start', { type: 'month' })}
              {txt('endDate', 'End (blank = ongoing)', { type: 'month' })}
            </div>
            <label className="check"><input type="checkbox" checked={form.featured} onChange={set('featured')} /> Featured (pin to the top)</label>
            <div className="admin__submit">
              <button type="submit" className="btn btn--primary btn--sm"><FaPlus aria-hidden="true" /> {editing ? 'Save changes' : 'Add project'}</button>
              {editing && <button type="button" className="btn btn--ghost btn--sm" onClick={() => { setForm(blank); setEditing(false); setErrors({}) }}>Cancel edit</button>}
            </div>
          </form>
        </div>
      </motion.div>
    </motion.div>
  )
}
