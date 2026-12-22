import { useEffect, useRef } from 'react'
import useMediaQuery from '../hooks/useMediaQuery'

const TRAIL = 9

/** Custom cursor: bright head + glowing trail. Not rendered on touch devices. */
export default function Cursor() {
  const touch = useMediaQuery('(hover: none), (pointer: coarse)')
  const nodes = useRef([])

  useEffect(() => {
    if (touch) return
    const root = document.documentElement
    root.classList.add('has-custom-cursor')
    const target = { x: -100, y: -100 }
    const pts = Array.from({ length: TRAIL }, () => ({ x: -100, y: -100 }))
    let raf

    const onMove = (e) => {
      target.x = e.clientX
      target.y = e.clientY
      const interactive = e.target.closest?.('a, button, input, textarea, select, label, [role="button"]')
      nodes.current[0]?.classList.toggle('is-hover', !!interactive)
    }
    const onLeave = () => nodes.current.forEach((n) => n && (n.style.opacity = 0))
    const onEnter = () => nodes.current.forEach((n, i) => n && (n.style.opacity = ''))

    const loop = () => {
      let prev = target
      pts.forEach((p, i) => {
        p.x += (prev.x - p.x) * (i === 0 ? 0.55 : 0.34)
        p.y += (prev.y - p.y) * (i === 0 ? 0.55 : 0.34)
        const n = nodes.current[i]
        if (n) n.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`
        prev = p
      })
      raf = requestAnimationFrame(loop)
    }
    loop()
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    return () => {
      cancelAnimationFrame(raf)
      root.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [touch])

  if (touch) return null
  return (
    <div className="cursor" aria-hidden="true">
      {Array.from({ length: TRAIL }, (_, i) => (
        <span
          key={i}
          ref={(el) => (nodes.current[i] = el)}
          className={i === 0 ? 'cursor__head' : 'cursor__trail'}
          style={i === 0 ? undefined : { width: 18 - i * 1.5, height: 18 - i * 1.5, opacity: 0.5 - i * 0.045 }}
        />
      ))}
    </div>
  )
}
