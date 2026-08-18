'use client';

import React from 'react';
import { CheckSquare, CheckCircle2, XCircle, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function QualityCheckPage() {
  return (
    <div className="p-6 space-y-6 select-none font-sans text-slate-100 max-w-5xl mx-auto">
      <div>
        <h1 className="font-extrabold text-2xl tracking-tight text-white flex items-center space-x-3">
          <CheckSquare className="w-7 h-7 text-emerald-400" />
          <span>Quality Check (QC) Stage</span>
        </h1>
        <p className="text-xs text-slate-400 font-mono mt-1">
          Automated SKU Accuracy, Packaging Integrity & Defect Inspection
        </p>
      </div>

      <div className="bg-warehouse-900 border border-warehouse-800 rounded-2xl p-6 shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-warehouse-800 pb-4">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase font-mono">ACTIVE QC INSPECTION SESSION</span>
            <h2 className="text-lg font-bold text-white">Order ORD-1042 Inspection</h2>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-mono text-xs font-bold border border-emerald-500/30">
            Inspector AI-QC #4
          </span>
        </div>

        {/* Inspection Criteria Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="bg-warehouse-850 p-4 rounded-xl border border-warehouse-750 flex items-center justify-between">
            <span>SKU Matching & Serialization</span>
            <span className="text-emerald-400 font-bold flex items-center space-x-1">
              <CheckCircle2 className="w-4 h-4" /> <span>PASSED</span>
            </span>
          </div>

          <div className="bg-warehouse-850 p-4 rounded-xl border border-warehouse-750 flex items-center justify-between">
            <span>Quantity Count Verification</span>
            <span className="text-emerald-400 font-bold flex items-center space-x-1">
              <CheckCircle2 className="w-4 h-4" /> <span>PASSED</span>
            </span>
          </div>

          <div className="bg-warehouse-850 p-4 rounded-xl border border-warehouse-750 flex items-center justify-between">
            <span>Packaging & Cushioning Check</span>
            <span className="text-emerald-400 font-bold flex items-center space-x-1">
              <CheckCircle2 className="w-4 h-4" /> <span>PASSED</span>
            </span>
          </div>

          <div className="bg-warehouse-850 p-4 rounded-xl border border-warehouse-750 flex items-center justify-between">
            <span>Damage & Structural Defects</span>
            <span className="text-emerald-400 font-bold flex items-center space-x-1">
              <CheckCircle2 className="w-4 h-4" /> <span>ZERO DEFECTS</span>
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-warehouse-800 pt-4">
          <span className="text-xs text-slate-400 font-mono">QC Result: <b>PASSED (100% Accuracy)</b></span>
          <button className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-emerald-500/20">
            APPROVE & PROCEED TO DISPATCH
          </button>
        </div>
      </div>
    </div>
  );
}
