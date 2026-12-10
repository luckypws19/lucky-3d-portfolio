import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface EnergyCoreSceneProps {
  reducedMotion: boolean;
}

interface MouseVector {
  x: number;
  y: number;
}

function CyberReactorCore({
  reducedMotion,
  mouseRef,
}: {
  reducedMotion: boolean;
  mouseRef: React.MutableRefObject<MouseVector>;
}) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const metallicSphereRef = useRef<THREE.Mesh>(null);
  const innerPlasmaRef = useRef<THREE.Mesh>(null);
  const wireShellRef = useRef<THREE.Mesh>(null);
  const ringCyanRef = useRef<THREE.Mesh>(null);
  const ringPurpleRef = useRef<THREE.Mesh>(null);
  const ringBlueRef = useRef<THREE.Group>(null);

  const [hovered, setHovered] = useState(false);
  const [pulsed, setPulsed] = useState(false);
  const energyBoost = useRef(0);

  useEffect(() => {
    if (!pulsed) return;
    const timer = window.setTimeout(() => setPulsed(false), 1400);
    return () => window.clearTimeout(timer);
  }, [pulsed]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const targetBoost = pulsed ? 1.0 : hovered ? 0.45 : 0.0;
    energyBoost.current = THREE.MathUtils.lerp(energyBoost.current, targetBoost, delta * 4);

    // Smooth mouse-based parallax & tilt
    if (rootGroupRef.current) {
      const targetRotY = mouseRef.current.x * 0.48;
      const targetRotX = -mouseRef.current.y * 0.32;
      rootGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.y,
        targetRotY,
        delta * 3.2
      );
      rootGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.x,
        targetRotX,
        delta * 3.2
      );

      const targetPosX = mouseRef.current.x * 0.28;
      const targetPosY = mouseRef.current.y * 0.2;
      rootGroupRef.current.position.x = THREE.MathUtils.lerp(
        rootGroupRef.current.position.x,
        targetPosX,
        delta * 2.5
      );
      rootGroupRef.current.position.y = THREE.MathUtils.lerp(
        rootGroupRef.current.position.y,
        targetPosY,
        delta * 2.5
      );
    }

    if (reducedMotion) return;

    const speedMult = 1 + energyBoost.current * 1.8;

    if (metallicSphereRef.current) {
      metallicSphereRef.current.rotation.y += delta * 0.32 * speedMult;
      metallicSphereRef.current.rotation.x += delta * 0.18 * speedMult;
    }

    if (innerPlasmaRef.current) {
      innerPlasmaRef.current.rotation.y -= delta * 0.75 * speedMult;
      innerPlasmaRef.current.rotation.z += delta * 0.45 * speedMult;
      const pulseScale = 1 + Math.sin(t * 2.4) * 0.06 + energyBoost.current * 0.14;
      innerPlasmaRef.current.scale.setScalar(pulseScale);
    }

    if (wireShellRef.current) {
      wireShellRef.current.rotation.y -= delta * 0.22 * speedMult;
      wireShellRef.current.rotation.z += delta * 0.12 * speedMult;
    }

    if (ringCyanRef.current) {
      ringCyanRef.current.rotation.z += delta * 0.55 * speedMult;
      ringCyanRef.current.rotation.x = Math.PI * 0.36 + Math.sin(t * 0.7) * 0.12;
    }

    if (ringPurpleRef.current) {
      ringPurpleRef.current.rotation.y -= delta * 0.48 * speedMult;
      ringPurpleRef.current.rotation.x = -Math.PI * 0.28 + Math.cos(t * 0.6) * 0.1;
    }

    if (ringBlueRef.current) {
      ringBlueRef.current.rotation.z -= delta * 0.3 * speedMult;
      ringBlueRef.current.rotation.y += delta * 0.24 * speedMult;
    }
  });

  const content = (
    <group
      ref={rootGroupRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={() => setPulsed(true)}
    >
      {/* Inner luminous energy heart */}
      <mesh ref={innerPlasmaRef}>
        <octahedronGeometry args={[0.62, 1]} />
        <meshStandardMaterial
          color="#00F5FF"
          emissive="#00F5FF"
          emissiveIntensity={hovered || pulsed ? 2.4 : 1.5}
          roughness={0.15}
          metalness={0.3}
        />
      </mesh>

      {/* Primary faceted metallic futuristic sphere core */}
      <mesh ref={metallicSphereRef}>
        <icosahedronGeometry args={[1.08, 2]} />
        <meshStandardMaterial
          color="#101524"
          metalness={0.94}
          roughness={0.16}
          emissive="#1e1b4b"
          emissiveIntensity={hovered ? 0.55 : 0.28}
          flatShading
        />
      </mesh>

      {/* Outer geodesic wireframe cage */}
      <mesh ref={wireShellRef}>
        <icosahedronGeometry args={[1.38, 1]} />
        <meshBasicMaterial
          color="#00F5FF"
          wireframe
          transparent
          opacity={hovered || pulsed ? 0.46 : 0.24}
        />
      </mesh>

      {/* Gyroscopic Ring 1 — Neon Cyan */}
      <mesh ref={ringCyanRef} rotation={[Math.PI * 0.35, 0.2, 0]}>
        <torusGeometry args={[1.74, 0.018, 16, 100]} />
        <meshStandardMaterial
          color="#00F5FF"
          emissive="#00F5FF"
          emissiveIntensity={hovered || pulsed ? 2.2 : 1.4}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Gyroscopic Ring 2 — Electric Purple */}
      <mesh ref={ringPurpleRef} rotation={[-Math.PI * 0.28, 0.4, Math.PI * 0.15]}>
        <torusGeometry args={[2.02, 0.016, 16, 100]} />
        <meshStandardMaterial
          color="#8B5CF6"
          emissive="#8B5CF6"
          emissiveIntensity={hovered || pulsed ? 2.1 : 1.35}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Gyroscopic Ring 3 — Accent Blue with orbital telemetry nodes */}
      <group ref={ringBlueRef} rotation={[Math.PI * 0.12, -Math.PI * 0.2, Math.PI * 0.25]}>
        <mesh>
          <torusGeometry args={[2.32, 0.01, 12, 96]} />
          <meshBasicMaterial color="#2563EB" transparent opacity={0.65} />
        </mesh>
        {[0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].map((angle, idx) => (
          <mesh
            key={angle}
            position={[Math.cos(angle) * 2.32, Math.sin(angle) * 2.32, 0]}
          >
            <boxGeometry args={[0.08, 0.08, 0.08]} />
            <meshBasicMaterial color={idx % 2 === 0 ? '#00F5FF' : '#8B5CF6'} />
          </mesh>
        ))}
      </group>
    </group>
  );

  if (reducedMotion) {
    return content;
  }

  return (
    <Float speed={1.8} rotationIntensity={0.22} floatIntensity={0.45}>
      {content}
    </Float>
  );
}

