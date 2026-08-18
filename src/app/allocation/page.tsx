'use client';

import React from 'react';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';
import { evaluateSmartAllocation } from '@/lib/engines/allocationEngine';
import { GitMerge, AlertTriangle, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';

export default function AllocationPage() {
  const { setAllocationProposal } = useWarehouseStore();

  const sampleProposal = evaluateSmartAllocation({
    sku: 'WH-2048',
    productName: 'Industrial IoT Telemetry Sensor Module',
    urgentOrderNumber: 'ORD-1001',
    urgentOrderRequested: 10,
    availableStock: 7,
    competingOrderNumber: 'ORD-1007',
    competingOrderReserved: 5,
    urgentSlaMinutes: 35,
    competingSlaMinutes: 240,
  });

  return (
    <div className="p-6 space-y-6 select-none font-sans text-slate-100 max-w-6xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="font-extrabold text-2xl tracking-tight text-white flex items-center space-x-3">
          <GitMerge className="w-7 h-7 text-amber-400" />
          <span>Smart Inventory Allocation Engine</span>
        </h1>
        <p className="text-xs text-slate-400 font-mono mt-1">
          Automated Stock Conflict Resolution & Reallocation Decision Engine
        </p>
      </div>

      {/* Main Conflict Resolution Showcase Card */}
      <div className="bg-warehouse-900 border border-brand-500/40 p-6 rounded-2xl shadow-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-warehouse-800 pb-4">
          <div>
            <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider block font-mono">
              STOCKOUT CONFLICT DETECTED
            </span>
            <h2 className="text-lg font-bold text-white">SKU WH-2048 (IoT Telemetry Sensor)</h2>
          </div>
          <span className="px-3 py-1 rounded-full bg-rose-500/10 text-rose-400 text-xs font-bold border border-rose-500/30">
            Shortage: -3 Units
          </span>
        </div>

        {/* Conflict Visual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-warehouse-850 p-4 rounded-xl border border-warehouse-750 space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-bold text-slate-100">Urgent VIP Order ORD-1001</span>
              <span className="text-xs font-mono font-bold text-rose-400">35m to SLA Cutoff</span>
            </div>
            <div className="text-xs text-slate-300 space-y-1 font-mono">
              <p>Requested Quantity: <b>10 units</b></p>
              <p>Current Available Stock: <b className="text-amber-400">7 units</b></p>
              <p>Status: <b className="text-rose-400">Stock Shortage (-3)</b></p>
            </div>
          </div>

          <div className="bg-warehouse-850 p-4 rounded-xl border border-warehouse-750 space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-bold text-slate-100">Standard Order ORD-1007</span>
              <span className="text-xs font-mono font-bold text-emerald-400">240m to SLA Cutoff</span>
            </div>
            <div className="text-xs text-slate-300 space-y-1 font-mono">
              <p>Reserved Quantity: <b>5 units</b></p>
              <p>SLA Cutoff Window: <b>4 hours</b></p>
              <p>Status: <b className="text-emerald-400">Flexible Staging</b></p>
            </div>
          </div>
        </div>

        {/* AI Proposal Card */}
        <div className="bg-brand-500/10 p-5 rounded-xl border border-brand-500/30 space-y-3">
          <span className="text-xs font-bold text-brand-cyan uppercase tracking-wider block font-mono">
            AI SMART REALLOCATION PROPOSAL
          </span>
          <p className="text-sm font-bold text-white">{sampleProposal.recommendedAction}</p>
          <p className="text-xs text-slate-300 leading-relaxed border-t border-brand-500/20 pt-2">
            {sampleProposal.reason}
          </p>

          <div className="pt-2">
            <button
              onClick={() => setAllocationProposal(sampleProposal)}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-emerald-600 hover:from-brand-500 hover:to-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-brand-500/20 flex items-center space-x-2 transition-all transform hover:scale-105"
            >
              <span>INSPECT & CONFIRM REALLOCATION</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
