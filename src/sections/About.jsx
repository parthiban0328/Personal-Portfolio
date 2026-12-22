import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { profile, stats } from '../data/profile'
import { EASE } from '../lib/motion'

function Counter({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const reduce = useReducedMotion()
  const [v, setV] = useState(reduce ? value : 0)

  useEffect(() => {
    if (reduce) return setV(value)
    if (!inView) return
    const controls = animate(0, value, { duration: 1.8, ease: EASE, onUpdate: setV })
    return () => controls.stop()
  }, [inView, value, reduce])

  return <span ref={ref}>{v.toFixed(decimals)}{suffix}</span>
}

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading id="about-title" title="About me" subtitle="A developer who likes shipping complete, working products." />
        <div className="about">
          <Reveal className="about__text">
            <p>{profile.summary}</p>
            <dl className="facts glass">
              <div><dt>Role</dt><dd>Full Stack Developer (Java, Spring Boot, React.js)</dd></div>
              <div><dt>Based in</dt><dd>{profile.location}</dd></div>
              <div><dt>Studying</dt><dd>B.Tech Artificial Intelligence & Data Science, Hindusthan Institute of Technology</dd></div>
              <div><dt>Graduating</dt><dd>June 2027</dd></div>
              <div><dt>Core stack</dt><dd>Java, Spring Boot, React.js, MySQL, Python, REST APIs</dd></div>
            </dl>
          </Reveal>
          <ul className="stats">
            {stats.map((s, i) => (
              <Reveal as="li" key={s.label} delay={i * 0.08} className="stat glass">
                <strong aria-label={`${s.value}${s.suffix} ${s.label}`}><Counter value={s.value} decimals={s.decimals} suffix={s.suffix} /></strong>
                <span>{s.label}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
