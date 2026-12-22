import { skillGroups } from '../data/profile'

const names = [...new Set(skillGroups.flatMap((g) => g.items.map((i) => i.name)))]

/** Slow scrolling strip of every skill. Decorative, so hidden from screen readers (the Skills section lists them). */
export default function Marquee() {
  const row = names.map((n) => <span key={n}>{n}</span>)
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">{row}{row}</div>
    </div>
  )
}
