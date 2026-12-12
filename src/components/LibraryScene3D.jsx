import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { usePerformanceProfile } from '../utils/performanceManager'

function seeded(n) {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

function LibraryArchitecture({ mouseRef, scrollRef, particleScale, reduced }) {
  const astrolabeRef = useRef(null)
  const ringARef = useRef(null)
  const ringBRef = useRef(null)
  const dustRef = useRef(null)
  const shelvesRef = useRef(null)
  const booksRef = useRef(null)
  const lampsRef = useRef(null)

  const shelfCount = 12 // 6 left bays + 6 right bays
  const bookCount = 168
  const lampCount = 8

  const {
    shelfGeo,
    shelfMat,
    bookGeo,
    bookMat,
    lampGeo,
    lampMat,
    floorGeo,
    floorMat,
    coreGeo,
    coreMat,
    cageGeo,
    cageMat,
    ringGeo,
    ringMat,
    dustGeo,
    dustMat,
    shelfMatrices,
    bookTransforms,
    lampMatrices,
  } = useMemo(() => {
    const dummy = new THREE.Object3D()
    const sMatrices = []
    for (let bay = 0; bay < 6; bay++) {
      const z = -1.5 - bay * 3.1
      for (const side of [-1, 1]) {
        dummy.position.set(side * 4.4, 0.2, z)
        dummy.rotation.set(0, side > 0 ? -Math.PI / 2 : Math.PI / 2, 0)
        dummy.scale.set(1, 1, 1)
        dummy.updateMatrix()
        sMatrices.push(dummy.matrix.clone())
      }
    }

    const bTransforms = []
    const bookColors = [
      new THREE.Color('#34283D'),
      new THREE.Color('#B88C83'),
      new THREE.Color('#E5C9A8'),
      new THREE.Color('#2B2133'),
      new THREE.Color('#6F525C'),
    ]
    let idx = 0
    for (let bay = 0; bay < 6; bay++) {
      const zCenter = -1.5 - bay * 3.1
      for (const side of [-1, 1]) {
        for (let row = 0; row < 2; row++) {
          const y = -0.9 + row * 1.65
          for (let b = 0; b < 7; b++) {
            const z = zCenter - 0.9 + b * 0.29
            const h = 0.65 + seeded(idx + 11) * 0.45
            dummy.position.set(side * 4.02, y + h * 0.5, z)
            dummy.rotation.set(0, 0, (seeded(idx + 3) - 0.5) * 0.06)
            dummy.scale.set(0.32, h, 0.2)
            dummy.updateMatrix()
            bTransforms.push({
              matrix: dummy.matrix.clone(),
              color: bookColors[idx % bookColors.length],
            })
            idx++
          }
        }
      }
    }

    const lMatrices = []
    for (let i = 0; i < 4; i++) {
      const z = -2.4 - i * 4.4
      for (const side of [-1, 1]) {
        dummy.position.set(side * 3.85, 1.92, z)
        dummy.rotation.set(0, 0, 0)
        dummy.scale.set(1, 1, 1)
        dummy.updateMatrix()
        lMatrices.push(dummy.matrix.clone())
      }
    }

    const dCount = Math.max(90, Math.round(320 * particleScale))
    const dPos = new Float32Array(dCount * 3)
    for (let i = 0; i < dCount; i++) {
      dPos[i * 3] = (seeded(i * 3 + 1) - 0.5) * 7.5
      dPos[i * 3 + 1] = (seeded(i * 3 + 2) - 0.5) * 4.8
      dPos[i * 3 + 2] = 1.5 - seeded(i * 3 + 3) * 18
    }
    const dGeo = new THREE.BufferGeometry()
    dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3))

    return {
      shelfGeo: new THREE.BoxGeometry(2.4, 4.6, 0.55),
      shelfMat: new THREE.MeshLambertMaterial({ color: '#211B27' }),
      bookGeo: new THREE.BoxGeometry(1, 1, 1),
      bookMat: new THREE.MeshLambertMaterial({ color: '#FFFFFF' }),
      lampGeo: new THREE.CylinderGeometry(0.036, 0.056, 0.24, 8),
      lampMat: new THREE.MeshLambertMaterial({
        color: '#C8A37A',
        emissive: '#B88C83',
        emissiveIntensity: 0.45,
      }),
      floorGeo: new THREE.PlaneGeometry(16, 28),
      floorMat: new THREE.MeshLambertMaterial({ color: '#19141F' }),
      coreGeo: new THREE.DodecahedronGeometry(0.88, 0),
      coreMat: new THREE.MeshLambertMaterial({
        color: '#2B2133',
        emissive: '#1B1322',
        emissiveIntensity: 0.45,
        flatShading: true,
      }),
      cageGeo: new THREE.IcosahedronGeometry(1.06, 1),
      cageMat: new THREE.MeshBasicMaterial({
        color: '#E5C9A8',
        wireframe: true,
        transparent: true,
        opacity: 0.48,
      }),
      ringGeo: new THREE.TorusGeometry(1.42, 0.016, 10, 72),
      ringMat: new THREE.MeshBasicMaterial({ color: '#B88C83', transparent: true, opacity: 0.75 }),
      dustGeo: dGeo,
      dustMat: new THREE.PointsMaterial({
        color: '#E5C9A8',
        size: 0.032,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      }),
      shelfMatrices: sMatrices,
      bookTransforms: bTransforms,
      lampMatrices: lMatrices,
    }
  }, [particleScale])

  useEffect(() => {
    if (shelvesRef.current) {
      shelfMatrices.forEach((m, i) => shelvesRef.current.setMatrixAt(i, m))
      shelvesRef.current.instanceMatrix.needsUpdate = true
    }
    if (booksRef.current) {
      bookTransforms.forEach((b, i) => {
        booksRef.current.setMatrixAt(i, b.matrix)
        booksRef.current.setColorAt(i, b.color)
      })
      booksRef.current.instanceMatrix.needsUpdate = true
      if (booksRef.current.instanceColor) booksRef.current.instanceColor.needsUpdate = true
    }
    if (lampsRef.current) {
      lampMatrices.forEach((m, i) => lampsRef.current.setMatrixAt(i, m))
      lampsRef.current.instanceMatrix.needsUpdate = true
    }
  }, [shelfMatrices, bookTransforms, lampMatrices])

  useEffect(() => {
    return () => {
      shelfGeo.dispose()
      shelfMat.dispose()
      bookGeo.dispose()
      bookMat.dispose()
      lampGeo.dispose()
      lampMat.dispose()
      floorGeo.dispose()
      floorMat.dispose()
      coreGeo.dispose()
      coreMat.dispose()
      cageGeo.dispose()
      cageMat.dispose()
      ringGeo.dispose()
      ringMat.dispose()
      dustGeo.dispose()
      dustMat.dispose()
    }
  }, [
    shelfGeo,
    shelfMat,
    bookGeo,
    bookMat,
    lampGeo,
    lampMat,
    floorGeo,
    floorMat,
    coreGeo,
    coreMat,
    cageGeo,
    cageMat,
    ringGeo,
    ringMat,
    dustGeo,
    dustMat,
  ])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const scrollP = scrollRef.current
    const mx = mouseRef.current.x
    const my = mouseRef.current.y

    // Walk camera down the luxury library aisle as visitor scrolls
    const targetZ = 4.6 - scrollP * 8.5
    const targetX = mx * 0.42
    const targetY = 0.25 + my * 0.22
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.06)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.06)
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.06)
    state.camera.lookAt(mx * 0.15, 0.1, targetZ - 6)

    if (reduced) return

    if (astrolabeRef.current) {
      astrolabeRef.current.rotation.y += dt * 0.2
      astrolabeRef.current.position.y = 0.25 + Math.sin(state.clock.elapsedTime * 1.1) * 0.08
    }
    if (ringARef.current) ringARef.current.rotation.z += dt * 0.24
    if (ringBRef.current) ringBRef.current.rotation.y -= dt * 0.18
    if (dustRef.current) dustRef.current.rotation.y += dt * 0.015
  })

  return (
    <group>
      <ambientLight intensity={0.85} color="#C9BACF" />
      <directionalLight position={[2, 5, 3]} intensity={1.6} color="#E5C9A8" />

      {/* Instanced Bookshelves, Books & Brass Sconces */}
      <instancedMesh ref={shelvesRef} args={[shelfGeo, shelfMat, shelfCount]} />
      <instancedMesh ref={booksRef} args={[bookGeo, bookMat, bookCount]} />
      <instancedMesh ref={lampsRef} args={[lampGeo, lampMat, lampCount]} />

      {/* Central Library Astrolabe Monolith */}
      <group ref={astrolabeRef} position={[1.85, 0.45, -0.8]}>
        <mesh geometry={coreGeo} material={coreMat} />
        <mesh geometry={cageGeo} material={cageMat} />
        <mesh ref={ringARef} geometry={ringGeo} material={ringMat} rotation={[Math.PI / 3, 0.3, 0]} />
        <mesh
          ref={ringBRef}
          geometry={ringGeo}
          material={ringMat}
          scale={1.18}
          rotation={[-Math.PI / 3.2, -0.45, 0.2]}
        />
      </group>

      {/* Atmospheric Library Dust */}
      <points ref={dustRef} geometry={dustGeo} material={dustMat} frustumCulled={false} />
    </group>
  )
}

