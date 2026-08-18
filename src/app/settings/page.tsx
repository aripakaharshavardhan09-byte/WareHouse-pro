'use client';

import React from 'react';
import { Settings, ShieldCheck, Database, Key, Bell, Cpu } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="p-6 space-y-6 select-none font-sans text-slate-100 max-w-4xl mx-auto">
      <div>
        <h1 className="font-extrabold text-2xl tracking-tight text-white flex items-center space-x-3">
          <Settings className="w-7 h-7 text-brand-cyan" />
          <span>System & Warehouse Configuration</span>
        </h1>
        <p className="text-xs text-slate-400 font-mono mt-1">
          SmartFulfill X Operational Engine Settings
        </p>
      </div>

      <div className="bg-warehouse-900 border border-warehouse-800 rounded-2xl p-6 shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-warehouse-800 pb-4">
          <div className="flex items-center space-x-3">
            <Cpu className="w-5 h-5 text-brand-cyan" />
            <div>
              <h3 className="font-bold text-sm text-slate-100">AI Decision Engine Mode</h3>
              <p className="text-[10px] text-slate-400 font-mono">Gemini API / Local Deterministic Decision Engine</p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono font-bold border border-emerald-500/30">
            DETERMINISTIC FALLBACK ACTIVE
          </span>
        </div>

        <div className="flex items-center justify-between border-b border-warehouse-800 pb-4">
          <div className="flex items-center space-x-3">
            <Database className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="font-bold text-sm text-slate-100">Database Engine</h3>
              <p className="text-[10px] text-slate-400 font-mono">SQLite (Zero-Config Embedded local dev.db)</p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-brand-500/10 text-brand-cyan text-xs font-mono font-bold border border-brand-500/30">
            CONNECTED
          </span>
        </div>
      </div>
    </div>
  );
}
