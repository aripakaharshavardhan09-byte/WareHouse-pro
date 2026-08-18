'use client';

import React from 'react';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';
import { GitMerge, X, AlertTriangle, CheckCircle2, ShieldCheck, RefreshCw } from 'lucide-react';

export const AllocationModal: React.FC = () => {
  const { allocationProposal, setAllocationProposal, addLiveEvent } = useWarehouseStore();

  if (!allocationProposal) return null;

  const handleApply = () => {
    addLiveEvent({
      id: `evt-alloc-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      message: `Smart Allocation applied: ${allocationProposal.allocateUrgentQty} units allocated to ${allocationProposal.urgentOrderNumber}.`,
      type: 'SUCCESS',
      orderId: allocationProposal.urgentOrderNumber,
    });
    setAllocationProposal(null); // Auto-close modal after apply
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 select-none">
      <div className="bg-warehouse-900 border border-brand-500/50 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden font-sans text-slate-100 animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-brand-900 via-warehouse-900 to-warehouse-900 p-4 border-b border-warehouse-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-brand-500/20 border border-brand-500/40 flex items-center justify-center text-brand-cyan">
              <GitMerge className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-white">AI SMART ALLOCATION PROPOSAL</h3>
              <p className="text-[10px] text-slate-400 font-mono">Stock Shortage & Competing Order Resolution</p>
            </div>
          </div>
          <button
            onClick={() => setAllocationProposal(null)}
            className="p-1 rounded bg-warehouse-850 hover:bg-warehouse-800 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-4 space-y-4 text-xs">
          {/* Conflict Summary */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-rose-500/10 border border-rose-500/30 p-3 rounded-xl">
              <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider block mb-1">
                URGENT ORDER (HIGH SLA RISK)
              </span>
              <p className="font-bold text-sm text-slate-100">{allocationProposal.urgentOrderNumber}</p>
              <div className="mt-2 space-y-0.5 font-mono text-[11px]">
                <p className="text-slate-300">Requested: <b className="text-white">{allocationProposal.urgentRequested} units</b></p>
                <p className="text-slate-300">Available: <b className="text-rose-400">{allocationProposal.urgentAvailable} units</b></p>
              </div>
            </div>

            <div className="bg-amber-500/10 border border-amber-500/30 p-3 rounded-xl">
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block mb-1">
                LOWER PRIORITY COMPETING ORDER
              </span>
              <p className="font-bold text-sm text-slate-100">{allocationProposal.competingOrderNumber}</p>
              <div className="mt-2 space-y-0.5 font-mono text-[11px]">
                <p className="text-slate-300">Reserved: <b className="text-amber-400">{allocationProposal.competingReserved} units</b></p>
                <p className="text-slate-300">SLA Window: <b className="text-emerald-400">4 hours</b></p>
              </div>
            </div>
          </div>

          {/* AI Recommended Decision */}
          <div className="bg-warehouse-850 p-3 rounded-xl border border-warehouse-750 space-y-2">
            <span className="text-[10px] font-bold text-brand-cyan uppercase tracking-wider block font-mono">
              RECOMMENDED RESOLUTION ACTION:
            </span>
            <p className="font-semibold text-slate-100 leading-snug">{allocationProposal.recommendedAction}</p>
            <p className="text-[11px] text-slate-400 border-t border-warehouse-750 pt-2 leading-relaxed">
              <b>Reasoning:</b> {allocationProposal.reason}
            </p>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="p-4 bg-warehouse-950/60 border-t border-warehouse-800 flex items-center justify-end space-x-2.5">
          <button
            onClick={() => setAllocationProposal(null)}
            className="px-4 py-2 rounded-xl bg-warehouse-850 hover:bg-warehouse-800 border border-warehouse-750 text-slate-300 font-semibold text-xs transition-colors"
          >
            CANCEL
          </button>
          <button
            onClick={handleApply}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-emerald-600 hover:from-brand-500 hover:to-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-brand-500/20 flex items-center space-x-2 transition-all transform hover:scale-105"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>APPLY SMART ALLOCATION</span>
          </button>
        </div>
      </div>
    </div>
  );
};
