'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const Equipment: React.FC = () => {
  const forkliftRef = useRef<THREE.Group>(null!);
  const agvRef = useRef<THREE.Group>(null!);
  const packageRef = useRef<THREE.Group>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // Animate Forklift moving back & forth along Aisle 1 (X: -14, Z: -16 to 0)
    if (forkliftRef.current) {
      forkliftRef.current.position.z = -8 + Math.sin(t * 0.8) * 8;
    }

    // Animate AGV moving across transit corridor (Z: 5, X: -10 to 10)
    if (agvRef.current) {
      agvRef.current.position.x = Math.sin(t * 0.5) * 10;
    }

    // Animate packages on conveyor belt (Z: 20, X: 5 to 18)
    if (packageRef.current) {
      packageRef.current.position.x = 5 + ((t * 2) % 13);
    }
  });

  return (
    <group>
      {/* 1. Animated Forklift */}
      <group ref={forkliftRef} position={[-14, 0.4, -8]}>
        {/* Body */}
        <mesh position={[0, 0.4, 0]}>
          <boxGeometry args={[1.2, 0.8, 1.8]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.3} metalness={0.7} />
        </mesh>
        {/* Cabin Overhead Guard */}
        <mesh position={[0, 1.2, -0.2]}>
          <boxGeometry args={[1.1, 0.8, 1.0]} />
          <meshStandardMaterial color="#1a2235" wireframe />
        </mesh>
        {/* Fork Mast */}
        <mesh position={[0, 0.9, 1.0]}>
          <boxGeometry args={[0.8, 1.4, 0.1]} />
          <meshStandardMaterial color="#26334d" metalness={0.9} />
        </mesh>
        {/* Pallet on Forks */}
        <mesh position={[0, 0.3, 1.3]}>
          <boxGeometry args={[1.0, 0.2, 1.0]} />
          <meshStandardMaterial color="#854d0e" />
        </mesh>
      </group>

      {/* 2. AGV Automated Guided Vehicle */}
      <group ref={agvRef} position={[0, 0.2, 5]}>
        <mesh position={[0, 0.15, 0]}>
          <boxGeometry args={[1.4, 0.3, 1.4]} />
          <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.3} />
        </mesh>
        {/* Cargo Box */}
        <mesh position={[0, 0.6, 0]}>
          <boxGeometry args={[1.0, 0.6, 1.0]} />
          <meshStandardMaterial color="#10b981" />
        </mesh>
      </group>

      {/* 3. Conveyor Belt & Moving Packages */}
      <group position={[11.5, 0.6, 18]}>
        {/* Belt Structure */}
        <mesh position={[0, -0.2, 0]}>
          <boxGeometry args={[13, 0.3, 1.2]} />
          <meshStandardMaterial color="#1a2235" metalness={0.8} />
        </mesh>

        {/* Moving Package */}
        <group ref={packageRef} position={[5, 0.2, 0]}>
          <mesh>
            <boxGeometry args={[0.6, 0.5, 0.6]} />
            <meshStandardMaterial color="#d97706" />
          </mesh>
        </group>
      </group>
    </group>
  );
};
