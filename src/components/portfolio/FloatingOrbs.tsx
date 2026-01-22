import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

/*
  FloatingOrbs Component
  ----------------------
  Creates an immersive 3D background with floating, glowing orbs.
  Uses React Three Fiber for WebGL rendering and drei helpers.
  
  Animation Logic:
  - Each orb uses the Float component for gentle bobbing motion
  - MeshDistortMaterial creates organic, morphing shapes
  - Colors are derived from the theme's primary/accent palette
*/

interface OrbProps {
  position: [number, number, number];
  color: string;
  scale: number;
  speed: number;
  distort: number;
}

function Orb({ position, color, scale, speed, distort }: OrbProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle rotation based on time
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * speed * 0.3) * 0.2;
      meshRef.current.rotation.y = Math.cos(state.clock.elapsedTime * speed * 0.2) * 0.2;
    }
  });

  return (
    <Float
      speed={speed}
      rotationIntensity={0.5}
      floatIntensity={1}
      floatingRange={[-0.5, 0.5]}
    >
      <Sphere ref={meshRef} args={[1, 64, 64]} scale={scale} position={position}>
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={distort}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.6}
        />
      </Sphere>
    </Float>
  );
}

function Scene() {
  // Generate orb configurations
  const orbs = useMemo(() => [
    { position: [-3, 2, -5] as [number, number, number], color: '#00d4ff', scale: 1.2, speed: 1.5, distort: 0.4 },
    { position: [4, -1, -8] as [number, number, number], color: '#a855f7', scale: 1.8, speed: 1.2, distort: 0.3 },
    { position: [-5, -2, -6] as [number, number, number], color: '#00d4ff', scale: 0.8, speed: 2, distort: 0.5 },
    { position: [2, 3, -10] as [number, number, number], color: '#f43f5e', scale: 1.5, speed: 1, distort: 0.35 },
    { position: [0, -3, -7] as [number, number, number], color: '#a855f7', scale: 1, speed: 1.8, distort: 0.45 },
  ], []);

  return (
    <>
      {/* Ambient lighting for base visibility */}
      <ambientLight intensity={0.3} />
      
      {/* Point lights for glow effects */}
      <pointLight position={[-5, 5, 5]} intensity={1} color="#00d4ff" />
      <pointLight position={[5, -5, 5]} intensity={0.8} color="#a855f7" />
      
      {/* Render all orbs */}
      {orbs.map((orb, index) => (
        <Orb key={index} {...orb} />
      ))}
    </>
  );
}

export function FloatingOrbs() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