function LibraryDemandDriver({ mouseRef, scrollRef, reduced, isMobile }) {
  const { invalidate } = useThree()

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scrollRef.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      invalidate()
    }
    const onMove = (e) => {
      if (isMobile || reduced) return
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
      invalidate()
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('mousemove', onMove, { passive: true })
    onScroll()

    // Initial short entrance settle frames then rest at 0% idle GPU
    let ticks = 0
    const burst = window.setInterval(() => {
      invalidate()
      ticks += 1
      if (ticks >= 14 || reduced) clearInterval(burst)
    }, 45)

    return () => {
      clearInterval(burst)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('mousemove', onMove)
    }
  }, [invalidate, mouseRef, scrollRef, reduced, isMobile])

  return null
}

export default function LibraryScene3D({ reduced = false }) {
  const perf = usePerformanceProfile()
  const mouseRef = useRef({ x: 0, y: 0 })
  const scrollRef = useRef(0)

  return (
    <div className="room-3d-backdrop" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.25, 4.6], fov: 48 }}
        dpr={perf.dpr}
        frameloop="demand"
        gl={{ antialias: false, alpha: false, powerPreference: 'low-power', stencil: false }}
      >
        <color attach="background" args={['#17131C']} />
        <fog attach="fog" args={['#17131C', 7, 23]} />
        <LibraryDemandDriver
          mouseRef={mouseRef}
          scrollRef={scrollRef}
          reduced={reduced}
          isMobile={perf.isMobile}
        />
        <LibraryArchitecture
          mouseRef={mouseRef}
          scrollRef={scrollRef}
          particleScale={perf.particleScale}
          reduced={reduced}
        />
      </Canvas>
    </div>
  )
}
