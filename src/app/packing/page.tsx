'use client';

import React from 'react';
import { Archive, CheckCircle2, AlertTriangle, Clock, Activity } from 'lucide-react';

const STATIONS = [
  { code: 'PACK-01', status: 'BUSY', currentOrder: 'ORD-1042', queue: 3, avgTime: '110s' },
  { code: 'PACK-02', status: 'AVAILABLE', currentOrder: 'None', queue: 0, avgTime: '120s' },
  { code: 'PACK-03', status: 'BUSY', currentOrder: 'ORD-1088', queue: 2, avgTime: '115s' },
  { code: 'PACK-04', status: 'MAINTENANCE', currentOrder: 'None', queue: 0, avgTime: '140s' },
];

export default function PackingPage() {
  return (
    <div className="p-6 space-y-6 select-none font-sans text-slate-100">
      <div>
        <h1 className="font-extrabold text-2xl tracking-tight text-white flex items-center space-x-3">
          <Archive className="w-7 h-7 text-brand-cyan" />
          <span>Packing Station Operations</span>
        </h1>
        <p className="text-xs text-slate-400 font-mono mt-1">
          Packing Line Monitoring & Station Capacity Balancing
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {STATIONS.map((st) => (
          <div key={st.code} className="bg-warehouse-900 border border-warehouse-800 p-5 rounded-2xl space-y-3 shadow-xl">
            <div className="flex justify-between items-center">
              <span className="font-extrabold text-base text-slate-100 font-mono">{st.code}</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                st.status === 'AVAILABLE'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                  : st.status === 'BUSY'
                  ? 'bg-brand-500/10 text-brand-cyan border border-brand-500/30'
                  : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
              }`}>
                {st.status}
              </span>
            </div>

            <div className="bg-warehouse-850 p-3 rounded-xl border border-warehouse-750 font-mono text-xs space-y-1">
              <p className="text-slate-400">Current Order: <b className="text-white">{st.currentOrder}</b></p>
              <p className="text-slate-400">Queue Length: <b className="text-amber-400">{st.queue} orders</b></p>
              <p className="text-slate-400">Avg Pack Sec: <b className="text-slate-200">{st.avgTime}</b></p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
