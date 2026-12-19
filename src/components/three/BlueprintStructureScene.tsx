"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function StructuralFrame() {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = t * 0.22;
    ref.current.rotation.z = Math.sin(t * 0.3) * 0.05;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.4}>
      <group ref={ref}>
        {/* Outer architectural wireframe cube */}
        <mesh>
          <boxGeometry args={[2.2, 2.2, 2.2]} />
          <meshBasicMaterial color="#d4a253" wireframe transparent opacity={0.35} />
        </mesh>
        {/* Inner solid obsidian core */}
        <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
          <boxGeometry args={[1.15, 1.15, 1.15]} />
          <meshStandardMaterial color="#14161d" metalness={0.75} roughness={0.25} />
        </mesh>
        {/* Gold structural ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.55, 0.02, 16, 64]} />
          <meshStandardMaterial
            color="#d4a253"
            metalness={0.95}
            roughness={0.15}
            emissive="#d4a253"
            emissiveIntensity={0.2}
          />
        </mesh>
      </group>
    </Float>
  );
}

export function BlueprintStructureScene() {
  return (
    <div className="h-full w-full">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [3.4, 2.2, 3.6], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 5, 4]} intensity={1.6} color="#fff2d6" />
        <pointLight position={[-3, -2, 2]} intensity={0.9} color="#e27d2d" />
        <StructuralFrame />
      </Canvas>
    </div>
  );
}
