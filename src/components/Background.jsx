import { lazy, Suspense, useEffect, useState } from 'react'
import ErrorBoundary from './ErrorBoundary'
import useDeviceTier from '../hooks/useDeviceTier'

// Code-split so text and photo paint before Three.js loads.
const Scene = lazy(() => import('./HeroScene'))
const Fallback = () => <div className="bg-fallback"><i /><i /><i /></div>

/** Page-wide fixed backdrop: the 3D scene (or a lightweight gradient) stays behind every section. */
export default function Background({ ready }) {
  const { canUse3D, lite } = useDeviceTier()
  const [tabVisible, setTabVisible] = useState(true)

  useEffect(() => {
    const on = () => setTabVisible(!document.hidden)
    document.addEventListener('visibilitychange', on)
    return () => document.removeEventListener('visibilitychange', on)
  }, [])

  return (
    <div className="site-bg" aria-hidden="true">
      {canUse3D ? (
        <ErrorBoundary fallback={<Fallback />}>
          <Suspense fallback={<Fallback />}>
            <Scene lite={lite} active={ready && tabVisible} />
          </Suspense>
        </ErrorBoundary>
      ) : (
        <Fallback />
      )}
    </div>
  )
}
