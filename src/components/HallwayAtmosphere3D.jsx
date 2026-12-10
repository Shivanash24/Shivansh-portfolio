import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PointMaterial, Points } from '@react-three/drei'
import * as THREE from 'three'
import * as random from 'maath/random/dist/maath-random.esm'

function ChampagneDust({ count = 900, color = '#E5C9A8', size = 0.02, speed = 0.018, reduced }) {
  const ref = useRef(null)
  const positions = useMemo(() => {
    return random.inSphere(new Float32Array(count * 3), { radius: 7.5 })
  }, [count])

  useFrame((_, delta) => {
    if (reduced || !ref.current) return
    const dt = Math.min(delta, 0.05)
    ref.current.rotation.y += dt * speed
    ref.current.rotation.x += dt * (speed * 0.45)
  })

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={color}
        size={size}
        sizeAttenuation
        depthWrite={false}
        opacity={0.42}
      />
    </Points>
  )
}

function CameraDrift({ mouseRef, reduced }) {
  useFrame((state) => {
    if (reduced) return
    const targetX = mouseRef.current.x * 0.35
    const targetY = mouseRef.current.y * 0.18
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.04)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.04)
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

export default function HallwayAtmosphere3D({ reduced = false, isMobile = false }) {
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
    <div className="hallway-3d-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 48 }}
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      >
        <CameraDrift mouseRef={mouseRef} reduced={reduced} />
        <ChampagneDust count={isMobile ? 350 : 850} color="#E5C9A8" size={0.022} speed={0.018} reduced={reduced} />
        <ChampagneDust count={isMobile ? 160 : 380} color="#B88C83" size={0.018} speed={-0.012} reduced={reduced} />
      </Canvas>
    </div>
  )
}
