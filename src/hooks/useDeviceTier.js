import { useMemo } from 'react'
import { useReducedMotion } from 'framer-motion'
import useMediaQuery from './useMediaQuery'

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch { return false }
}

/**
 * Decides how much 3D to render.
 *  canUse3D: false  -> show the lightweight animated gradient instead
 *  lite: true       -> fewer particles, lower DPR
 */
export default function useDeviceTier() {
  const reduce = useReducedMotion()
  const small = useMediaQuery('(max-width: 767px)')
  return useMemo(() => {
    const cores = navigator.hardwareConcurrency || 4
    const mem = navigator.deviceMemory || 4
    const lowEnd = cores <= 2 || mem <= 2
    return {
      canUse3D: !reduce && !lowEnd && hasWebGL(),
      lite: small || cores <= 4 || mem <= 4,
    }
  }, [reduce, small])
}
