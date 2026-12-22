import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../lib/motion'

/** Scroll-triggered fade + slide. Pass `delay` to stagger siblings. */
export default function Reveal({ children, delay = 0, y = 26, x = 0, as = 'div', className = '', ...rest }) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
