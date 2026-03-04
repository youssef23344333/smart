import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { useSensorStore } from '@/lib/sensorStore';

// Main cylinder (exhaust chamber)
function ExhaustChamber() {
  const meshRef = useRef<THREE.Group>(null);
  const { sensorData } = useSensorStore();

  useEffect(() => {
    if (meshRef.current) {
      // Rotate based on simulation
      meshRef.current.rotation.y += 0.001;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Main cylindrical body */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[1.5, 1.5, 4, 32]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Inlet pipe */}
      <mesh position={[-2.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.4, 0.4, 1.5, 16]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Outlet pipe */}
      <mesh position={[2.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.4, 0.4, 1.5, 16]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Internal filter layers - visualized as rings */}
      {[0, 1.2, 2.4].map((z, idx) => (
        <mesh key={`filter-${idx}`} position={[0, 0, z - 1.8]}>
          <cylinderGeometry args={[1.3, 1.3, 0.3, 32]} />
          <meshStandardMaterial
            color={idx === 1 ? '#ff6b6b' : '#4a90e2'}
            metalness={0.6}
            roughness={0.4}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}

      {/* SCR Module indicator */}
      <mesh position={[0, 1.2, -0.5]}>
        <boxGeometry args={[0.8, 0.6, 0.8]} />
        <meshStandardMaterial color="#ff9800" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Sensor indicators */}
      <mesh position={[-1.2, 1.5, 0]}>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshStandardMaterial color="#ff6b6b" emissive="#ff6b6b" emissiveIntensity={0.5} />
      </mesh>

      <mesh position={[0, 1.5, 1.2]}>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshStandardMaterial color="#4a90e2" emissive="#4a90e2" emissiveIntensity={0.5} />
      </mesh>

      <mesh position={[1.2, 1.5, 0]}>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshStandardMaterial color="#27ae60" emissive="#27ae60" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

// Lighting setup
function Lighting() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 10]} intensity={0.8} />
      <directionalLight position={[-10, -10, -10]} intensity={0.3} />
      <pointLight position={[0, 0, 0]} intensity={0.4} color="#4a90e2" />
    </>
  );
}

// Main 3D viewer component
export function ExhaustSystem3D() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-foreground font-mono text-sm">Loading 3D Model...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-50 relative">
      <Canvas>
        <PerspectiveCamera makeDefault position={[4, 3, 4]} fov={50} />
        <Lighting />
        <ExhaustChamber />
        <OrbitControls
          autoRotate
          autoRotateSpeed={2}
          enableZoom={true}
          enablePan={true}
          enableRotate={true}
        />
        <gridHelper args={[10, 10, '#cccccc', '#eeeeee']} />
      </Canvas>
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur rounded-lg p-3 shadow-lg">
        <p className="text-xs font-mono text-foreground">
          <span className="block">Rotate: Mouse Drag</span>
          <span className="block">Zoom: Scroll</span>
          <span className="block">Pan: Right Click + Drag</span>
        </p>
      </div>
    </div>
  );
}
