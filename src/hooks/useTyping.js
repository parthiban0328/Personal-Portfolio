import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

/** Typewriter that types and deletes each word in turn. Static first word if reduced motion is on. */
export default function useTyping(words, { type = 70, erase = 35, hold = 1400 } = {}) {
  const reduce = useReducedMotion()
  const [text, setText] = useState(reduce ? words[0] : '')
  useEffect(() => {
    if (reduce) { setText(words[0]); return }
    let wi = 0, ci = 0, deleting = false, timer
    const tick = () => {
      const word = words[wi]
      ci += deleting ? -1 : 1
      setText(word.slice(0, ci))
      let delay = deleting ? erase : type
      if (!deleting && ci === word.length) { deleting = true; delay = hold }
      else if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; delay = 350 }
      timer = setTimeout(tick, delay)
    }
    timer = setTimeout(tick, 500)
    return () => clearTimeout(timer)
  }, [words, reduce, type, erase, hold])
  return text
}
