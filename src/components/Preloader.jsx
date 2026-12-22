import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../lib/motion'

/** Short branded loader. Calls onDone when finished, then the page reveals. */
export default function Preloader({ onDone }) {
  const reduce = useReducedMotion()
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const total = reduce ? 250 : 1300
    const start = performance.now()
    let raf
    const step = (now) => {
      const t = Math.min((now - start) / total, 1)
      setPct(Math.round(100 * (1 - Math.pow(1 - t, 3))))
      if (t < 1) raf = requestAnimationFrame(step)
      else setTimeout(onDone, 150)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [onDone, reduce])

  return (
    <motion.div
      className="preloader"
      role="status"
      aria-label="Loading portfolio"
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <div className="preloader__mark" aria-hidden="true">PM</div>
      <div className="preloader__bar" aria-hidden="true"><span style={{ transform: `scaleX(${pct / 100})` }} /></div>
      <p className="preloader__pct">{pct}%</p>
    </motion.div>
  )
}
