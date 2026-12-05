
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function CoreObject() {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;

    group.current.rotation.y += delta * 0.18;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.12;
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.15, 2]} />
        <meshStandardMaterial
          color="#111827"
          metalness={0.9}
          roughness={0.16}
          wireframe
        />
      </mesh>

      <mesh scale={0.78}>
        <icosahedronGeometry args={[1.15, 2]} />
        <meshPhysicalMaterial
          color="#172b50"
          metalness={0.75}
          roughness={0.12}
          transmission={0.25}
          thickness={0.8}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2.5, 0.2, 0]}>
        <torusGeometry args={[1.65, 0.012, 16, 180]} />
        <meshBasicMaterial color="#5b8cff" />
      </mesh>

      <mesh rotation={[0.5, 0.8, 1.1]}>
        <torusGeometry args={[1.9, 0.008, 12, 180]} />
        <meshBasicMaterial color="#8bb8ff" transparent opacity={0.65} />
      </mesh>

      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.16, 32, 32]} />
        <meshBasicMaterial color="#a8c7ff" />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="hero-scene">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.65} />
        <pointLight position={[3, 3, 4]} intensity={18} color="#5b8cff" />
        <pointLight position={[-4, -2, 2]} intensity={10} color="#254b9b" />

        <Stars
          radius={70}
          depth={35}
          count={1100}
          factor={2}
          saturation={0}
          fade
          speed={0.35}
        />

        <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.5}>
          <CoreObject />
        </Float>
      </Canvas>
    </div>
  );
}
