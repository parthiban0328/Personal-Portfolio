import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'
import useProjects from '../hooks/useProjects'
import { EASE } from '../lib/motion'

/** Renders everything from src/data/projects.js (plus any Admin Mode changes). Filters build themselves from categories. */
export default function Projects() {
  const projects = useProjects()
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const close = useCallback(() => setSelected(null), [])

  const categories = useMemo(() => ['All', ...new Set(projects.map((p) => p.category).filter(Boolean))], [projects])
  const active = categories.includes(filter) ? filter : 'All'
  const visible = active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading id="projects-title" title="Projects" subtitle="Three projects I designed and built on my own, from database to UI." />

        <div className="filters" role="group" aria-label="Filter projects by category">
          {categories.map((c) => (
            <button key={c} type="button" className={`chip chip--filter ${active === c ? 'is-active' : ''}`} aria-pressed={active === c} onClick={() => setFilter(c)}>
              {c}
            </button>
          ))}
        </div>

        <motion.ul className="project-grid" layout>
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <ProjectCard project={p} onOpen={setSelected} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        {visible.length === 0 && <p className="empty">No projects in this category yet.</p>}
      </div>

      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={close} />}</AnimatePresence>
    </section>
  )
}
