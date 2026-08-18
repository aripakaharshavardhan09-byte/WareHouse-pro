'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';

export const RouteOverlay: React.FC = () => {
  const { activeRoute, viewMode } = useWarehouseStore();
  const markerRef = useRef<THREE.Mesh>(null!);

  const curve = useMemo(() => {
    if (!activeRoute || activeRoute.waypoints.length < 2) return null;
    const points = activeRoute.waypoints.map((w) => new THREE.Vector3(w.x, w.y + 0.3, w.z));
    return new THREE.CatmullRomCurve3(points);
  }, [activeRoute]);

  const lineGeometry = useMemo(() => {
    if (!curve) return null;
    return new THREE.TubeGeometry(curve, 64, 0.12, 8, false);
  }, [curve]);

  useFrame(({ clock }) => {
    if (markerRef.current && curve) {
      const t = (clock.getElapsedTime() * 0.2) % 1;
      const point = curve.getPoint(t);
      markerRef.current.position.copy(point);
    }
  });

  if (viewMode !== 'ROUTES' || !activeRoute || !lineGeometry) return null;

  return (
    <group>
      {/* 3D Route Line */}
      <mesh geometry={lineGeometry}>
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00f0ff"
          emissiveIntensity={0.8}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Animated Moving Waypoint Marker */}
      <mesh ref={markerRef}>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshStandardMaterial color="#f43f5e" emissive="#f43f5e" emissiveIntensity={1} />
      </mesh>

      {/* Stop Waypoint Markers */}
      {activeRoute.waypoints.map((w, idx) => (
        <mesh key={idx} position={[w.x, w.y + 0.4, w.z]}>
          <cylinderGeometry args={[0.3, 0.3, 0.6, 16]} />
          <meshStandardMaterial
            color={idx === 0 ? '#10b981' : idx === activeRoute.waypoints.length - 1 ? '#f43f5e' : '#f59e0b'}
          />
        </mesh>
      ))}
    </group>
  );
};
