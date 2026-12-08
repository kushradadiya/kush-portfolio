import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, OrbitControls, Torus } from '@react-three/drei';
import * as THREE from 'three';
import { ModelPreset } from '../../data/portfolioData';

interface ProjectModelPreviewProps {
  preset: ModelPreset;
  accentColor: string;
  secondaryColor: string;
}

function PresetMesh({ preset, accentColor, secondaryColor }: ProjectModelPreviewProps) {
  const ref = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.55;
      ref.current.rotation.x += delta * 0.15;
    }
  });

  return (
    <Float speed={2.2} rotationIntensity={0.4} floatIntensity={0.4}>
      <group ref={ref}>
        {preset === 'torusKnot' && (
          <mesh>
            <torusKnotGeometry args={[0.85, 0.26, 128, 24]} />
            <MeshDistortMaterial
              color={accentColor}
              emissive={secondaryColor}
              emissiveIntensity={0.55}
              metalness={0.85}
              roughness={0.18}
              distort={0.2}
              speed={2}
            />
          </mesh>
        )}

        {preset === 'icosahedron' && (
          <group>
            <mesh>
              <icosahedronGeometry args={[1.15, 0]} />
              <meshStandardMaterial
                color={accentColor}
                emissive={secondaryColor}
                emissiveIntensity={0.45}
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
            <mesh>
              <icosahedronGeometry args={[1.42, 1]} />
              <meshStandardMaterial color={secondaryColor} wireframe transparent opacity={0.5} />
            </mesh>
          </group>
        )}

        {preset === 'octahedron' && (
          <group>
            <mesh>
              <octahedronGeometry args={[1.2, 0]} />
              <meshStandardMaterial
                color={accentColor}
                emissive={secondaryColor}
                emissiveIntensity={0.5}
                metalness={0.85}
                roughness={0.15}
              />
            </mesh>
            <Torus args={[1.6, 0.03, 16, 64]} rotation={[Math.PI / 3, 0, 0]}>
              <meshStandardMaterial color={secondaryColor} emissive={secondaryColor} emissiveIntensity={1} />
            </Torus>
          </group>
        )}

        {preset === 'cyberCube' && (
          <group>
            <mesh>
              <boxGeometry args={[1.35, 1.35, 1.35]} />
              <meshStandardMaterial
                color={accentColor}
                emissive={secondaryColor}
                emissiveIntensity={0.4}
                metalness={0.9}
                roughness={0.15}
              />
            </mesh>
            <mesh>
              <boxGeometry args={[1.75, 1.75, 1.75]} />
              <meshStandardMaterial color={secondaryColor} wireframe />
            </mesh>
          </group>
        )}

        {preset === 'orbitalRings' && (
          <group>
            <mesh>
              <sphereGeometry args={[0.75, 32, 32]} />
              <meshStandardMaterial
                color={accentColor}
                emissive={accentColor}
                emissiveIntensity={0.65}
                metalness={0.75}
                roughness={0.2}
              />
            </mesh>
            <Torus args={[1.35, 0.04, 16, 80]} rotation={[Math.PI / 3, 0.2, 0]}>
              <meshStandardMaterial color={secondaryColor} emissive={secondaryColor} emissiveIntensity={0.9} />
            </Torus>
            <Torus args={[1.65, 0.03, 16, 80]} rotation={[-Math.PI / 4, 0.5, 0]}>
              <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.8} />
            </Torus>
          </group>
        )}

        {preset === 'dnaHelix' && (
          <group>
            {Array.from({ length: 10 }).map((_, i) => {
              const t = (i / 9) * Math.PI * 2.4;
              const y = (i - 4.5) * 0.28;
              return (
                <group key={i}>
                  <mesh position={[Math.cos(t) * 0.75, y, Math.sin(t) * 0.75]}>
                    <sphereGeometry args={[0.12, 16, 16]} />
                    <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.9} />
                  </mesh>
                  <mesh position={[Math.cos(t + Math.PI) * 0.75, y, Math.sin(t + Math.PI) * 0.75]}>
                    <sphereGeometry args={[0.12, 16, 16]} />
                    <meshStandardMaterial color={secondaryColor} emissive={secondaryColor} emissiveIntensity={0.9} />
                  </mesh>
                </group>
              );
            })}
          </group>
        )}
      </group>
    </Float>
  );
}

export const ProjectModelPreview: React.FC<ProjectModelPreviewProps> = (props) => {
  return (
    <div className="w-full h-full cursor-grab active:cursor-grabbing">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4.3], fov: 45 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[4, 4, 4]} intensity={1.4} />
        <pointLight position={[-3, -2, 3]} intensity={1.5} color={props.accentColor} />
        <PresetMesh {...props} />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
};
