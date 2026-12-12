import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { usePerformanceProfile } from '../utils/performanceManager'

function seeded(n) {
  const x = Math.sin(n * 91.345 + 17.13) * 43758.5453
  return x - Math.floor(x)
}

function GalleryHall({ mouseRef, scrollRef, particleScale, reduced }) {
  const columnsRef = useRef(null)
  const framesRef = useRef(null)
  const spotsRef = useRef(null)
  const dustRef = useRef(null)
  const spotLightRef = useRef(null)

  const colCount = 12
  const frameCount = 8
  const spotCount = 8

  const {
    colGeo,
    colMat,
    frameGeo,
    frameMat,
    spotGeo,
    spotMat,
    floorGeo,
    floorMat,
    dustGeo,
    dustMat,
    colMatrices,
    frameMatrices,
    spotMatrices,
  } = useMemo(() => {
    const dummy = new THREE.Object3D()
    const cMatrices = []
    for (let i = 0; i < 6; i++) {
      const z = -1.2 - i * 3.2
      for (const side of [-1, 1]) {
        dummy.position.set(side * 3.75, 0.3, z)
        dummy.rotation.set(0, 0, 0)
        dummy.scale.set(1, 1, 1)
        dummy.updateMatrix()
        cMatrices.push(dummy.matrix.clone())
      }
    }

    const fMatrices = []
    for (let i = 0; i < 4; i++) {
      const z = -1.6 - i * 3.8
      for (const side of [-1, 1]) {
        dummy.position.set(side * 3.45, 0.72, z)
        dummy.rotation.set(0, side > 0 ? -Math.PI / 2 : Math.PI / 2, 0)
        dummy.scale.set(1, 1, 1)
        dummy.updateMatrix()
        fMatrices.push(dummy.matrix.clone())
      }
    }

    const sMatrices = []
    for (let i = 0; i < 4; i++) {
      const z = -1.6 - i * 3.8
      for (const side of [-1, 1]) {
        dummy.position.set(side * 2.45, 2.55, z)
        dummy.rotation.set(0, 0, side * 0.35)
        dummy.scale.set(1, 1, 1)
        dummy.updateMatrix()
        sMatrices.push(dummy.matrix.clone())
      }
    }

    const dCount = Math.max(80, Math.round(260 * particleScale))
    const dPos = new Float32Array(dCount * 3)
    for (let i = 0; i < dCount; i++) {
      dPos[i * 3] = (seeded(i * 3 + 1) - 0.5) * 8.2
      dPos[i * 3 + 1] = (seeded(i * 3 + 2) - 0.5) * 4.5
      dPos[i * 3 + 2] = 1.5 - seeded(i * 3 + 3) * 19
    }
    const dGeo = new THREE.BufferGeometry()
    dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3))

    return {
      colGeo: new THREE.BoxGeometry(0.45, 5.4, 0.45),
      colMat: new THREE.MeshLambertMaterial({
        color: '#2B2334',
        emissive: '#1D1725',
        emissiveIntensity: 0.28,
      }),
      frameGeo: new THREE.BoxGeometry(2.3, 1.55, 0.08),
      frameMat: new THREE.MeshLambertMaterial({
        color: '#342A3F',
        emissive: '#E5C9A8',
        emissiveIntensity: 0.22,
      }),
      spotGeo: new THREE.CylinderGeometry(0.06, 0.14, 0.24, 8),
      spotMat: new THREE.MeshBasicMaterial({ color: '#E5C9A8' }),
      floorGeo: new THREE.PlaneGeometry(16, 30),
      floorMat: new THREE.MeshLambertMaterial({ color: '#19141F' }),
      dustGeo: dGeo,
      dustMat: new THREE.PointsMaterial({
        color: '#E5C9A8',
        size: 0.026,
        transparent: true,
        opacity: 0.38,
        depthWrite: false,
      }),
      colMatrices: cMatrices,
      frameMatrices: fMatrices,
      spotMatrices: sMatrices,
    }
  }, [particleScale])

  useEffect(() => {
    if (columnsRef.current) {
      colMatrices.forEach((m, i) => columnsRef.current.setMatrixAt(i, m))
      columnsRef.current.instanceMatrix.needsUpdate = true
    }
    if (framesRef.current) {
      frameMatrices.forEach((m, i) => framesRef.current.setMatrixAt(i, m))
      framesRef.current.instanceMatrix.needsUpdate = true
    }
    if (spotsRef.current) {
      spotMatrices.forEach((m, i) => spotsRef.current.setMatrixAt(i, m))
      spotsRef.current.instanceMatrix.needsUpdate = true
    }
  }, [colMatrices, frameMatrices, spotMatrices])

  useEffect(() => {
    return () => {
      colGeo.dispose()
      colMat.dispose()
      frameGeo.dispose()
      frameMat.dispose()
      spotGeo.dispose()
      spotMat.dispose()
      floorGeo.dispose()
      floorMat.dispose()
      dustGeo.dispose()
      dustMat.dispose()
    }
  }, [colGeo, colMat, frameGeo, frameMat, spotGeo, spotMat, floorGeo, floorMat, dustGeo, dustMat])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const scrollP = scrollRef.current
    const mx = mouseRef.current.x
    const my = mouseRef.current.y

    const targetZ = 4.8 - scrollP * 9.5
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, mx * 0.48, 0.05)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 0.3 + my * 0.2, 0.05)
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.06)
    state.camera.lookAt(mx * 0.2, 0.2, targetZ - 6.5)

    if (spotLightRef.current) {
      spotLightRef.current.position.z = THREE.MathUtils.lerp(
        spotLightRef.current.position.z,
        targetZ - 3.2,
        0.08
      )
      spotLightRef.current.position.x = THREE.MathUtils.lerp(
        spotLightRef.current.position.x,
        mx * 2.2,
        0.08
      )
    }

    if (!reduced && dustRef.current) {
      dustRef.current.rotation.y += dt * 0.012
    }
  })

  return (
    <group>
      <ambientLight intensity={0.85} color="#C9BACF" />
      <pointLight ref={spotLightRef} position={[0, 2.8, 1.8]} intensity={5.2} color="#E5C9A8" distance={16} />
      <directionalLight position={[-2, 4, -6]} intensity={1.35} color="#B88C83" />

      <instancedMesh ref={columnsRef} args={[colGeo, colMat, colCount]} />
      <instancedMesh ref={framesRef} args={[frameGeo, frameMat, frameCount]} />
      <instancedMesh ref={spotsRef} args={[spotGeo, spotMat, spotCount]} />
      <points ref={dustRef} geometry={dustGeo} material={dustMat} frustumCulled={false} />
    </group>
  )
}

function GalleryDemandDriver({ mouseRef, scrollRef, reduced, isMobile }) {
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

export default function GalleryScene3D({ reduced = false }) {
  const perf = usePerformanceProfile()
  const mouseRef = useRef({ x: 0, y: 0 })
  const scrollRef = useRef(0)

  return (
    <div className="room-3d-backdrop" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.3, 4.8], fov: 48 }}
        dpr={perf.dpr}
        frameloop="demand"
        gl={{ antialias: false, alpha: false, powerPreference: 'low-power', stencil: false }}
      >
        <color attach="background" args={['#17131C']} />
        <fog attach="fog" args={['#17131C', 7, 24]} />
        <GalleryDemandDriver
          mouseRef={mouseRef}
          scrollRef={scrollRef}
          reduced={reduced}
          isMobile={perf.isMobile}
        />
        <GalleryHall
          mouseRef={mouseRef}
          scrollRef={scrollRef}
          particleScale={perf.particleScale}
          reduced={reduced}
        />
      </Canvas>
    </div>
  )
}
