import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { usePerformanceProfile } from '../utils/performanceManager'

function seeded(n) {
  const x = Math.sin(n * 73.11 + 19.7) * 43758.5453
  return x - Math.floor(x)
}

function PrivateLoungeInterior({ mouseRef, scrollRef, particleScale, reduced }) {
  const archesRef = useRef(null)
  const lampsRef = useRef(null)
  const tablesRef = useRef(null)
  const embersRef = useRef(null)
  const sculptureRef = useRef(null)

  const archCount = 6
  const lampCount = 6
  const tableCount = 4

  const {
    archGeo,
    archMat,
    lampGeo,
    lampMat,
    tableGeo,
    tableMat,
    floorGeo,
    floorMat,
    sculptGeo,
    sculptMat,
    embersGeo,
    embersMat,
    archMatrices,
    lampMatrices,
    tableMatrices,
  } = useMemo(() => {
    const dummy = new THREE.Object3D()
    const aM = []
    for (let i = 0; i < 6; i++) {
      dummy.position.set(0, 0.25, -2.0 - i * 3.2)
      dummy.rotation.set(0, 0, 0)
      dummy.scale.set(1, 1, 1)
      dummy.updateMatrix()
      aM.push(dummy.matrix.clone())
    }

    const lM = []
    for (let i = 0; i < 3; i++) {
      const z = -2.4 - i * 4.5
      for (const side of [-1, 1]) {
        dummy.position.set(side * 3.4, -0.45, z)
        dummy.rotation.set(0, 0, 0)
        dummy.scale.set(1, 1, 1)
        dummy.updateMatrix()
        lM.push(dummy.matrix.clone())
      }
    }

    const tM = []
    for (let i = 0; i < 2; i++) {
      const z = -2.4 - i * 4.5
      for (const side of [-1, 1]) {
        dummy.position.set(side * 3.4, -1.45, z)
        dummy.rotation.set(0, 0, 0)
        dummy.scale.set(1, 1, 1)
        dummy.updateMatrix()
        tM.push(dummy.matrix.clone())
      }
    }

    const eCount = Math.max(70, Math.round(220 * particleScale))
    const ePos = new Float32Array(eCount * 3)
    for (let i = 0; i < eCount; i++) {
      ePos[i * 3] = (seeded(i * 3 + 1) - 0.5) * 7.8
      ePos[i * 3 + 1] = (seeded(i * 3 + 2) - 0.5) * 4.4
      ePos[i * 3 + 2] = 1.5 - seeded(i * 3 + 3) * 16
    }
    const eGeo = new THREE.BufferGeometry()
    eGeo.setAttribute('position', new THREE.BufferAttribute(ePos, 3))

    return {
      archGeo: new THREE.TorusGeometry(4.6, 0.08, 6, 36, Math.PI),
      archMat: new THREE.MeshLambertMaterial({ color: '#2A2133' }),
      lampGeo: new THREE.SphereGeometry(0.18, 8, 8),
      lampMat: new THREE.MeshBasicMaterial({ color: '#E5C9A8' }),
      tableGeo: new THREE.CylinderGeometry(0.55, 0.42, 1.35, 10),
      tableMat: new THREE.MeshLambertMaterial({ color: '#211B27' }),
      floorGeo: new THREE.PlaneGeometry(16, 26),
      floorMat: new THREE.MeshLambertMaterial({ color: '#17131C' }),
      sculptGeo: new THREE.TorusKnotGeometry(0.95, 0.2, 64, 10),
      sculptMat: new THREE.MeshBasicMaterial({
        color: '#E5C9A8',
        wireframe: true,
        transparent: true,
        opacity: 0.14,
      }),
      embersGeo: eGeo,
      embersMat: new THREE.PointsMaterial({
        color: '#E5C9A8',
        size: 0.028,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      }),
      archMatrices: aM,
      lampMatrices: lM,
      tableMatrices: tM,
    }
  }, [particleScale])

  useEffect(() => {
    if (archesRef.current) {
      archMatrices.forEach((m, i) => archesRef.current.setMatrixAt(i, m))
      archesRef.current.instanceMatrix.needsUpdate = true
    }
    if (lampsRef.current) {
      lampMatrices.forEach((m, i) => lampsRef.current.setMatrixAt(i, m))
      lampsRef.current.instanceMatrix.needsUpdate = true
    }
    if (tablesRef.current) {
      tableMatrices.forEach((m, i) => tablesRef.current.setMatrixAt(i, m))
      tablesRef.current.instanceMatrix.needsUpdate = true
    }
  }, [archMatrices, lampMatrices, tableMatrices])

  useEffect(() => {
    return () => {
      archGeo.dispose()
      archMat.dispose()
      lampGeo.dispose()
      lampMat.dispose()
      tableGeo.dispose()
      tableMat.dispose()
      floorGeo.dispose()
      floorMat.dispose()
      sculptGeo.dispose()
      sculptMat.dispose()
      embersGeo.dispose()
      embersMat.dispose()
    }
  }, [
    archGeo,
    archMat,
    lampGeo,
    lampMat,
    tableGeo,
    tableMat,
    floorGeo,
    floorMat,
    sculptGeo,
    sculptMat,
    embersGeo,
    embersMat,
  ])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const mx = mouseRef.current.x
    const my = mouseRef.current.y
    const scrollP = scrollRef.current

    const targetZ = 5.0 - scrollP * 3.8
    _.camera.position.x = THREE.MathUtils.lerp(_.camera.position.x, mx * 0.35, 0.05)
    _.camera.position.y = THREE.MathUtils.lerp(_.camera.position.y, 0.2 + my * 0.16, 0.05)
    _.camera.position.z = THREE.MathUtils.lerp(_.camera.position.z, targetZ, 0.05)
    _.camera.lookAt(mx * 0.12, 0.1, targetZ - 6)

    if (reduced) return

    if (sculptureRef.current) {
      sculptureRef.current.rotation.y += dt * 0.08
      sculptureRef.current.rotation.x += dt * 0.04
    }
    if (embersRef.current) {
      embersRef.current.rotation.y += dt * 0.014
    }
  })

  return (
    <group>
      <ambientLight intensity={0.85} color="#C9BACF" />
      <directionalLight position={[0, 3.5, 2]} intensity={1.55} color="#E5C9A8" />
      <pointLight position={[0, 1.8, -5]} intensity={3.2} color="#B88C83" distance={14} />

      <instancedMesh ref={archesRef} args={[archGeo, archMat, archCount]} />
      <instancedMesh ref={lampsRef} args={[lampGeo, lampMat, lampCount]} />
      <instancedMesh ref={tablesRef} args={[tableGeo, tableMat, tableCount]} />

      <mesh ref={sculptureRef} geometry={sculptGeo} material={sculptMat} position={[0, 0.3, -2.5]} />
      <points ref={embersRef} geometry={embersGeo} material={embersMat} frustumCulled={false} />
    </group>
  )
}

function LoungeDemandDriver({ mouseRef, scrollRef, reduced, isMobile }) {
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

export default function LoungeScene3D({ reduced = false }) {
  const perf = usePerformanceProfile()
  const mouseRef = useRef({ x: 0, y: 0 })
  const scrollRef = useRef(0)

  return (
    <div className="room-3d-backdrop" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.2, 5.0], fov: 48 }}
        dpr={perf.dpr}
        frameloop="demand"
        gl={{ antialias: false, alpha: false, powerPreference: 'low-power', stencil: false }}
      >
        <color attach="background" args={['#17131C']} />
        <fog attach="fog" args={['#17131C', 5, 20]} />
        <LoungeDemandDriver
          mouseRef={mouseRef}
          scrollRef={scrollRef}
          reduced={reduced}
          isMobile={perf.isMobile}
        />
        <PrivateLoungeInterior
          mouseRef={mouseRef}
          scrollRef={scrollRef}
          particleScale={perf.particleScale}
          reduced={reduced}
        />
      </Canvas>
    </div>
  )
}
