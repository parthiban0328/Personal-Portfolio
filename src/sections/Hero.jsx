import { motion } from 'framer-motion'
import { FaChevronDown } from 'react-icons/fa'
import Tilt from '../components/Tilt'
import MagneticButton from '../components/MagneticButton'
import useTyping from '../hooks/useTyping'
import { profile } from '../data/profile'
import { EASE } from '../lib/motion'
import profileImg from '../assets/profile.jpg'

export default function Hero({ ready }) {
  const typed = useTyping(profile.typingRoles)
  const item = (i) => ({
    initial: { opacity: 0, y: 30 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.9, delay: 0.1 + i * 0.12, ease: EASE },
  })

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="container hero__inner">
        <div className="hero__text">
          <motion.p className="hero__hello" {...item(0)}>Hi, I'm</motion.p>
          <motion.h1 {...item(1)}>{profile.name}</motion.h1>
          <motion.p className="hero__role" {...item(2)} aria-label={profile.typingRoles.join(', ')}>
            <span aria-hidden="true" className="grad-text">{typed}</span>
            <span className="caret" aria-hidden="true" />
          </motion.p>
          <motion.p className="hero__lede" {...item(3)}>
            I build full-stack web apps with Java, Spring Boot, React.js and MySQL, and I'm graduating in 2027 with a B.Tech in AI & Data Science.
          </motion.p>
          <motion.div className="hero__cta" {...item(4)}>
            <MagneticButton as="a" href="#projects">View Projects</MagneticButton>
            <MagneticButton as="a" href="#contact" variant="ghost">Contact Me</MagneticButton>
          </motion.div>
        </div>

        <motion.div
          className="hero__photo"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={ready ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
        >
          <Tilt max={12} scale={1.03} glare>
            <div className="photo-frame">
              <span className="photo-frame__ring" aria-hidden="true" />
              <img src={profileImg} alt="Portrait of Parthiban M in a black blazer and white shirt" width="360" height="360" fetchPriority="high" />
            </div>
          </Tilt>
        </motion.div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll down to About">
        <span>Scroll</span>
        <FaChevronDown aria-hidden="true" />
      </a>
    </section>
  )
}
