import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { usePerformanceProfile, useTabVisible } from '../utils/performanceManager'

function seeded(n) {
  const x = Math.sin(n * 45.123 + 31.7) * 43758.5453
  return x - Math.floor(x)
}

function WorkshopEnvironment({ mouseRef, scrollRef, activeColorRef, particleScale, reduced }) {
  const pillarsRef = useRef(null)
  const pedestalsRef = useRef(null)
  const artifactRef = useRef(null)
  const ringRef = useRef(null)
  const wireMatRef = useRef(null)
  const dustRef = useRef(null)

  const pillarCount = 10
  const pedestalCount = 6

  const {
    pillarGeo,
    pillarMat,
    pedGeo,
    pedMat,
    floorGeo,
    floorMat,
    artGeo,
    artMat,
    wireGeo,
    wireMat,
    ringGeo,
    ringMat,
    dustGeo,
    dustMat,
    pillarMatrices,
    pedMatrices,
  } = useMemo(() => {
    const dummy = new THREE.Object3D()
    const pMatrices = []
    for (let i = 0; i < 5; i++) {
      const z = -1.5 - i * 3.6
      for (const side of [-1, 1]) {
        dummy.position.set(side * 4.6, 0.2, z)
        dummy.rotation.set(0, 0, side * 0.08)
        dummy.scale.set(1, 1, 1)
        dummy.updateMatrix()
        pMatrices.push(dummy.matrix.clone())
      }
    }

    const pedM = []
    for (let i = 0; i < 3; i++) {
      const z = -2.2 - i * 4.6
      for (const side of [-1, 1]) {
        dummy.position.set(side * 3.2, -1.65, z)
        dummy.rotation.set(0, side * 0.25, 0)
        dummy.scale.set(1, 1, 1)
        dummy.updateMatrix()
        pedM.push(dummy.matrix.clone())
      }
    }

    const dCount = Math.max(80, Math.round(280 * particleScale))
    const dPos = new Float32Array(dCount * 3)
    for (let i = 0; i < dCount; i++) {
      dPos[i * 3] = (seeded(i * 3 + 1) - 0.5) * 8.4
      dPos[i * 3 + 1] = (seeded(i * 3 + 2) - 0.5) * 4.6
      dPos[i * 3 + 2] = 1.5 - seeded(i * 3 + 3) * 18
    }
    const dGeo = new THREE.BufferGeometry()
    dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3))

    return {
      pillarGeo: new THREE.BoxGeometry(0.28, 5.4, 0.28),
      pillarMat: new THREE.MeshStandardMaterial({
        color: '#251E2D',
        roughness: 0.48,
        metalness: 0.35,
      }),
      pedGeo: new THREE.CylinderGeometry(0.42, 0.52, 1.1, 8),
      pedMat: new THREE.MeshStandardMaterial({
        color: '#2B2233',
        roughness: 0.42,
        metalness: 0.38,
      }),
      floorGeo: new THREE.PlaneGeometry(16, 28),
      floorMat: new THREE.MeshStandardMaterial({
        color: '#18131E',
        roughness: 0.35,
        metalness: 0.35,
      }),
      artGeo: new THREE.OctahedronGeometry(0.95, 0),
      artMat: new THREE.MeshStandardMaterial({
        color: '#2E2438',
        emissive: '#B88C83',
        emissiveIntensity: 0.32,
        metalness: 0.48,
        roughness: 0.26,
        flatShading: true,
      }),
      wireGeo: new THREE.IcosahedronGeometry(1.22, 1),
      wireMat: new THREE.MeshBasicMaterial({
        color: '#E5C9A8',
        wireframe: true,
        transparent: true,
        opacity: 0.56,
      }),
      ringGeo: new THREE.TorusGeometry(1.62, 0.02, 10, 72),
      ringMat: new THREE.MeshBasicMaterial({
        color: '#B88C83',
        transparent: true,
        opacity: 0.82,
      }),
      dustGeo: dGeo,
      dustMat: new THREE.PointsMaterial({
        color: '#E5C9A8',
        size: 0.028,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
      }),
      pillarMatrices: pMatrices,
      pedMatrices: pedM,
    }
  }, [particleScale])

  useEffect(() => {
    if (pillarsRef.current) {
      pillarMatrices.forEach((m, i) => pillarsRef.current.setMatrixAt(i, m))
      pillarsRef.current.instanceMatrix.needsUpdate = true
    }
    if (pedestalsRef.current) {
      pedMatrices.forEach((m, i) => pedestalsRef.current.setMatrixAt(i, m))
      pedestalsRef.current.instanceMatrix.needsUpdate = true
    }
  }, [pillarMatrices, pedMatrices])

  useEffect(() => {
    return () => {
      pillarGeo.dispose()
      pillarMat.dispose()
      pedGeo.dispose()
      pedMat.dispose()
      floorGeo.dispose()
      floorMat.dispose()
      artGeo.dispose()
      artMat.dispose()
      wireGeo.dispose()
      wireMat.dispose()
      ringGeo.dispose()
      ringMat.dispose()
      dustGeo.dispose()
      dustMat.dispose()
    }
  }, [
    pillarGeo,
    pillarMat,
    pedGeo,
    pedMat,
    floorGeo,
    floorMat,
    artGeo,
    artMat,
    wireGeo,
    wireMat,
    ringGeo,
    ringMat,
    dustGeo,
    dustMat,
  ])

  const targetColor = useMemo(() => new THREE.Color('#E5C9A8'), [])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const scrollP = scrollRef.current
    const mx = mouseRef.current.x
    const my = mouseRef.current.y

    const targetZ = 4.9 - scrollP * 8.0
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, mx * 0.45, 0.05)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 0.25 + my * 0.22, 0.05)
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.06)
    state.camera.lookAt(mx * 0.16, 0.15, targetZ - 6)

    if (wireMatRef.current) {
      targetColor.set(activeColorRef.current || '#E5C9A8')
      wireMatRef.current.color.lerp(targetColor, 0.08)
    }

    if (reduced) return

    if (artifactRef.current) {
      artifactRef.current.rotation.y += dt * 0.24
      artifactRef.current.rotation.x += dt * 0.1
      artifactRef.current.position.y = 1.05 + Math.sin(state.clock.elapsedTime * 1.25) * 0.09
    }
    if (ringRef.current) ringRef.current.rotation.z -= dt * 0.28
    if (dustRef.current) dustRef.current.rotation.y += dt * 0.015
  })

  return (
    <group>
      <fog attach="fog" args={['#17131C', 6, 22]} />
      <ambientLight intensity={0.42} color="#A69AA8" />
      <pointLight position={[2.2, 2.8, 1]} intensity={4.2} color="#E5C9A8" distance={15} />
      <pointLight position={[-3, 2, -7.5]} intensity={3.2} color="#B88C83" distance={13} />

      <mesh
        geometry={floorGeo}
        material={floorMat}
        position={[0, -2.2, -7]}
        rotation={[-Math.PI / 2, 0, 0]}
      />

      <instancedMesh ref={pillarsRef} args={[pillarGeo, pillarMat, pillarCount]} />
      <instancedMesh ref={pedestalsRef} args={[pedGeo, pedMat, pedestalCount]} />

      {/* Central Workshop Prototype Artifact */}
      <group ref={artifactRef} position={[1.55, 1.05, -1.0]} scale={1.12}>
        <mesh geometry={artGeo} material={artMat} />
        <mesh geometry={wireGeo}>
          <primitive object={wireMat} ref={wireMatRef} attach="material" />
        </mesh>
        <mesh ref={ringRef} geometry={ringGeo} material={ringMat} rotation={[Math.PI / 3.2, 0.4, 0]} />
      </group>

      <points ref={dustRef} geometry={dustGeo} material={dustMat} frustumCulled={false} />
    </group>
  )
}

export default function WorkshopScene3D({ activeColor = '#E5C9A8', reduced = false }) {
  const perf = usePerformanceProfile()
  const tabVisible = useTabVisible()
  const mouseRef = useRef({ x: 0, y: 0 })
  const scrollRef = useRef(0)
  const activeColorRef = useRef(activeColor)

  useEffect(() => {
    activeColorRef.current = activeColor
  }, [activeColor])

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scrollRef.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
    }
    const onMove = (e) => {
      if (perf.isMobile) return
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('mousemove', onMove, { passive: true })
    onScroll()

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('mousemove', onMove)
    }
  }, [perf.isMobile])

  return (
    <div className="room-3d-backdrop" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.25, 4.9], fov: 48 }}
        dpr={perf.dpr}
        frameloop={tabVisible && !reduced ? 'always' : 'demand'}
        gl={{ antialias: !perf.isMobile, alpha: true, powerPreference: 'low-power' }}
      >
        <WorkshopEnvironment
          mouseRef={mouseRef}
          scrollRef={scrollRef}
          activeColorRef={activeColorRef}
          particleScale={perf.particleScale}
          reduced={reduced}
        />
      </Canvas>
    </div>
  )
}
