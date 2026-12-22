import { FaCertificate, FaExternalLinkAlt } from 'react-icons/fa'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Tilt from '../components/Tilt'
import { certifications } from '../data/profile'

export default function Certifications() {
  return (
    <section id="certifications" className="section" aria-labelledby="cert-title">
      <div className="container">
        <SectionHeading id="cert-title" title="Certifications" />
        <ul className="card-grid card-grid--4">
          {certifications.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.08}>
              <Tilt className="info-card glass glow-border">
                <FaCertificate className="info-card__icon" aria-hidden="true" />
                <h3>{c.title}</h3>
                <p>{c.issuer}</p>
                {c.url && <a href={c.url} target="_blank" rel="noopener noreferrer" className="link">View certificate <FaExternalLinkAlt aria-hidden="true" /></a>}
              </Tilt>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
