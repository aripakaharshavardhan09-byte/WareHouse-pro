'use client';

import React from 'react';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';
import { calculateOptimizedPickingRoute } from '@/lib/engines/routeEngine';
import { Play, SkipForward, SkipBack, X, Sparkles, CheckCircle2, Box, ArrowRight } from 'lucide-react';

const DEMO_STEPS = [
  { step: 1, title: 'Step 1: Urgent Order Created', text: 'New urgent order ORD-1042 arrives for VIP Customer AeroTech Systems.', badge: 'ORDER CREATED' },
  { step: 2, title: 'Step 2: Priority Engine Calculation', text: 'Explainable Priority Engine calculates Priority Score: 92/100 (Dispatch deadline in 24m).', badge: 'PRIORITY: 92/100' },
  { step: 3, title: 'Step 3: Stock Insufficiency Detected', text: 'Primary Bin A01-01-02 has only 7 available units of SKU WH-2048 (Requested: 10).', badge: 'STOCK SHORTAGE' },
  { step: 4, title: 'Step 4: Competing Order Identified', text: 'Lower-priority Order ORD-1007 has 5 units reserved with 4 hours remaining in SLA window.', badge: 'COMPETING ORDER' },
  { step: 5, title: 'Step 5: Smart Allocation Engine Analysis', text: 'Engine analyzes SLA risk and formulates reallocation proposal to avoid $50k SLA penalty.', badge: 'AI ANALYSIS' },
  { step: 6, title: 'Step 6: AI Allocation Recommendation', text: 'AI recommends: Allocate 7 available to ORD-1042, hold ORD-1007 reservation, trigger replenishment.', badge: 'AI PROPOSAL' },
  { step: 7, title: 'Step 7: Manager Confirmation', text: 'Operations Manager confirms allocation proposal. Inventory allocations locked.', badge: 'CONFIRMED' },
  { step: 8, title: 'Step 8: 3D Warehouse Highlight', text: '3D Digital Twin spotlights Rack A-01 and Bin A01-01-02 in Zone A.', badge: '3D DIGITAL TWIN' },
  { step: 9, title: 'Step 9: Animated Picking Route', text: 'Optimized picking route generated: 184m distance, 4m 32s estimated, +18% route optimization.', badge: 'ROUTE ANIMATION' },
  { step: 10, title: 'Step 10: Packing Stage Assignment', text: 'Order enters Packing Station PACK-01. Barcode scanning verifies SKU accuracy.', badge: 'PACKING' },
  { step: 11, title: 'Step 11: Quality Check Inspection', text: 'Inspector AI-QC completes 5-point inspection checklist. QC Status: PASSED.', badge: 'QC PASSED' },
  { step: 12, title: 'Step 12: FedEx Express Dispatch', text: 'Staged at Loading Dock DOCK-04. Carrier FedEx Express Air scans tracking FX-8849-2049-US.', badge: 'DISPATCHED' },
  { step: 13, title: 'Step 13: Inventory State Updated', text: 'Database updates inventory balances: Available 174, Reserved 37. Replenishment triggered.', badge: 'INVENTORY UPDATED' },
  { step: 14, title: 'Step 14: KPI Dashboard Refresh', text: 'Fulfillment Rate updates to 96.8%. SLA Breach risk cleared.', badge: 'KPI UPDATED' },
  { step: 15, title: 'Step 15: AI Performance Summary', text: 'AI Copilot calculates 18 minutes saved in fulfillment cycle. Exception fully resolved!', badge: 'RESOLUTION COMPLETE' },
];

export const HackathonDemoOverlay: React.FC = () => {
  const { 
    isDemoActive, 
    demoStep, 
    nextDemoStep, 
    prevDemoStep, 
    exitDemo, 
    setViewMode,
    setActiveRoute,
    setSelectedObject
  } = useWarehouseStore();

  if (!isDemoActive) return null;

  const current = DEMO_STEPS[demoStep];

  const handleNext = () => {
    if (demoStep === 7) {
      setViewMode('3D');
      setSelectedObject({
        type: 'RACK',
        id: 'rack-a1',
        title: 'Rack A-01 (Zone A)',
        data: {}
      });
    } else if (demoStep === 8) {
      const route = calculateOptimizedPickingRoute({
        orderId: 'ORD-1042',
        orderNumber: 'ORD-1042',
        itemCount: 8,
        pickBins: [
          { code: 'A01-01-02', x: -16, y: 0.5, z: -12 },
          { code: 'B01-01-02', x: 4, y: 0.5, z: -12 },
        ],
      });
      setActiveRoute(route);
      setViewMode('ROUTES');
    }
    nextDemoStep();
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl bg-warehouse-900/95 border border-brand-500/60 backdrop-blur-md rounded-2xl p-4 shadow-2xl font-sans text-slate-100 animate-in fade-in slide-in-from-bottom-6 duration-200">
      <div className="flex items-center justify-between border-b border-warehouse-800 pb-2.5 mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center text-white font-extrabold text-xs shadow-md">
            <Sparkles className="w-4 h-4 fill-current" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-sm text-white">HACKATHON DEMO MODE</span>
              <span className="px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-cyan font-mono text-[10px] font-bold border border-brand-500/30">
                {current.badge}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-mono">2-Minute Exception → Decision → Resolution Story</p>
          </div>
        </div>

        <button
          onClick={exitDemo}
          className="p-1 rounded bg-warehouse-850 hover:bg-warehouse-800 text-slate-400 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Step Description */}
      <div className="bg-warehouse-850 p-3 rounded-xl border border-warehouse-750 space-y-1">
        <h4 className="font-bold text-xs text-brand-cyan">{current.title}</h4>
        <p className="text-xs text-slate-200 leading-relaxed">{current.text}</p>
      </div>

      {/* Controller Buttons */}
      <div className="mt-3.5 flex items-center justify-between">
        <span className="text-[11px] font-mono text-slate-400">
          Step <b>{demoStep + 1}</b> of <b>{DEMO_STEPS.length}</b>
        </span>

        <div className="flex items-center space-x-2">
          <button
            disabled={demoStep === 0}
            onClick={prevDemoStep}
            className="p-2 rounded-xl bg-warehouse-850 hover:bg-warehouse-800 disabled:opacity-40 text-slate-300 transition-colors"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          {demoStep < DEMO_STEPS.length - 1 ? (
            <button
              onClick={handleNext}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white font-extrabold text-xs shadow-md shadow-brand-500/20 flex items-center space-x-1.5 transition-all transform hover:scale-105"
            >
              <span>NEXT STEP</span>
              <SkipForward className="w-4 h-4 fill-current" />
            </button>
          ) : (
            <button
              onClick={exitDemo}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-md shadow-emerald-500/20 flex items-center space-x-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>FINISH DEMO</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
