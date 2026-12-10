import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'

function ChampagneTorusField({ reduced }) {
  const meshRef = useRef(null)

  useFrame((_, delta) => {
    if (reduced || !meshRef.current) return
    const dt = Math.min(delta, 0.05)
    meshRef.current.rotation.x += dt * 0.07
    meshRef.current.rotation.y += dt * 0.1
  })

  return (
    <Float speed={reduced ? 0 : 1.1} rotationIntensity={0.2} floatIntensity={0.3}>
      <mesh ref={meshRef} scale={1.75}>
        <torusKnotGeometry args={[1.1, 0.26, 120, 18]} />
        <meshBasicMaterial color="#E5C9A8" wireframe transparent opacity={0.11} />
      </mesh>
    </Float>
  )
}

export default function Contact3DCanvas({ reduced = false }) {
  return (
    <div className="contact-3d-bg" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        dpr={[1, 1.25]}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      >
        <ChampagneTorusField reduced={reduced} />
      </Canvas>
    </div>
  )
}
