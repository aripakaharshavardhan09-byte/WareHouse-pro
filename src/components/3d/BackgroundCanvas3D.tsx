'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Grid } from '@react-three/drei';
import * as THREE from 'three';

const FloatingNodes: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.05;
      groupRef.current.rotation.x = Math.sin(t * 0.03) * 0.1;
    }
  });

  const nodes = Array.from({ length: 30 }, (_, i) => ({
    pos: [
      (Math.random() - 0.5) * 40,
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 30,
    ] as [number, number, number],
    size: 0.2 + Math.random() * 0.4,
    color: i % 3 === 0 ? '#00f0ff' : i % 3 === 1 ? '#10b981' : '#8b5cf6',
  }));

  return (
    <group ref={groupRef}>
      {nodes.map((n, idx) => (
        <mesh key={idx} position={n.pos}>
          <boxGeometry args={[n.size, n.size, n.size]} />
          <meshStandardMaterial
            color={n.color}
            emissive={n.color}
            emissiveIntensity={0.6}
            transparent
            opacity={0.4}
            wireframe
          />
        </mesh>
      ))}
    </group>
  );
};

export const BackgroundCanvas3D: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 opacity-40">
      <Canvas camera={{ position: [0, 10, 25], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 20, 10]} intensity={0.8} />

        <Grid
          args={[60, 60]}
          cellSize={1.5}
          cellThickness={0.8}
          cellColor="#00f0ff"
          sectionSize={8}
          sectionThickness={1.2}
          sectionColor="#38496b"
          fadeDistance={50}
          fadeStrength={1}
        />

        <FloatingNodes />
      </Canvas>
    </div>
  );
};
