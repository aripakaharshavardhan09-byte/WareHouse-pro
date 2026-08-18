'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { Box, Sparkles, Layers, Navigation, Activity, Eye, Map } from 'lucide-react';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';

// Dynamically import Three.js scene client-only to avoid SSR canvas issues
const WarehouseScene = dynamic(
  () => import('@/components/3d/WarehouseScene').then((mod) => mod.WarehouseScene),
  { ssr: false }
);

export default function Dedicated3DWarehousePage() {
  const { viewMode, setViewMode } = useWarehouseStore();

  return (
    <div className="h-full flex flex-col select-none overflow-hidden relative">
      {/* Header Bar */}
      <div className="bg-warehouse-900 border-b border-warehouse-800 px-6 py-3 flex items-center justify-between z-20">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-brand-cyan flex items-center justify-center text-white shadow-md">
            <Box className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="font-extrabold text-base text-white">3D Warehouse Digital Twin Space</h1>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-mono text-[10px] font-bold border border-emerald-500/30">
                LIVE SPATIAL MODEL
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono">
              Dedicated Interactive R3F Digital Twin & Route Renderer
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode('3D')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              viewMode === '3D' ? 'bg-brand-500 text-white shadow-md' : 'bg-warehouse-850 text-slate-300 hover:bg-warehouse-800'
            }`}
          >
            3D TWIN
          </button>
          <button
            onClick={() => setViewMode('2D')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              viewMode === '2D' ? 'bg-brand-500 text-white shadow-md' : 'bg-warehouse-850 text-slate-300 hover:bg-warehouse-800'
            }`}
          >
            2D FLOORPLAN
          </button>
          <button
            onClick={() => setViewMode('HEATMAP')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              viewMode === 'HEATMAP' ? 'bg-brand-500 text-white shadow-md' : 'bg-warehouse-850 text-slate-300 hover:bg-warehouse-800'
            }`}
          >
            HEATMAP
          </button>
          <button
            onClick={() => setViewMode('ROUTES')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              viewMode === 'ROUTES' ? 'bg-brand-500 text-white shadow-md' : 'bg-warehouse-850 text-slate-300 hover:bg-warehouse-800'
            }`}
          >
            ROUTES
          </button>
        </div>
      </div>

      {/* Full-Viewport 3D Digital Twin Scene */}
      <div className="flex-1 relative bg-warehouse-950">
        <WarehouseScene />
      </div>
    </div>
  );
}
