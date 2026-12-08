import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Dodecahedron, Float, OrbitControls, Sparkles, Html } from '@react-three/drei';
import * as THREE from 'three';
import { SKILLS } from '../../data/portfolioData';

interface SkillOrbSceneProps {
  activeSkillName: string | null;
  onSelectSkill: (name: string) => void;
}

function SkillConstellation({ activeSkillName, onSelectSkill }: SkillOrbSceneProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.18;
    }
  });

  // Position skills on a Fibonacci sphere
  const nodePositions = SKILLS.map((_, i) => {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / SKILLS.length);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const radius = 2.15;
    return [
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi),
      radius * Math.sin(phi) * Math.sin(theta),
    ] as [number, number, number];
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.4}>
        <Dodecahedron args={[1.15, 0]}>
          <meshStandardMaterial
            color="#1e293b"
            emissive="#22d3ee"
            emissiveIntensity={0.25}
            wireframe
          />
        </Dodecahedron>
        <Dodecahedron args={[0.72, 0]}>
          <meshStandardMaterial
            color="#0f172a"
            emissive="#8b5cf6"
            emissiveIntensity={0.55}
            metalness={0.85}
            roughness={0.2}
          />
        </Dodecahedron>
      </Float>

      {SKILLS.map((skill, idx) => {
        const pos = nodePositions[idx];
        const isSelected = activeSkillName === skill.name;
        return (
          <group key={skill.name} position={pos}>
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onSelectSkill(skill.name);
              }}
              scale={isSelected ? 1.45 : 1}
            >
              <sphereGeometry args={[0.14, 16, 16]} />
              <meshStandardMaterial
                color={skill.color}
                emissive={skill.color}
                emissiveIntensity={isSelected ? 1.5 : 0.7}
              />
            </mesh>
            <Html distanceFactor={7.5} center style={{ pointerEvents: 'none' }}>
              <div
                className={`px-2 py-0.5 rounded-full text-[10px] font-mono whitespace-nowrap border transition-all duration-300 ${
                  isSelected
                    ? 'bg-cyan-500/30 border-cyan-300 text-white scale-110 shadow-lg shadow-cyan-500/30'
                    : 'bg-slate-950/75 border-white/15 text-slate-300'
                }`}
              >
                {skill.name.split(' / ')[0]}
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

export const SkillOrbScene: React.FC<SkillOrbSceneProps> = ({ activeSkillName, onSelectSkill }) => {
  return (
    <div className="w-full h-[320px] sm:h-[380px] lg:h-[440px] relative cursor-grab active:cursor-grabbing">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5.8], fov: 45 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.55} />
        <pointLight position={[4, 4, 4]} intensity={1.4} color="#22d3ee" />
        <pointLight position={[-4, -3, -2]} intensity={1.2} color="#a855f7" />
        <Sparkles count={40} scale={6} size={1.6} speed={0.35} color="#38bdf8" opacity={0.5} />
        <SkillConstellation activeSkillName={activeSkillName} onSelectSkill={onSelectSkill} />
        <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.7} />
      </Canvas>
    </div>
  );
};
