import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, PointMaterial, Points } from '@react-three/drei'
import * as THREE from 'three'
import * as random from 'maath/random/dist/maath-random.esm'

function KineticGyroSculpture({ mouseRef, scrollRef, reduced }) {
  const rootRef = useRef(null)
  const coreRef = useRef(null)
  const ringARef = useRef(null)
  const ringBRef = useRef(null)
  const satellitesRef = useRef(null)

  const satellites = useMemo(() => {
    const items = []
    const count = 8
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2
      const radius = 2.65 + (i % 2) * 0.45
      const yOffset = Math.sin(angle * 2) * 0.65
      items.push({
        position: [Math.cos(angle) * radius, yOffset, Math.sin(angle) * radius],
        scale: i % 2 === 0 ? 0.11 : 0.075,
        isLime: i % 3 === 0,
      })
    }
    return items
  }, [])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const mx = mouseRef.current.x
    const my = mouseRef.current.y
    const scrollProgress = scrollRef.current

    if (rootRef.current) {
      const targetRotY = mx * 0.42 + scrollProgress * 1.4
      const targetRotX = -my * 0.28 + scrollProgress * 0.45
      const targetY = -scrollProgress * 0.65

      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, 0.06)
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, 0.06)
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, 0.06)
    }

    if (reduced) return

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.22
      coreRef.current.rotation.z += dt * 0.1
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.3
      ringARef.current.rotation.x += dt * 0.08
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y -= dt * 0.26
      ringBRef.current.rotation.z -= dt * 0.12
    }
    if (satellitesRef.current) {
      satellitesRef.current.rotation.y -= dt * 0.18
    }
  })

  return (
    <group ref={rootRef}>
      <Float
        speed={reduced ? 0 : 1.6}
        rotationIntensity={reduced ? 0 : 0.25}
        floatIntensity={reduced ? 0 : 0.5}
      >
        {/* Inner sculpted obsidian core */}
        <group ref={coreRef}>
          <mesh castShadow receiveShadow>
            <icosahedronGeometry args={[1.22, 1]} />
            <meshPhysicalMaterial
              color="#141419"
              metalness={0.92}
              roughness={0.18}
              clearcoat={1}
              clearcoatRoughness={0.12}
              flatShading
            />
          </mesh>

          {/* Outer precision electric-lime wireframe cage */}
          <mesh scale={1.12}>
            <icosahedronGeometry args={[1.22, 1]} />
            <meshBasicMaterial
              color="#C6FF4D"
              wireframe
              transparent
              opacity={0.42}
            />
          </mesh>

          {/* Inner glowing core heart */}
          <mesh scale={0.58}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#C6FF4D"
              emissive="#C6FF4D"
              emissiveIntensity={1.25}
              metalness={0.4}
              roughness={0.2}
            />
          </mesh>
        </group>

        {/* Orbital gimbal ring 1 */}
        <group ref={ringARef} rotation={[Math.PI / 3.2, 0.3, 0]}>
          <mesh>
            <torusGeometry args={[1.95, 0.022, 16, 120]} />
            <meshStandardMaterial color="#D4D4DC" metalness={0.95} roughness={0.2} />
          </mesh>
          <mesh position={[1.95, 0, 0]}>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshStandardMaterial color="#C6FF4D" emissive="#C6FF4D" emissiveIntensity={1.8} />
          </mesh>
        </group>

        {/* Orbital gimbal ring 2 */}
        <group ref={ringBRef} rotation={[-Math.PI / 3.8, -0.5, 0.4]}>
          <mesh>
            <torusGeometry args={[2.35, 0.014, 12, 120]} />
            <meshStandardMaterial color="#C6FF4D" emissive="#C6FF4D" emissiveIntensity={0.45} transparent opacity={0.65} />
          </mesh>
          <mesh position={[-2.35, 0, 0]}>
            <octahedronGeometry args={[0.08, 0]} />
            <meshStandardMaterial color="#F5F5F0" emissive="#F5F5F0" emissiveIntensity={0.7} />
          </mesh>
        </group>

        {/* Floating geometric satellites */}
        <group ref={satellitesRef}>
          {satellites.map((sat, i) => (
            <mesh key={i} position={sat.position} scale={sat.scale}>
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color={sat.isLime ? '#C6FF4D' : '#92929B'}
                emissive={sat.isLime ? '#C6FF4D' : '#000000'}
                emissiveIntensity={sat.isLime ? 1.1 : 0}
                metalness={0.85}
                roughness={0.25}
              />
            </mesh>
          ))}
        </group>
      </Float>
    </group>
  )
}

function AmbientField({ count = 1400, reduced }) {
  const ref = useRef(null)
  const positions = useMemo(() => {
    return random.inSphere(new Float32Array(count * 3), { radius: 8.5 })
  }, [count])

  useFrame((_, delta) => {
    if (reduced || !ref.current) return
    ref.current.rotation.y += Math.min(delta, 0.05) * 0.025
    ref.current.rotation.x += Math.min(delta, 0.05) * 0.012
  })

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#D4D4DC"
        size={0.022}
        sizeAttenuation
        depthWrite={false}
        opacity={0.45}
      />
    </Points>
  )
}

export default function Hero3DCanvas({ reduced = false, isMobile = false }) {
  const mouseRef = useRef({ x: 0, y: 0 })
  const scrollRef = useRef(0)

  useEffect(() => {
    const onMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }

    const onScroll = () => {
      const vh = window.innerHeight || 900
      scrollRef.current = Math.min(1.5, Math.max(0, window.scrollY / vh))
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <div className="hero-3d-wrap" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, isMobile ? 7.2 : 6.2], fov: 42 }}
        dpr={isMobile ? [1, 1.25] : [1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[6, 6, 5]} intensity={2.2} color="#F5F5F0" />
        <pointLight position={[-5, -3, 4]} intensity={3.2} color="#C6FF4D" distance={14} />
        <pointLight position={[4, -5, -4]} intensity={1.6} color="#92929B" distance={14} />

        <AmbientField count={isMobile ? 550 : 1300} reduced={reduced} />
        <KineticGyroSculpture mouseRef={mouseRef} scrollRef={scrollRef} reduced={reduced} />
      </Canvas>
    </div>
  )
}
