import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import useMediaQuery from '../hooks/useMediaQuery'

/** 3D tilt on hover with a moving glare. Renders a plain div on touch devices / reduced motion. */
export default function Tilt({ children, className = '', max = 9, glare = true, scale = 1.02, ...rest }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const touch = useMediaQuery('(hover: none)')
  const rx = useSpring(useMotionValue(0), { stiffness: 220, damping: 22 })
  const ry = useSpring(useMotionValue(0), { stiffness: 220, damping: 22 })
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const glareBg = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.16), transparent 55%)`

  if (reduce || touch) return <div className={className} {...rest}>{children}</div>

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 2 * max)
    rx.set(-(py - 0.5) * 2 * max)
    gx.set(px * 100)
    gy.set(py * 100)
  }
  const onLeave = () => { rx.set(0); ry.set(0) }

  return (
    <motion.div
      ref={ref}
      className={`tilt ${className}`}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900, transformStyle: 'preserve-3d' }}
      whileHover={{ scale }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      {...rest}
    >
      {children}
      {glare && <motion.span className="tilt__glare" style={{ background: glareBg }} aria-hidden="true" />}
    </motion.div>
  )
}
