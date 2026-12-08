import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function CyberGlobe() {
  const globeRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.25;
    }
  });

  const markers: [number, number, number][] = [
    [1.2, 0.8, 0.7],
    [-1.1, 0.9, 0.8],
    [0.4, -1.2, 1.0],
    [-0.9, -0.7, -1.0],
    [1.3, -0.3, -0.8],
  ];

  return (
    <group ref={globeRef}>
      <Sphere args={[1.55, 28, 28]}>
        <meshStandardMaterial
          color="#0f172a"
          emissive="#22d3ee"
          emissiveIntensity={0.22}
          wireframe
        />
      </Sphere>
      <Sphere args={[1.48, 32, 32]}>
        <meshStandardMaterial
          color="#090d1a"
          metalness={0.85}
          roughness={0.35}
          transparent
          opacity={0.78}
        />
      </Sphere>
      {markers.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.6} />
        </mesh>
      ))}
    </group>
  );
}

export const ContactGlobeScene: React.FC = () => {
  return (
    <div className="w-full h-[260px] sm:h-[320px] relative cursor-grab active:cursor-grabbing">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4.5], fov: 45 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[4, 4, 4]} intensity={1.4} color="#22d3ee" />
        <pointLight position={[-4, -3, 2]} intensity={1.2} color="#8b5cf6" />
        <Sparkles count={35} scale={5} size={1.5} speed={0.35} color="#22d3ee" />
        <CyberGlobe />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
};
