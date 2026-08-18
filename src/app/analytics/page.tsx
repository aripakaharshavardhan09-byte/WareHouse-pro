'use client';

import React from 'react';
import { BarChart3, Activity, CheckCircle2, TrendingUp, Zap } from 'lucide-react';

export default function AnalyticsPage() {
  const HEALTH_BREAKDOWN = [
    { category: 'Inventory Accuracy', score: 92, status: 'Optimal' },
    { category: 'Fulfillment Rate', score: 88, status: 'Healthy' },
    { category: 'Picking Efficiency', score: 81, status: 'Zone B Traffic' },
    { category: 'Packing Speed', score: 91, status: 'Optimal' },
    { category: 'Dispatch SLA', score: 84, status: 'Warning SLA' },
    { category: 'Exception Rate', score: 76, status: '3 Active' },
  ];

  return (
    <div className="p-6 space-y-6 select-none font-sans text-slate-100 max-w-6xl mx-auto">
      <div>
        <h1 className="font-extrabold text-2xl tracking-tight text-white flex items-center space-x-3">
          <BarChart3 className="w-7 h-7 text-brand-cyan" />
          <span>Operational Analytics & Warehouse Health</span>
        </h1>
        <p className="text-xs text-slate-400 font-mono mt-1">
          Decision Intelligence & Performance Breakdown Metrics
        </p>
      </div>

      {/* Health Score Overview Card */}
      <div className="bg-warehouse-900 border border-warehouse-800 p-6 rounded-2xl shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-warehouse-800 pb-4">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase font-mono block">COMPOSITE PERFORMANCE SCORE</span>
            <h2 className="text-xl font-extrabold text-white">Warehouse Health: 87 / 100</h2>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold font-mono border border-emerald-500/30">
            STABLE OPERATION
          </span>
        </div>

        {/* Health Sub-Category Progress Bars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {HEALTH_BREAKDOWN.map((item) => (
            <div key={item.category} className="bg-warehouse-850 p-4 rounded-xl border border-warehouse-750 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-200">{item.category}</span>
                <span className="font-mono font-bold text-brand-cyan">{item.score} / 100</span>
              </div>

              <div className="w-full bg-warehouse-800 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-brand-cyan to-emerald-400 h-full rounded-full"
                  style={{ width: `${item.score}%` }}
                />
              </div>

              <span className="text-[10px] text-slate-400 font-mono block">{item.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
