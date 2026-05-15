import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PointMaterial, Points, Stars } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';

function FloatingParticles(props) {
  const ref = useRef();
  const sphere = random.inSphere(new Float32Array(5000 * 3), { radius: 1.5 });

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#a78bfa"
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

function GlowingSpheres() {
  return (
    <>
      <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[-2, 1, -3]}>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={2} />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2.5}>
        <mesh position={[2, -1, -2]}>
          <sphereGeometry args={[0.4, 32, 32]} />
          <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={2} />
        </mesh>
      </Float>
      <Float speed={1} rotationIntensity={2} floatIntensity={1.5}>
        <mesh position={[1, 1.5, -4]}>
          <sphereGeometry args={[0.2, 32, 32]} />
          <meshStandardMaterial color="#ff006e" emissive="#ff006e" emissiveIntensity={2} />
        </mesh>
      </Float>
    </>
  );
}

export default function Hero3DBackground() {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 0, 1] }}>
        <ambientLight intensity={0.5} />
        <FloatingParticles />
        <GlowingSpheres />
        <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
      </Canvas>
    </div>
  );
}
