/**
 * Merges the static projects.js file with edits made in Admin Mode (kept in localStorage).
 *  - added:   brand-new projects created in Admin Mode
 *  - edited:  overrides for projects that exist in projects.js (keyed by id)
 *  - deleted: ids hidden from projects.js
 * Nothing here ever modifies projects.js. Use "Export JSON" and paste into the file to make changes permanent.
 */
import baseProjects from '../data/projects'

const KEY = 'portfolio.projects.v1'
const empty = () => ({ added: [], edited: {}, deleted: [] })
const listeners = new Set()

function load() {
  try {
    return { ...empty(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }
  } catch {
    return empty()
  }
}

function sortProjects(list) {
  return [...list].sort((a, b) => {
    if (!!b.featured !== !!a.featured) return b.featured ? 1 : -1
    return String(b.startDate || '').localeCompare(String(a.startDate || ''))
  })
}

function compute(state) {
  const deleted = new Set(state.deleted)
  const merged = [...baseProjects, ...state.added]
    .filter((p) => !deleted.has(p.id))
    .map((p) => (state.edited[p.id] ? { ...p, ...state.edited[p.id] } : p))
  return sortProjects(merged)
}

let state = load()
let snapshot = compute(state)

function commit(next) {
  state = next
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* storage may be blocked */ }
  snapshot = compute(state)
  listeners.forEach((l) => l())
}

export const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l) }
export const getProjects = () => snapshot

export const slugify = (s) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || `project-${Date.now()}`

export function saveProject(project) {
  const inBase = baseProjects.some((p) => p.id === project.id)
  const inAdded = state.added.some((p) => p.id === project.id)
  if (inBase) {
    commit({ ...state, edited: { ...state.edited, [project.id]: project }, deleted: state.deleted.filter((d) => d !== project.id) })
  } else if (inAdded) {
    commit({ ...state, added: state.added.map((p) => (p.id === project.id ? project : p)) })
  } else {
    commit({ ...state, added: [...state.added, project] })
  }
}

export function deleteProject(id) {
  if (state.added.some((p) => p.id === id)) {
    commit({ ...state, added: state.added.filter((p) => p.id !== id) })
  } else {
    const { [id]: _removed, ...rest } = state.edited
    commit({ ...state, edited: rest, deleted: [...new Set([...state.deleted, id])] })
  }
}

export const resetProjects = () => commit(empty())
export const hasLocalChanges = () => state.added.length + state.deleted.length + Object.keys(state.edited).length > 0
export const exportProjectsJson = () => JSON.stringify(snapshot, null, 2)
