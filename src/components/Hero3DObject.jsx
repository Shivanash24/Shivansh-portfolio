import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, PresentationControls, Environment, Sphere, Icosahedron } from '@react-three/drei'

function AbstractGeometry() {
  const meshRef = useRef()

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2
      meshRef.current.rotation.y += delta * 0.3
    }
  })

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <group ref={meshRef}>
        {/* Core solid shape */}
        <Icosahedron args={[1.5, 0]}>
          <meshStandardMaterial 
            color="#8b5cf6" 
            metalness={0.8}
            roughness={0.2}
            emissive="#8b5cf6"
            emissiveIntensity={0.5}
            transparent
            opacity={0.9}
          />
        </Icosahedron>
        
        {/* Wireframe shell */}
        <Icosahedron args={[1.8, 1]} scale={1.05}>
          <meshStandardMaterial 
            color="#00d4ff" 
            wireframe
            emissive="#00d4ff"
            emissiveIntensity={1}
            transparent
            opacity={0.4}
          />
        </Icosahedron>

        {/* Small floating particles around the core */}
        {[...Array(6)].map((_, i) => (
          <mesh 
            key={i} 
            position={[
              Math.sin((i / 6) * Math.PI * 2) * 2.5, 
              Math.cos((i / 6) * Math.PI * 2) * 2.5, 
              (Math.random() - 0.5) * 2
            ]}
          >
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial color="#ff006e" emissive="#ff006e" emissiveIntensity={2} />
          </mesh>
        ))}
      </group>
    </Float>
  )
}

export default function Hero3DObject() {
  return (
    <div style={{ width: '100%', height: '100%', position: 'absolute', inset: 0, zIndex: 10 }}>
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
        <spotLight position={[-10, -10, -10]} intensity={2} color="#8b5cf6" />
        
        <PresentationControls
          global
          config={{ mass: 2, tension: 500 }}
          snap={{ mass: 4, tension: 1500 }}
          rotation={[0, 0, 0]}
          polar={[-Math.PI / 3, Math.PI / 3]}
          azimuth={[-Math.PI / 2, Math.PI / 2]}
        >
          <AbstractGeometry />
        </PresentationControls>
        
        <Environment preset="city" />
      </Canvas>
    </div>
  )
}
