import { FaGithub, FaExternalLinkAlt, FaStar } from 'react-icons/fa'
import Tilt from './Tilt'
import { formatRange } from '../lib/format'

/** Deterministic gradient cover so projects without an image still look intentional. */
function Cover({ project }) {
  if (project.image) {
    return <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" decoding="async" className="project-card__img" />
  }
  let h = 0
  for (const ch of project.id) h = (h * 31 + ch.charCodeAt(0)) % 360
  const initials = project.title.split(/\s+/).filter((w) => /[A-Za-z]/.test(w[0])).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
  return (
    <div
      className="project-card__cover"
      style={{ background: `linear-gradient(135deg, hsl(${(h + 190) % 360} 85% 45% / .85), hsl(${(h + 260) % 360} 80% 40% / .9))` }}
      role="img"
      aria-label={`${project.title} cover`}
    >
      <span aria-hidden="true">{initials}</span>
    </div>
  )
}

export default function ProjectCard({ project, onOpen }) {
  const stop = (e) => e.stopPropagation()
  return (
    <Tilt className="project-card-wrap">
      <article className="project-card glow-border">
        <button type="button" className="project-card__main" onClick={() => onOpen(project)} aria-label={`View details for ${project.title}`}>
          <Cover project={project} />
          <div className="project-card__body">
            <div className="project-card__meta">
              <span className="chip chip--soft">{project.category}</span>
              {project.featured && <span className="chip chip--star"><FaStar aria-hidden="true" /> Featured</span>}
            </div>
            <h3>{project.title}</h3>
            <p className="project-card__dates">{formatRange(project.startDate, project.endDate)}</p>
            <p className="project-card__desc">{project.description}</p>
            <ul className="chips" aria-label="Tech stack">
              {project.techStack.map((t) => <li key={t} className="chip">{t}</li>)}
            </ul>
          </div>
        </button>
        <div className="project-card__actions">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--sm" onClick={stop}>
              <FaGithub aria-hidden="true" /> GitHub
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--sm" onClick={stop}>
              <FaExternalLinkAlt aria-hidden="true" /> Live Demo
            </a>
          )}
        </div>
      </article>
    </Tilt>
  )
}
