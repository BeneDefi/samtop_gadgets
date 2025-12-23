import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, Sphere, OrbitControls, Environment } from '@react-three/drei';
import * as THREE from 'three';

const GadgetItem = ({ 
  position, 
  color, 
  type 
}: { 
  position: [number, number, number]; 
  color: string; 
  type: 'monitor' | 'keyboard' | 'mouse' | 'headphones' 
}) => {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  const renderGadget = () => {
    switch (type) {
      case 'monitor':
        return (
          <>
            <RoundedBox args={[1.2, 0.7, 0.05]} radius={0.02}>
              <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
            </RoundedBox>
            <RoundedBox args={[0.1, 0.3, 0.05]} radius={0.01} position={[0, -0.4, 0]}>
              <meshStandardMaterial color="#2d2d3a" metalness={0.9} />
            </RoundedBox>
          </>
        );
      case 'keyboard':
        return (
          <RoundedBox args={[1, 0.35, 0.08]} radius={0.02}>
            <meshStandardMaterial color={color} metalness={0.7} roughness={0.3} />
          </RoundedBox>
        );
      case 'mouse':
        return (
          <RoundedBox args={[0.25, 0.4, 0.15]} radius={0.08}>
            <meshStandardMaterial color={color} metalness={0.6} roughness={0.4} />
          </RoundedBox>
        );
      case 'headphones':
        return (
          <>
            <Sphere args={[0.2, 16, 16]} position={[-0.35, 0, 0]}>
              <meshStandardMaterial color={color} metalness={0.7} />
            </Sphere>
            <Sphere args={[0.2, 16, 16]} position={[0.35, 0, 0]}>
              <meshStandardMaterial color={color} metalness={0.7} />
            </Sphere>
            <mesh position={[0, 0.25, 0]}>
              <torusGeometry args={[0.35, 0.04, 8, 32, Math.PI]} />
              <meshStandardMaterial color="#2d2d3a" metalness={0.8} />
            </mesh>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
      <group ref={meshRef} position={position} scale={0.8}>
        {renderGadget()}
      </group>
    </Float>
  );
};

const FloatingGadgets = () => {
  return (
    <div className="absolute inset-0 opacity-30 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={[1, 1.5]}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={0.5} color="#22c55e" />
          <pointLight position={[-10, -10, -10]} intensity={0.3} color="#fbbf24" />
          
          <GadgetItem position={[-3, 2, 0]} color="#22c55e" type="monitor" />
          <GadgetItem position={[3, 1.5, 1]} color="#fbbf24" type="keyboard" />
          <GadgetItem position={[-2.5, -1.5, 0.5]} color="#22c55e" type="mouse" />
          <GadgetItem position={[2.5, -1, -0.5]} color="#fbbf24" type="headphones" />
          <GadgetItem position={[0, 2.5, -1]} color="#22c55e" type="monitor" />
          
          <Environment preset="night" />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default FloatingGadgets;