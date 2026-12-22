import { FaArrowUp } from 'react-icons/fa'
import { icons } from '../lib/icons'
import { profile, socials } from '../data/profile'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p className="footer__name">{profile.name}</p>
          <p className="footer__copy">© {new Date().getFullYear()} {profile.name}. Built with React, Three.js and Framer Motion.</p>
        </div>
        <ul className="socials" aria-label="Social links">
          {socials.map((s) => {
            const Icon = icons[s.id]
            return (
              <li key={s.id}>
                <a href={s.url} target={s.id === 'email' ? undefined : '_blank'} rel="noopener noreferrer" aria-label={s.label} className="icon-btn">
                  <Icon aria-hidden="true" />
                </a>
              </li>
            )
          })}
        </ul>
        <a href="#home" className="btn btn--ghost footer__top"><FaArrowUp aria-hidden="true" /> Back to top</a>
      </div>
    </footer>
  )
}
