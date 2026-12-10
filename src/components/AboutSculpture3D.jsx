import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function LuxuryMonolith({ mouseRef, reduced }) {
  const groupRef = useRef(null)
  const coreRef = useRef(null)
  const ring1Ref = useRef(null)
  const ring2Ref = useRef(null)

  const nodes = useMemo(() => {
    const arr = []
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2
      arr.push({
        pos: [Math.cos(a) * 2.25, Math.sin(a * 2) * 0.45, Math.sin(a) * 2.25],
        rose: i % 2 === 0,
      })
    }
    return arr
  }, [])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouseRef.current.x * 0.4,
        0.05
      )
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -mouseRef.current.y * 0.28,
        0.05
      )
    }
    if (reduced) return
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.2
      coreRef.current.rotation.z += dt * 0.08
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += dt * 0.22
    if (ring2Ref.current) ring2Ref.current.rotation.y -= dt * 0.18
  })

  return (
    <group ref={groupRef}>
      <Float speed={reduced ? 0 : 1.4} rotationIntensity={0.2} floatIntensity={0.4}>
        <group ref={coreRef}>
          <mesh>
            <dodecahedronGeometry args={[1.18, 0]} />
            <meshStandardMaterial
              color="#2D2236"
              emissive="#1A1221"
              emissiveIntensity={0.4}
              metalness={0.45}
              roughness={0.32}
              flatShading
            />
          </mesh>
          <mesh scale={1.14}>
            <icosahedronGeometry args={[1.18, 1]} />
            <meshBasicMaterial color="#E5C9A8" wireframe transparent opacity={0.55} />
          </mesh>
          <mesh scale={0.55}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#B88C83"
              emissive="#E5C9A8"
              emissiveIntensity={0.85}
              metalness={0.35}
              roughness={0.25}
            />
          </mesh>
        </group>

        <group ref={ring1Ref} rotation={[Math.PI / 3, 0.35, 0]}>
          <mesh>
            <torusGeometry args={[1.85, 0.022, 16, 120]} />
            <meshStandardMaterial
              color="#E5C9A8"
              emissive="#E5C9A8"
              emissiveIntensity={0.35}
              metalness={0.45}
              roughness={0.25}
            />
          </mesh>
        </group>

        <group ref={ring2Ref} rotation={[-Math.PI / 3.4, -0.4, 0.3]}>
          <mesh>
            <torusGeometry args={[2.25, 0.016, 14, 120]} />
            <meshStandardMaterial
              color="#B88C83"
              emissive="#B88C83"
              emissiveIntensity={0.35}
              metalness={0.4}
              roughness={0.3}
            />
          </mesh>
          {nodes.map((n, i) => (
            <mesh key={i} position={n.pos}>
              <octahedronGeometry args={[0.075, 0]} />
              <meshStandardMaterial
                color={n.rose ? '#B88C83' : '#E5C9A8'}
                emissive={n.rose ? '#B88C83' : '#E5C9A8'}
                emissiveIntensity={0.65}
              />
            </mesh>
          ))}
        </group>
      </Float>
    </group>
  )
}

export default function AboutSculpture3D({ reduced = false }) {
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <div className="about-sculpture-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[5, 6, 5]} intensity={2.1} color="#F1EAE1" />
        <pointLight position={[-4, -3, 4]} intensity={2.5} color="#E5C9A8" distance={14} />
        <pointLight position={[4, -4, -3]} intensity={1.8} color="#B88C83" distance={14} />
        <LuxuryMonolith mouseRef={mouseRef} reduced={reduced} />
      </Canvas>
    </div>
  )
}
