import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'

function SubtleTorusField({ reduced }) {
  const meshRef = useRef(null)

  useFrame((_, delta) => {
    if (reduced || !meshRef.current) return
    const dt = Math.min(delta, 0.05)
    meshRef.current.rotation.x += dt * 0.08
    meshRef.current.rotation.y += dt * 0.12
  })

  return (
    <Float speed={reduced ? 0 : 1.2} rotationIntensity={0.2} floatIntensity={0.35}>
      <mesh ref={meshRef} scale={1.65}>
        <torusKnotGeometry args={[1.1, 0.28, 120, 18]} />
        <meshBasicMaterial color="#C6FF4D" wireframe transparent opacity={0.12} />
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
        <SubtleTorusField reduced={reduced} />
      </Canvas>
    </div>
  )
}
