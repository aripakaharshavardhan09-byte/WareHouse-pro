'use client';

import React from 'react';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';
import { calculateOptimizedPickingRoute } from '@/lib/engines/routeEngine';
import { X, Box, Navigation, AlertTriangle, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';

export const InspectorDrawer: React.FC = () => {
  const { 
    selectedObject, 
    clearSelection, 
    setActiveRoute, 
    setViewMode, 
    setCopilotOpen, 
    sendCopilotQuery,
    addToast
  } = useWarehouseStore();

  React.useEffect(() => {
    if (!selectedObject) return;

    // Auto-close on Escape key
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearSelection();
      }
    };

    // Auto-close after 12 seconds inactivity
    const autoCloseTimer = setTimeout(() => {
      clearSelection();
    }, 12000);

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(autoCloseTimer);
    };
  }, [selectedObject, clearSelection]);

  if (!selectedObject) return null;


  const handleShowRoute = () => {
    const route = calculateOptimizedPickingRoute({
      orderId: selectedObject.id,
      orderNumber: selectedObject.title,
      itemCount: 8,
      pickBins: [
        { code: 'A01-01-02', x: -16, y: 0.5, z: -12 },
        { code: 'A02-01-01', x: -12, y: 0.5, z: -12 },
      ],
    });
    setActiveRoute(route);
    setViewMode('ROUTES');
    clearSelection(); // Auto-close inspector after use
  };

  const handleAskAI = () => {
    setCopilotOpen(true);
    sendCopilotQuery(`Give me full details and operational recommendations for ${selectedObject.title}.`);
    clearSelection(); // Auto-close inspector after use
  };

  return (
    <div className="absolute top-4 left-4 w-80 bg-warehouse-900/95 border border-warehouse-700 backdrop-blur-md rounded-2xl shadow-2xl z-30 p-4 text-xs font-sans text-slate-100">
      <div className="flex items-center justify-between border-b border-warehouse-800 pb-2 mb-3">
        <div className="flex items-center space-x-2">
          <Box className="w-4 h-4 text-brand-cyan" />
          <span className="font-bold text-sm text-slate-100">{selectedObject.title}</span>
        </div>
        <button
          onClick={clearSelection}
          className="p-1 rounded bg-warehouse-800 hover:bg-warehouse-700 text-slate-400 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3">
        <div className="bg-warehouse-850 p-2.5 rounded-xl border border-warehouse-750 space-y-1.5 font-mono text-[11px]">
          <div className="flex justify-between">
            <span className="text-slate-400">Object Type:</span>
            <span className="font-bold text-brand-cyan">{selectedObject.type}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Location ID:</span>
            <span className="text-slate-200">{selectedObject.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Occupancy:</span>
            <span className="text-emerald-400 font-bold">82% (18/22 Bins Occupied)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Primary SKU:</span>
            <span className="text-amber-400 font-bold">WH-2048 (184 units)</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-1.5 pt-1">
          <button
            onClick={handleShowRoute}
            className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-md shadow-brand-500/20 transition-all"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>SHOW OPTIMIZED PICK ROUTE</span>
          </button>

          <button
            onClick={handleAskAI}
            className="w-full py-2 px-3 rounded-xl bg-warehouse-850 hover:bg-warehouse-800 border border-warehouse-700 text-slate-200 font-semibold text-xs flex items-center justify-center space-x-2 transition-colors"
          >
            <span>ASK AI COPILOT REASONING</span>
            <ArrowRight className="w-3.5 h-3.5 text-brand-cyan" />
          </button>
        </div>
      </div>
    </div>
  );
};
