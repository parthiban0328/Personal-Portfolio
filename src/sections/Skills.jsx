import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Tilt from '../components/Tilt'
import { skillGroups } from '../data/profile'
import { icons } from '../lib/icons'

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading id="skills-title" title="Skills" subtitle="The tools and fundamentals I use to build and reason about software." />
        <div className="skills">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 0.05} className="skill-group" as="section" aria-labelledby={`sg-${gi}`}>
              <h3 id={`sg-${gi}`}>{group.title}</h3>
              <ul className="skill-grid">
                {group.items.map((s, i) => {
                  const Icon = icons[s.icon]
                  return (
                    <li key={s.name} style={{ '--float-delay': `${(gi * 3 + i) * -0.7}s` }} className="skill-float">
                      <Tilt className="skill-card glass" max={14} scale={1.06}>
                        <Icon className="skill-card__icon" aria-hidden="true" />
                        <span>{s.name}</span>
                      </Tilt>
                    </li>
                  )
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
