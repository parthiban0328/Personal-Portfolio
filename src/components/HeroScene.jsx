import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

const damp = THREE.MathUtils.damp

/** Soft particle field on a sphere shell. Rotates slowly; fewer points on lite devices. */
function Particles({ count }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.random() * 7
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [count])
  useFrame((_, dt) => { ref.current.rotation.y += dt * 0.025 })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#22D3EE" sizeAttenuation transparent opacity={0.75} depthWrite={false} />
    </points>
  )
}

/** Wireframe globe + satellites. Follows the pointer (parallax) and reacts to scroll. */
function Core({ lite }) {
  const group = useRef()
  const outer = useRef()
  const inner = useRef()
  const { size, viewport } = useThree()

  useFrame((state, dt) => {
    const desktop = size.width > 900
    const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1)
    const p = window.scrollY / max // 0 at top, 1 at bottom of the page
    const heroFade = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1)
    // The globe drifts from side to side as you scroll so the backdrop never feels static.
    const tx = (desktop ? viewport.width * 0.26 * Math.cos(p * Math.PI * 4) : 0) + state.pointer.x * 0.5
    const ty = Math.sin(p * Math.PI * 6) * viewport.height * 0.12 + (desktop ? 0 : viewport.height * 0.1) + state.pointer.y * 0.35
    const g = group.current
    g.position.x = damp(g.position.x, tx, 3, dt)
    g.position.y = damp(g.position.y, ty, 3, dt)
    g.rotation.x = damp(g.rotation.x, state.pointer.y * -0.35 + p * 8, 3, dt)
    g.rotation.y += dt * (0.12 + state.pointer.x * 0.15)
    const s = (desktop ? 1 : 0.7) * (1 - heroFade * 0.2)
    g.scale.setScalar(damp(g.scale.x, s, 3, dt))
    outer.current.rotation.z += dt * 0.05
    inner.current.rotation.y -= dt * 0.25
    inner.current.rotation.x += dt * 0.1
  })

  return (
    <group ref={group}>
      <mesh ref={outer}>
        <icosahedronGeometry args={[2, lite ? 1 : 2]} />
        <meshBasicMaterial color="#22D3EE" wireframe transparent opacity={0.32} />
      </mesh>
      <mesh ref={inner}>
        <icosahedronGeometry args={[1.25, 1]} />
        <meshBasicMaterial color="#8B5CF6" wireframe transparent opacity={0.65} />
      </mesh>
      <mesh rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.7, 0.012, 8, lite ? 80 : 160]} />
        <meshBasicMaterial color="#F472B6" transparent opacity={0.7} />
      </mesh>

      <Float speed={1.6} rotationIntensity={1.2} floatIntensity={1.4} position={[2.9, 1.2, 0]}>
        <mesh>
          <octahedronGeometry args={[0.32]} />
          <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={0.7} roughness={0.3} metalness={0.4} />
        </mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={1.6} floatIntensity={1.6} position={[-2.7, -1.0, 0.6]}>
        <mesh>
          <boxGeometry args={[0.42, 0.42, 0.42]} />
          <meshStandardMaterial color="#8B5CF6" emissive="#8B5CF6" emissiveIntensity={0.6} roughness={0.3} metalness={0.4} />
        </mesh>
      </Float>
      {!lite && (
        <Float speed={2} rotationIntensity={2} floatIntensity={1.2} position={[-0.8, 2.6, -0.5]}>
          <mesh>
            <torusKnotGeometry args={[0.22, 0.07, 80, 12]} />
            <meshStandardMaterial color="#F472B6" emissive="#F472B6" emissiveIntensity={0.5} roughness={0.35} />
          </mesh>
        </Float>
      )}
    </group>
  )
}

export default function HeroScene({ lite = false, active = true }) {
  return (
    <Canvas
      className="bg-canvas"
      eventSource={document.getElementById('root')}
      eventPrefix="client"
      dpr={lite ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 50 }}
      gl={{ antialias: !lite, alpha: true, powerPreference: 'high-performance' }}
      frameloop={active ? 'always' : 'never'}
      aria-hidden="true"
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 4, 5]} intensity={40} color="#22D3EE" />
      <pointLight position={[-5, -3, 3]} intensity={30} color="#8B5CF6" />
      <Particles count={lite ? 450 : 1600} />
      <Core lite={lite} />
    </Canvas>
  )
}
