import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { usePerformanceProfile, useTabVisible } from '../utils/performanceManager'

function seededRandom(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

function ChampagneParticleLayer({ count, color, size, speed, reduced }) {
  const pointsRef = useRef(null)

  const { geometry, material } = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const u = seededRandom(i + 1)
      const v = seededRandom(i + 101)
      const w = seededRandom(i + 1001)
      const theta = u * Math.PI * 2
      const phi = Math.acos(2 * v - 1)
      const r = 2.4 + Math.cbrt(w) * 5.2
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.65
      positions[i * 3 + 2] = r * Math.cos(phi)
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const mat = new THREE.PointsMaterial({
      color,
      size,
      transparent: true,
      opacity: 0.44,
      sizeAttenuation: true,
      depthWrite: false,
    })
    return { geometry: geo, material: mat }
  }, [count, color, size])

  useEffect(() => {
    return () => {
      geometry.dispose()
      material.dispose()
    }
  }, [geometry, material])

  useFrame((_, delta) => {
    if (reduced || !pointsRef.current) return
    const dt = Math.min(delta, 0.05)
    pointsRef.current.rotation.y += dt * speed
    pointsRef.current.rotation.x += dt * (speed * 0.4)
  })

  return <points ref={pointsRef} geometry={geometry} material={material} frustumCulled={false} />
}

function HallwayArchitecturalRings({ reduced }) {
  const outerRef = useRef(null)
  const innerRef = useRef(null)

  const { outerGeo, innerGeo, outerMat, innerMat } = useMemo(
    () => ({
      outerGeo: new THREE.TorusGeometry(4.35, 0.014, 6, 64),
      innerGeo: new THREE.TorusGeometry(3.45, 0.011, 6, 56),
      outerMat: new THREE.MeshBasicMaterial({
        color: '#E5C9A8',
        wireframe: true,
        transparent: true,
        opacity: 0.16,
      }),
      innerMat: new THREE.MeshBasicMaterial({
        color: '#B88C83',
        wireframe: true,
        transparent: true,
        opacity: 0.2,
      }),
    }),
    []
  )

  useEffect(() => {
    return () => {
      outerGeo.dispose()
      innerGeo.dispose()
      outerMat.dispose()
      innerMat.dispose()
    }
  }, [outerGeo, innerGeo, outerMat, innerMat])

  useFrame((_, delta) => {
    if (reduced) return
    const dt = Math.min(delta, 0.05)
    if (outerRef.current) outerRef.current.rotation.z += dt * 0.035
    if (innerRef.current) innerRef.current.rotation.z -= dt * 0.048
  })

  return (
    <group position={[0, 0.15, -2.4]} rotation={[Math.PI / 2.8, 0, 0]}>
      <mesh ref={outerRef} geometry={outerGeo} material={outerMat} />
      <mesh ref={innerRef} geometry={innerGeo} material={innerMat} rotation={[0.35, 0.2, 0]} />
    </group>
  )
}

function HallwayCameraRig({ mouseRef, reduced }) {
  useFrame((state) => {
    if (reduced) return
    const tx = mouseRef.current.x * 0.3
    const ty = mouseRef.current.y * 0.16
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, tx, 0.05)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, ty, 0.05)
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

export default function HallwayAtmosphere3D({ reduced = false, paused = false }) {
  const mouseRef = useRef({ x: 0, y: 0 })
  const perf = usePerformanceProfile()
  const tabVisible = useTabVisible()

  useEffect(() => {
    if (reduced || perf.isMobile) return undefined
    const onMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [reduced, perf.isMobile])

  const goldCount = Math.round(520 * perf.particleScale)
  const roseCount = Math.round(240 * perf.particleScale)
  const activeLoop = tabVisible && !paused && !reduced ? 'always' : 'demand'

  return (
    <div className="hallway-3d-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 48 }}
        dpr={perf.dpr}
        frameloop={activeLoop}
        gl={{ antialias: false, alpha: false, powerPreference: 'low-power', stencil: false }}
      >
        <color attach="background" args={['#17131C']} />
        <HallwayCameraRig mouseRef={mouseRef} reduced={reduced} />
        <HallwayArchitecturalRings reduced={reduced} />
        <ChampagneParticleLayer
          count={goldCount}
          color="#E5C9A8"
          size={0.028}
          speed={0.016}
          reduced={reduced}
        />
        <ChampagneParticleLayer
          count={roseCount}
          color="#B88C83"
          size={0.022}
          speed={-0.011}
          reduced={reduced}
        />
      </Canvas>
    </div>
  )
}
