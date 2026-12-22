import { useRef } from 'react'
import { motion, useScroll, useReducedMotion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { education, stats, skillGroups } from '../data/profile'

/** Vertical timeline; the line draws itself as the section scrolls into view. */
export default function Timeline() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })

  return (
    <section id="education" className="section" aria-labelledby="edu-title">
      <div className="container">
        <SectionHeading id="edu-title" title="Education" />
        <div className="edu-layout">
        <ol className="timeline" ref={ref}>
          <span className="timeline__track" aria-hidden="true" />
          <motion.span className="timeline__line" style={{ scaleY: reduce ? 1 : scrollYProgress }} aria-hidden="true" />
          {education.map((e, i) => (
            <Reveal as="li" key={e.id} delay={i * 0.1} x={-24} y={0} className="timeline__item">
              <span className="timeline__dot" aria-hidden="true" />
              <div className="timeline__card glass">
                <time>{e.period}</time>
                <h3>{e.title}</h3>
                <p>{e.place}</p>
                <strong className="grad-text">{e.detail}</strong>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal as="aside" delay={0.15} className="snapshot glass" aria-label="Academic snapshot">
          <h3>Academic snapshot</h3>
          <dl>
            <div><dt>CGPA</dt><dd className="grad-text">{stats.find((x) => x.label.startsWith('CGPA')).value} / 10</dd></div>
            <div><dt>Graduating</dt><dd className="grad-text">Jun 2027</dd></div>
            <div><dt>12th grade</dt><dd className="grad-text">91%</dd></div>
          </dl>
          <p className="muted">Core subjects</p>
          <ul className="chips">
            {skillGroups.find((g) => g.title === 'Core CS').items.map((i) => <li key={i.name} className="chip">{i.name}</li>)}
          </ul>
        </Reveal>
        </div>
      </div>
    </section>
  )
}
