import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Tilt from '../components/Tilt'
import { achievements } from '../data/profile'
import { icons } from '../lib/icons'

export default function Achievements() {
  return (
    <section id="achievements" className="section" aria-labelledby="ach-title">
      <div className="container">
        <SectionHeading id="ach-title" title="Achievements" />
        <ul className="card-grid card-grid--4">
          {achievements.map((a, i) => {
            const Icon = icons[a.icon]
            return (
              <Reveal as="li" key={a.title} delay={i * 0.08}>
                <Tilt className="info-card glass">
                  <Icon className="info-card__icon info-card__icon--pink" aria-hidden="true" />
                  <h3>{a.title}</h3>
                  <p>{a.note}</p>
                </Tilt>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
