import { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, RoundedBox, Text, Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

interface MonitorProps {
  isHovered: boolean;
  color?: string;
}

const Monitor = ({ isHovered, color = '#22c55e' }: MonitorProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const screenRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      if (isHovered) {
        groupRef.current.rotation.y += Math.sin(state.clock.elapsedTime * 2) * 0.05;
      }
    }
    if (screenRef.current) {
      const material = screenRef.current.material as THREE.MeshStandardMaterial;
      material.emissiveIntensity = isHovered ? 0.5 : 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={groupRef}>
        {/* Screen */}
        <RoundedBox args={[3.2, 1.8, 0.1]} radius={0.05} position={[0, 0.5, 0]}>
          <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.2} />
        </RoundedBox>
        
        {/* Screen Display */}
        <mesh ref={screenRef} position={[0, 0.5, 0.06]}>
          <planeGeometry args={[3, 1.6]} />
          <meshStandardMaterial 
            color={color} 
            emissive={color} 
            emissiveIntensity={0.2} 
            metalness={0.1} 
            roughness={0.9}
          />
        </mesh>

        {/* Trading Chart Lines on Screen */}
        {[...Array(5)].map((_, i) => (
          <mesh key={i} position={[-1 + i * 0.5, 0.5 + Math.sin(i * 1.5) * 0.3, 0.07]}>
            <boxGeometry args={[0.05, 0.4 + Math.random() * 0.3, 0.01]} />
            <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.3} />
          </mesh>
        ))}
        
        {/* Stand Neck */}
        <RoundedBox args={[0.3, 0.8, 0.15]} radius={0.03} position={[0, -0.3, -0.1]}>
          <meshStandardMaterial color="#2d2d3a" metalness={0.9} roughness={0.1} />
        </RoundedBox>
        
        {/* Stand Base */}
        <RoundedBox args={[1.2, 0.08, 0.6]} radius={0.02} position={[0, -0.7, 0]}>
          <meshStandardMaterial color="#2d2d3a" metalness={0.9} roughness={0.1} />
        </RoundedBox>

        {/* Logo */}
        <mesh position={[0, -0.1, 0.06]}>
          <circleGeometry args={[0.08, 32]} />
          <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={0.5} />
        </mesh>
      </group>
    </Float>
  );
};

const Interactive3DMonitor = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="w-full h-[400px] md:h-[500px] canvas-container cursor-grab active:cursor-grabbing"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
          <pointLight position={[-5, -5, -5]} intensity={0.5} color="#22c55e" />
          <pointLight position={[5, -3, 3]} intensity={0.3} color="#fbbf24" />
          
          <Monitor isHovered={isHovered} />
          
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 1.8}
            autoRotate
            autoRotateSpeed={0.5}
          />
          <Environment preset="night" />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Interactive3DMonitor;