'use client';

import React, { useState } from 'react';
import { Archive, CheckSquare, Scan, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';

export const WorkerDashboard: React.FC = () => {
  const { addLiveEvent } = useWarehouseStore();
  const [scanned, setScanned] = useState(false);

  const handleScan = () => {
    setScanned(true);
    addLiveEvent({
      id: `evt-scan-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      message: 'Barcode scanned for ORD-1042: SKU WH-2048 verified.',
      type: 'SUCCESS',
    });
  };

  return (
    <div className="space-y-6 select-none font-sans text-slate-100 max-w-3xl mx-auto">
      <div className="flex items-center justify-between bg-warehouse-900 border border-brand-500/40 p-4 rounded-2xl shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-brand-500 flex items-center justify-center text-white font-extrabold text-sm shadow-md">
            🏭
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="font-extrabold text-base text-white">Pack & QC Inspector Workstation</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-400 font-mono text-[10px] font-bold border border-purple-500/30">
                PACK-01 ACTIVE
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono">
              Barcode Verification, Package Labeling & QC Inspection
            </p>
          </div>
        </div>
      </div>

      <div className="bg-warehouse-900 border border-warehouse-800 p-5 rounded-2xl space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-warehouse-800 pb-3">
          <span className="font-bold text-sm text-slate-100">Barcode Scanner Simulator</span>
          <span className="text-xs font-mono text-brand-cyan">ORD-1042</span>
        </div>

        <div className="bg-warehouse-850 p-6 rounded-xl border border-warehouse-750 text-center space-y-3">
          <Scan className="w-10 h-10 text-brand-cyan mx-auto animate-pulse" />
          <p className="font-bold text-sm text-slate-100">Scan Package Shipping Barcode</p>

          <button
            onClick={handleScan}
            className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-extrabold text-xs shadow-md transition-all"
          >
            SIMULATE BARCODE SCAN (SKU WH-2048)
          </button>

          {scanned && (
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-bold flex items-center justify-center space-x-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>BARCODE VERIFIED: SKU WH-2048 (7 UNITS)</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