function FloatingParticles({
  reducedMotion,
  mouseRef,
}: {
  reducedMotion: boolean;
  mouseRef: React.MutableRefObject<MouseVector>;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 280;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const cyan = new THREE.Color('#00F5FF');
    const purple = new THREE.Color('#8B5CF6');
    const blue = new THREE.Color('#2563EB');

    for (let i = 0; i < count; i++) {
      const radius = 2.4 + Math.random() * 5.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.78;
      pos[i * 3 + 2] = radius * Math.cos(phi) - 1.0;

      const pick = i % 3 === 0 ? cyan : i % 3 === 1 ? purple : blue;
      col[i * 3] = pick.r;
      col[i * 3 + 1] = pick.g;
      col[i * 3 + 2] = pick.b;
    }

    return { positions: pos, colors: col };
  }, []);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    if (!reducedMotion) {
      pointsRef.current.rotation.y += delta * 0.038;
      pointsRef.current.rotation.x += delta * 0.012;
    }
    pointsRef.current.position.x = THREE.MathUtils.lerp(
      pointsRef.current.position.x,
      -mouseRef.current.x * 0.35,
      delta * 2
    );
    pointsRef.current.position.y = THREE.MathUtils.lerp(
      pointsRef.current.position.y,
      -mouseRef.current.y * 0.25,
      delta * 2
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        vertexColors
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function CyberGridFloor({ reducedMotion }: { reducedMotion: boolean }) {
  const gridRef = useRef<THREE.GridHelper>(null);

  useFrame((_, delta) => {
    if (!gridRef.current || reducedMotion) return;
    gridRef.current.position.z = (gridRef.current.position.z + delta * 0.65) % 1.2;
  });

  return (
    <group position={[0, -2.75, -1.5]}>
      <gridHelper
        ref={gridRef}
        args={[28, 24, '#00F5FF', '#1b1d36']}
      />
    </group>
  );
}

export default function EnergyCoreScene({ reducedMotion }: EnergyCoreSceneProps) {
  const mouseRef = useRef<MouseVector>({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (event: MouseEvent) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -(event.clientY / window.innerHeight) * 2 + 1;
      mouseRef.current.x = nx;
      mouseRef.current.y = ny;
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('mousemove', handlePointerMove);
  }, []);

  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.15, 6.2], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <fog attach="fog" args={['#050505', 5.5, 15]} />
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 6, 4]} intensity={1.2} color="#F5F5F5" />
        <pointLight position={[-3.5, 2.2, 3.2]} intensity={4.2} color="#00F5FF" distance={14} />
        <pointLight position={[3.6, -1.8, 2.8]} intensity={3.8} color="#8B5CF6" distance={14} />
        <pointLight position={[0, 3.5, -2.5]} intensity={2.4} color="#2563EB" distance={12} />

        <CyberReactorCore reducedMotion={reducedMotion} mouseRef={mouseRef} />
        <FloatingParticles reducedMotion={reducedMotion} mouseRef={mouseRef} />
        <CyberGridFloor reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
