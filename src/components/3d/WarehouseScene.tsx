'use client';

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, Environment } from '@react-three/drei';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';
import { ViewMode } from '@/types';
import { Racks } from './Racks';
import { Equipment } from './Equipment';
import { RouteOverlay } from './RouteOverlay';
import { InspectorDrawer } from './InspectorDrawer';
import { Box, Map, Layers, Navigation, Activity, Eye } from 'lucide-react';

export const WarehouseScene: React.FC = () => {
  const { viewMode, setViewMode, activeRoute } = useWarehouseStore();

  const MODE_BUTTONS: Array<{ mode: ViewMode; label: string; icon: any }> = [
    { mode: '3D', label: '3D TWIN', icon: Box },
    { mode: '2D', label: '2D FLOORPLAN', icon: Map },
    { mode: 'HEATMAP', label: 'HEATMAP', icon: Layers },
    { mode: 'ROUTES', label: 'ROUTES', icon: Navigation },
    { mode: 'OCCUPANCY', label: 'OCCUPANCY', icon: Eye },
    { mode: 'CONGESTION', label: 'CONGESTION', icon: Activity },
  ];

  return (
    <div className="relative w-full h-full bg-warehouse-950 flex flex-col select-none overflow-hidden">
      {/* View Mode Toolbar Header */}
      <div className="absolute top-4 right-4 z-30 flex items-center space-x-1.5 bg-warehouse-900/90 border border-warehouse-750 p-1.5 rounded-2xl backdrop-blur-md shadow-2xl">
        {MODE_BUTTONS.map((b) => {
          const Icon = b.icon;
          const isActive = viewMode === b.mode;
          return (
            <button
              key={b.mode}
              onClick={() => setViewMode(b.mode)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                isActive
                  ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-warehouse-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{b.label}</span>
            </button>
          );
        })}
      </div>

      {/* Picking Route Metrics Overlay Card (when activeRoute is present) */}
      {viewMode === 'ROUTES' && activeRoute && (
        <div className="absolute bottom-4 left-4 z-30 bg-warehouse-900/95 border border-brand-500/40 backdrop-blur-md p-3.5 rounded-2xl shadow-2xl text-xs text-slate-100 flex items-center space-x-6">
          <div>
            <span className="text-[10px] text-slate-400 font-mono block">ACTIVE PICKING TASK</span>
            <span className="font-bold text-brand-cyan text-sm">{activeRoute.orderNumber}</span>
          </div>
          <div className="border-l border-warehouse-750 pl-4 space-y-0.5">
            <div className="flex items-center space-x-3 font-mono text-[11px]">
              <span className="text-slate-300">Stops: <b className="text-white">{activeRoute.stopsCount}</b></span>
              <span className="text-slate-300">Distance: <b className="text-brand-cyan">{activeRoute.distanceMeters}m</b></span>
              <span className="text-slate-300">Est. Time: <b className="text-amber-400">{Math.floor(activeRoute.estimatedSeconds / 60)}m {activeRoute.estimatedSeconds % 60}s</b></span>
              <span className="text-slate-300">Optimization: <b className="text-emerald-400">+{activeRoute.optimizationPct}%</b></span>
            </div>
          </div>
        </div>
      )}

      {/* Selected Object Inspector Side Card */}
      <InspectorDrawer />

      {/* R3F Canvas */}
      <Canvas
        camera={{
          position: viewMode === '2D' ? [0, 50, 0] : [25, 25, 25],
          fov: 45,
        }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[30, 40, 20]} intensity={1.2} castShadow />
        <directionalLight position={[-20, 30, -20]} intensity={0.5} />

        <Suspense fallback={null}>
          {/* Ground Floor Grid */}
          <Grid
            args={[80, 80]}
            cellSize={2}
            cellThickness={1}
            cellColor="#26334d"
            sectionSize={10}
            sectionThickness={1.5}
            sectionColor="#38496b"
            fadeDistance={70}
            fadeStrength={1}
          />

          {/* Zones Floor Markings */}
          {/* Zone A: High Demand Pick */}
          <mesh position={[-10, 0.01, -7]}>
            <planeGeometry args={[16, 22]} />
            <meshStandardMaterial color="#10b981" opacity={0.08} transparent />
          </mesh>
          {/* Zone B: Bulk Storage */}
          <mesh position={[10, 0.01, -7]}>
            <planeGeometry args={[16, 22]} />
            <meshStandardMaterial color="#f59e0b" opacity={0.08} transparent />
          </mesh>
          {/* Zone C: Cold Storage */}
          <mesh position={[-10, 0.01, 14]}>
            <planeGeometry args={[16, 12]} />
            <meshStandardMaterial color="#00f0ff" opacity={0.08} transparent />
          </mesh>
          {/* Zone D: Reserve Vault */}
          <mesh position={[10, 0.01, 14]}>
            <planeGeometry args={[16, 12]} />
            <meshStandardMaterial color="#8b5cf6" opacity={0.08} transparent />
          </mesh>

          {/* 3D Rack Assets */}
          <Racks />

          {/* 3D Equipment & Animated Forklifts/AGVs */}
          <Equipment />

          {/* 3D Route Path Overlay */}
          <RouteOverlay />

          <OrbitControls
            enableRotate={viewMode !== '2D'}
            maxPolarAngle={viewMode === '2D' ? 0 : Math.PI / 2 - 0.05}
            minDistance={10}
            maxDistance={80}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};
