import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, OrbitControls, Sparkles, Torus, Icosahedron, Octahedron, Box } from '@react-three/drei';
import * as THREE from 'three';

export type HeroModelType = 'quantum' | 'helix' | 'tesseract';

interface HeroSceneProps {
  activeModel: HeroModelType;
  accentColor?: string;
}

function QuantumCore({ accentColor = '#22d3ee' }: { accentColor: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const outerCageRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * (hovered ? 0.55 : 0.22);
      groupRef.current.position.y = Math.sin(t * 1.4) * 0.12;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.6;
      ring1Ref.current.rotation.y = t * 0.35;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.5;
      ring2Ref.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.5) * 0.2;
    }
    if (outerCageRef.current) {
      outerCageRef.current.rotation.y -= delta * 0.18;
      outerCageRef.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 1.07 : 1}
    >
      <Float speed={2.2} rotationIntensity={0.35} floatIntensity={0.5}>
        {/* Inner Distorted Plasma Core */}
        <mesh>
          <torusKnotGeometry args={[0.92, 0.28, 160, 28]} />
          <MeshDistortMaterial
            color={accentColor}
            emissive="#4f46e5"
            emissiveIntensity={hovered ? 0.95 : 0.55}
            roughness={0.18}
            metalness={0.85}
            distort={hovered ? 0.38 : 0.22}
            speed={2.4}
          />
        </mesh>

        {/* Outer Wireframe Geodesic Cage */}
        <Icosahedron ref={outerCageRef} args={[1.78, 1]}>
          <meshStandardMaterial
            color="#a855f7"
            wireframe
            emissive="#8b5cf6"
            emissiveIntensity={0.45}
            transparent
            opacity={0.45}
          />
        </Icosahedron>

        {/* Orbital Gyroscope Rings */}
        <Torus ref={ring1Ref} args={[2.15, 0.022, 16, 100]}>
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1.2} />
        </Torus>
        <Torus ref={ring2Ref} args={[2.45, 0.018, 16, 100]}>
          <meshStandardMaterial color="#c084fc" emissive="#c084fc" emissiveIntensity={0.9} />
        </Torus>
      </Float>
    </group>
  );
}

function NeuralHelix({ accentColor = '#22d3ee' }: { accentColor: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const nodes = useMemo(() => {
    const items: { pos1: [number, number, number]; pos2: [number, number, number]; y: number; rot: number }[] = [];
    const count = 18;
    for (let i = 0; i < count; i++) {
      const t = (i / (count - 1)) * Math.PI * 3.2;
      const y = (i - count / 2) * 0.24;
      const r = 1.1;
      items.push({
        pos1: [Math.cos(t) * r, y, Math.sin(t) * r],
        pos2: [Math.cos(t + Math.PI) * r, y, Math.sin(t + Math.PI) * r],
        y,
        rot: t,
      });
    }
    return items;
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * (hovered ? 0.9 : 0.45);
    }
  });

  return (
    <group
      ref={groupRef}
      rotation={[0.2, 0, 0.25]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 1.06 : 1}
    >
      {nodes.map((node, idx) => (
        <group key={idx}>
          <mesh position={node.pos1}>
            <sphereGeometry args={[0.11, 16, 16]} />
            <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.85} metalness={0.6} roughness={0.2} />
          </mesh>
          <mesh position={node.pos2}>
            <sphereGeometry args={[0.11, 16, 16]} />
            <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.85} metalness={0.6} roughness={0.2} />
          </mesh>
          <mesh position={[0, node.y, 0]} rotation={[0, -node.rot, Math.PI / 2]}>
            <cylinderGeometry args={[0.018, 0.018, 2.2, 8]} />
            <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.3} transparent opacity={0.55} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function CyberTesseract({ accentColor = '#22d3ee' }: { accentColor: string }) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.x += delta * 0.25;
      outerRef.current.rotation.y += delta * (hovered ? 0.65 : 0.3);
    }
    if (innerRef.current) {
      innerRef.current.rotation.x -= delta * 0.4;
      innerRef.current.rotation.z += delta * 0.35;
      const s = 1 + Math.sin(t * 2) * 0.08;
      innerRef.current.scale.set(s, s, s);
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.8;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.5}>
      <group
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.08 : 1}
      >
        <Box ref={outerRef} args={[2.1, 2.1, 2.1]}>
          <meshStandardMaterial
            color={accentColor}
            wireframe
            emissive={accentColor}
            emissiveIntensity={0.8}
          />
        </Box>
        <Box ref={innerRef} args={[1.35, 1.35, 1.35]}>
          <meshStandardMaterial
            color="#8b5cf6"
            roughness={0.15}
            metalness={0.9}
            transparent
            opacity={0.55}
          />
        </Box>
        <Octahedron ref={coreRef} args={[0.65, 0]}>
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#22d3ee"
            emissiveIntensity={1.2}
            metalness={0.85}
            roughness={0.1}
          />
        </Octahedron>
      </group>
    </Float>
  );
}

export const HeroScene: React.FC<HeroSceneProps> = ({ activeModel, accentColor = '#22d3ee' }) => {
  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.2], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 5, 5]} intensity={1.6} color="#ffffff" />
        <pointLight position={[-4, -3, 3]} intensity={1.8} color={accentColor} />
        <pointLight position={[4, 3, -3]} intensity={1.5} color="#a855f7" />

        <Sparkles count={75} scale={8} size={2.2} speed={0.45} color={accentColor} opacity={0.65} />

        {activeModel === 'quantum' && <QuantumCore accentColor={accentColor} />}
        {activeModel === 'helix' && <NeuralHelix accentColor={accentColor} />}
        {activeModel === 'tesseract' && <CyberTesseract accentColor={accentColor} />}

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          rotateSpeed={0.75}
          maxPolarAngle={Math.PI * 0.8}
          minPolarAngle={Math.PI * 0.2}
        />
      </Canvas>
    </div>
  );
};
