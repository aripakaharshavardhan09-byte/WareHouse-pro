'use client';

import React from 'react';
import { Truck, Clock, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';

const DOCKS = [
  { dock: 'DOCK-01', order: 'ORD-1150', carrier: 'FedEx Express', status: 'DISPATCHED', deadline: 'Completed' },
  { dock: 'DOCK-02', order: 'ORD-1200', carrier: 'DHL Express', status: 'LOADING', deadline: '15m remaining' },
  { dock: 'DOCK-03', order: 'ORD-1220', carrier: 'UPS Ground', status: 'READY', deadline: '40m remaining' },
  { dock: 'DOCK-04', order: 'ORD-1042', carrier: 'FedEx Express Air', status: 'READY', deadline: '24m remaining (URGENT)' },
  { dock: 'DOCK-05', order: 'ORD-1250', carrier: 'Internal Fleet', status: 'DISPATCHED', deadline: 'Completed' },
  { dock: 'DOCK-06', order: 'ORD-1300', carrier: 'DHL Express', status: 'READY', deadline: '90m remaining' },
];

export default function DispatchPage() {
  return (
    <div className="p-6 space-y-6 select-none font-sans text-slate-100">
      <div>
        <h1 className="font-extrabold text-2xl tracking-tight text-white flex items-center space-x-3">
          <Truck className="w-7 h-7 text-brand-cyan" />
          <span>Loading Docks & Dispatch Tracking</span>
        </h1>
        <p className="text-xs text-slate-400 font-mono mt-1">
          Carrier Logistics Staging & SLA Cutoff Monitoring
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {DOCKS.map((d) => (
          <div key={d.dock} className="bg-warehouse-900 border border-warehouse-800 p-5 rounded-2xl space-y-3 shadow-xl">
            <div className="flex justify-between items-center">
              <span className="font-extrabold text-base text-slate-100 font-mono">{d.dock}</span>
              <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold font-mono ${
                d.status === 'DISPATCHED'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                  : d.status === 'LOADING'
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                  : 'bg-brand-500/10 text-brand-cyan border border-brand-500/30'
              }`}>
                {d.status}
              </span>
            </div>

            <div className="bg-warehouse-850 p-3 rounded-xl border border-warehouse-750 font-mono text-xs space-y-1">
              <p className="text-slate-400">Assigned Order: <b className="text-white">{d.order}</b></p>
              <p className="text-slate-400">Carrier: <b className="text-brand-cyan">{d.carrier}</b></p>
              <p className="text-slate-400">SLA Cutoff: <b className={d.deadline.includes('URGENT') ? 'text-rose-400 font-bold' : 'text-slate-200'}>{d.deadline}</b></p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
