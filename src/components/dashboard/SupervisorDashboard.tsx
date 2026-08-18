'use client';

import React from 'react';
import Link from 'next/link';
import { Activity, Users, Archive, Navigation, AlertTriangle, ArrowRight } from 'lucide-react';

export const SupervisorDashboard: React.FC = () => {
  return (
    <div className="space-y-6 select-none font-sans text-slate-100">
      {/* Top Banner */}
      <div className="flex items-center justify-between bg-warehouse-900 border border-amber-500/30 p-4 rounded-2xl shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 to-brand-500 flex items-center justify-center text-white font-extrabold text-sm shadow-md">
            👷
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="font-extrabold text-base text-white">Shift Supervisor Floor Command</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 font-mono text-[10px] font-bold border border-amber-500/30">
                FLOOR SUPERVISION
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono">
              Zone Congestion Monitoring, Task Rebalancing & Picker Queue Control
            </p>
          </div>
        </div>

        <Link
          href="/picking"
          className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-extrabold text-xs flex items-center space-x-2 shadow-md"
        >
          <span>MANAGE PICKING TASKS</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Supervisor Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-warehouse-900 border border-warehouse-800 p-5 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Active Floor Pickers</span>
            <Users className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-bold font-mono text-emerald-400">4 Pickers On Shift</p>
          <p className="text-[10px] text-slate-400 font-mono">P-01 (Zone A), P-04 (Zone B)</p>
        </div>

        <div className="bg-warehouse-900 border border-warehouse-800 p-5 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Zone B Congestion Alert</span>
            <Activity className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-bold font-mono text-amber-400">42% Volume</p>
          <p className="text-[10px] text-slate-400 font-mono">3 Forklifts operating in Aisle 3</p>
        </div>

        <div className="bg-warehouse-900 border border-warehouse-800 p-5 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Packing Line Queue</span>
            <Archive className="w-4 h-4 text-brand-cyan" />
          </div>
          <p className="text-2xl font-bold font-mono text-brand-cyan">5 Orders Queued</p>
          <p className="text-[10px] text-slate-400 font-mono">PACK-01 (Busy), PACK-02 (Available)</p>
        </div>
      </div>
    </div>
  );
};
