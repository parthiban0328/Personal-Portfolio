import Reveal from './Reveal'

export default function SectionHeading({ title, subtitle, id }) {
  return (
    <Reveal className="section-heading">
      <h2 id={id}>{title}</h2>
      <span className="section-heading__bar" aria-hidden="true" />
      {subtitle && <p>{subtitle}</p>}
    </Reveal>
  )
}
