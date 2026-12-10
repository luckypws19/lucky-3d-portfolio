import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { TechCategoryKey } from '../../types/portfolio';

interface TechOrbitalSceneProps {
  activeCategory: TechCategoryKey;
  reducedMotion: boolean;
}

const CATEGORY_CONFIG: Record<
  TechCategoryKey,
  { primary: string; secondary: string; detail: number; nodeCount: number }
> = {
  All: { primary: '#00F5FF', secondary: '#8B5CF6', detail: 1, nodeCount: 8 },
  Frontend: { primary: '#00F5FF', secondary: '#2563EB', detail: 1, nodeCount: 8 },
  Backend: { primary: '#8B5CF6', secondary: '#2563EB', detail: 0, nodeCount: 6 },
  Database: { primary: '#2563EB', secondary: '#00F5FF', detail: 0, nodeCount: 4 },
  'AI & Data': { primary: '#8B5CF6', secondary: '#00F5FF', detail: 2, nodeCount: 7 },
  Tools: { primary: '#00F5FF', secondary: '#8B5CF6', detail: 0, nodeCount: 5 },
};

function TechLattice({
  activeCategory,
  reducedMotion,
}: {
  activeCategory: TechCategoryKey;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const config = CATEGORY_CONFIG[activeCategory];

  const satelliteOffsets = useMemo(() => {
    return Array.from({ length: config.nodeCount }, (_, idx) => {
      const angle = (idx / config.nodeCount) * Math.PI * 2;
      const yOffset = Math.sin(idx * 1.7) * 0.55;
      return {
        x: Math.cos(angle) * 1.65,
        y: yOffset,
        z: Math.sin(angle) * 1.65,
        isPrimary: idx % 2 === 0,
      };
    });
  }, [config.nodeCount]);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.42;
      groupRef.current.rotation.x = Math.sin(performance.now() * 0.0005) * 0.18;
    }
    if (coreRef.current) {
      coreRef.current.rotation.x -= delta * 0.35;
      coreRef.current.rotation.z += delta * 0.25;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central morphing polyhedron */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.85, config.detail]} />
        <meshStandardMaterial
          color="#0b1020"
          metalness={0.9}
          roughness={0.18}
          emissive={config.primary}
          emissiveIntensity={0.35}
          flatShading
        />
      </mesh>

      <mesh>
        <icosahedronGeometry args={[1.08, config.detail]} />
        <meshBasicMaterial color={config.primary} wireframe transparent opacity={0.3} />
      </mesh>

      {/* Orbital track */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.65, 0.01, 12, 80]} />
        <meshBasicMaterial color={config.secondary} transparent opacity={0.5} />
      </mesh>

      {/* Orbiting 3D tech nodes */}
      {satelliteOffsets.map((node, idx) => (
        <mesh key={idx} position={[node.x, node.y, node.z]}>
          <octahedronGeometry args={[0.13, 0]} />
          <meshStandardMaterial
            color={node.isPrimary ? config.primary : config.secondary}
            emissive={node.isPrimary ? config.primary : config.secondary}
            emissiveIntensity={1.4}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function TechOrbitalScene({
  activeCategory,
  reducedMotion,
}: TechOrbitalSceneProps) {
  const config = CATEGORY_CONFIG[activeCategory];

  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.4, 4.4], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[-3, 2, 3]} intensity={3.2} color={config.primary} />
        <pointLight position={[3, -2, 3]} intensity={2.8} color={config.secondary} />
        <TechLattice activeCategory={activeCategory} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
