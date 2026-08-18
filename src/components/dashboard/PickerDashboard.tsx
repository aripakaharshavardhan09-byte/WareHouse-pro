'use client';

import React, { useState } from 'react';
import { Navigation, CheckCircle2, Box, ArrowRight, Zap } from 'lucide-react';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';

export const PickerDashboard: React.FC = () => {
  const { addLiveEvent } = useWarehouseStore();
  const [completedItems, setCompletedItems] = useState<number[]>([]);

  const PICK_LIST = [
    { id: 1, bin: 'A01-01-02', sku: 'WH-2048', name: 'Industrial IoT Telemetry Sensor Module', qty: 7 },
    { id: 2, bin: 'A02-04-01', sku: 'WH-1024', name: 'Precision CNC Micro-Stepper Motor', qty: 2 },
  ];

  const toggleItem = (id: number) => {
    if (completedItems.includes(id)) {
      setCompletedItems(completedItems.filter(i => i !== id));
    } else {
      setCompletedItems([...completedItems, id]);
    }
  };

  const handleCompletePick = () => {
    addLiveEvent({
      id: `evt-pick-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      message: 'Order ORD-1042 picking completed by Picker P-01.',
      type: 'SUCCESS',
      orderId: 'ORD-1042',
    });
  };

  return (
    <div className="space-y-6 select-none font-sans text-slate-100 max-w-3xl mx-auto">
      {/* Top Banner */}
      <div className="flex items-center justify-between bg-warehouse-900 border border-brand-500/40 p-4 rounded-2xl shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-emerald-500 flex items-center justify-center text-white font-extrabold text-sm shadow-md">
            📦
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="font-extrabold text-base text-white">Order Picker Workstation</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold border border-emerald-500/30">
                ACTIVE TASK: ORD-1042
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono">
              Step-by-Step Bin Pick Checklist & Optimized Aisle Guidance
            </p>
          </div>
        </div>
      </div>

      {/* Pick Checklist Card */}
      <div className="bg-warehouse-900 border border-warehouse-800 p-5 rounded-2xl space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-warehouse-800 pb-3">
          <span className="font-bold text-sm text-slate-100">Pick List for ORD-1042 ({completedItems.length}/{PICK_LIST.length} Picked)</span>
          <span className="text-xs font-mono text-brand-cyan">Zone A Aisle 1</span>
        </div>

        <div className="space-y-3">
          {PICK_LIST.map((item) => {
            const isDone = completedItems.includes(item.id);
            return (
              <div
                key={item.id}
                onClick={() => toggleItem(item.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                  isDone
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-warehouse-850 border-warehouse-750 hover:border-brand-500/50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
                    isDone ? 'bg-emerald-500 text-white' : 'bg-warehouse-800 text-slate-400 border border-warehouse-700'
                  }`}>
                    {isDone ? <CheckCircle2 className="w-4 h-4" /> : item.id}
                  </div>
                  <div>
                    <span className="font-mono font-bold text-sm text-brand-cyan block">BIN: {item.bin}</span>
                    <p className="font-semibold text-xs text-slate-100">{item.name}</p>
                    <span className="text-[10px] text-slate-400 font-mono">SKU: {item.sku}</span>
                  </div>
                </div>

                <div className="text-right font-mono">
                  <span className="text-xs text-slate-400 block">QTY REQ</span>
                  <span className="font-extrabold text-lg text-amber-400">{item.qty} UNITS</span>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={handleCompletePick}
          disabled={completedItems.length !== PICK_LIST.length}
          className="w-full mt-2 py-3 px-4 rounded-xl bg-gradient-to-r from-brand-600 to-emerald-600 hover:from-brand-500 hover:to-emerald-500 disabled:opacity-40 text-white font-extrabold text-xs shadow-lg flex items-center justify-center space-x-2 transition-all"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>MARK TASK PICKING COMPLETE</span>
        </button>
      </div>
    </div>
  );
};
