"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function Globe() {
  const globeRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (globeRef.current) {
      globeRef.current.rotation.y = time * 0.1;
      globeRef.current.rotation.x = Math.sin(time * 0.05) * 0.08;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = time * 0.12;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = time * 0.25;
      ring1Ref.current.rotation.y = Math.sin(time * 0.1) * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -time * 0.18;
      ring2Ref.current.rotation.x = Math.cos(time * 0.1) * 0.15;
    }
  });

  return (
    <group position={[0, 0.1, 0]}>
      {/* Central 3D Globe - Wireframe */}
      <mesh ref={globeRef}>
        <sphereGeometry args={[1.5, 30, 30]} />
        <meshBasicMaterial
          color="#00eaff"
          wireframe
          transparent
          opacity={0.35}
          depthWrite={false}
        />
      </mesh>

      {/* Sphere particles/points for digital network nodes */}
      <points ref={particlesRef}>
        <sphereGeometry args={[1.49, 20, 20]} />
        <pointsMaterial
          color="#39ff14"
          size={0.035}
          sizeAttenuation={true}
          transparent
          opacity={0.75}
          depthWrite={false}
        />
      </points>

      {/* Orbit Ring 1 - Cyan */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.9, 0.015, 8, 64]} />
        <meshBasicMaterial color="#00eaff" transparent opacity={0.65} depthWrite={false} />
      </mesh>

      {/* Orbit Ring 2 - Green */}
      <mesh ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 6, 0]}>
        <torusGeometry args={[2.2, 0.012, 8, 64]} />
        <meshBasicMaterial color="#39ff14" transparent opacity={0.55} depthWrite={false} />
      </mesh>

      {/* Projector Rays - Cone pointing downwards */}
      <mesh position={[0, -1.9, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.01, 1.4, 0.8, 32, 1, true]} />
        <meshBasicMaterial
          color="#00eaff"
          transparent
          opacity={0.12}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

export default function HologramGlobeInner() {
  return (
    <div className="w-full h-full relative flex items-center justify-center min-h-[300px] md:min-h-[400px]">
      {/* Hologram Projector Base */}
      <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-48 h-8 flex flex-col items-center">
        {/* Glowing projector rings */}
        <div className="w-40 h-6 rounded-full border border-neon-cyan/35 bg-neon-cyan/10 blur-[1px] shadow-[0_0_15px_rgba(0,234,255,0.4)] animate-pulse" />
        <div className="w-28 h-4 rounded-full border border-neon-green/30 bg-neon-green/5 -mt-4 blur-[2px] shadow-[0_0_10px_rgba(57,255,20,0.3)]" />
        <div className="w-16 h-2 rounded-full bg-white/40 -mt-2 blur-[3px]" />
      </div>

      {/* Canvas */}
      <div className="w-full h-[320px] md:h-[420px]">
        <Canvas camera={{ position: [0, 0, 4.2], fov: 55 }} gl={{ antialias: true, alpha: true }}>
          <ambientLight intensity={1.5} />
          <Globe />
          <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.05} />
        </Canvas>
      </div>
    </div>
  );
}
