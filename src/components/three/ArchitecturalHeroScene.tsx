"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import * as THREE from "three";

function ArchitecturalPavilion() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.25) * 0.25 + state.pointer.x * 0.2;
    groupRef.current.rotation.x = Math.cos(t * 0.2) * 0.06 + state.pointer.y * 0.08;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.18} floatIntensity={0.35}>
      <group ref={groupRef} position={[0, -0.2, 0]}>
        {/* Base plinth */}
        <mesh position={[0, -0.95, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 0.16, 2.4]} />
          <meshStandardMaterial color="#181920" metalness={0.6} roughness={0.35} />
        </mesh>

        {/* Gold structural perimeter trim */}
        <mesh position={[0, -0.85, 0]}>
          <boxGeometry args={[3.46, 0.03, 2.46]} />
          <meshStandardMaterial
            color="#d4a253"
            metalness={0.9}
            roughness={0.2}
            emissive="#d4a253"
            emissiveIntensity={0.15}
          />
        </mesh>

        {/* Ground floor architectural mass */}
        <mesh position={[-0.45, -0.25, 0.1]}>
          <boxGeometry args={[2.1, 1.2, 1.7]} />
          <meshStandardMaterial color="#111218" metalness={0.45} roughness={0.4} />
        </mesh>

        {/* Cantilevered upper floor */}
        <mesh position={[0.35, 0.55, -0.05]}>
          <boxGeometry args={[2.5, 0.85, 1.9]} />
          <meshStandardMaterial color="#1c1e26" metalness={0.55} roughness={0.3} />
        </mesh>

        {/* Upper floor gold soffit accent */}
        <mesh position={[0.35, 0.12, -0.05]}>
          <boxGeometry args={[2.54, 0.03, 1.94]} />
          <meshStandardMaterial
            color="#d4a253"
            metalness={0.92}
            roughness={0.18}
            emissive="#d4a253"
            emissiveIntensity={0.22}
          />
        </mesh>

        {/* Architectural glass facade */}
        <mesh position={[0.75, -0.25, 0.2]}>
          <boxGeometry args={[1.1, 1.15, 1.45]} />
          <meshPhysicalMaterial
            color="#a7c4d4"
            transparent
            opacity={0.28}
            metalness={0.15}
            roughness={0.08}
            transmission={0.6}
          />
        </mesh>

        {/* Structural steel columns */}
        {[
          [-1.35, -0.25, 0.85],
          [1.25, -0.25, 0.85],
          [1.25, -0.25, -0.85],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]}>
            <boxGeometry args={[0.07, 1.3, 0.07]} />
            <meshStandardMaterial color="#d4a253" metalness={0.85} roughness={0.25} />
          </mesh>
        ))}

        {/* Blueprint wireframe shell */}
        <mesh position={[0.1, 0.2, 0]}>
          <boxGeometry args={[3.6, 2.3, 2.6]} />
          <meshBasicMaterial color="#d4a253" wireframe transparent opacity={0.12} />
        </mesh>
      </group>
    </Float>
  );
}

function GoldDustParticles() {
  const count = 90;
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.03;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#d4a253"
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
}

export function ArchitecturalHeroScene() {
  return (
    <div className="h-full w-full pointer-events-auto">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [4.2, 2.2, 4.8], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 8, 5]} intensity={1.8} color="#fff5e0" />
        <pointLight position={[-4, 2, -3]} intensity={1.1} color="#d4a253" />
        <ArchitecturalPavilion />
        <GoldDustParticles />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
