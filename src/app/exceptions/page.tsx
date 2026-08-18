'use client';

import React, { useState } from 'react';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';
import { AlertOctagon, ShieldAlert, ArrowRight, CheckCircle2, RefreshCw, Search } from 'lucide-react';

const MOCK_EXCEPTIONS = [
  {
    code: 'EXC-104',
    type: 'DAMAGED_ITEM',
    severity: 'CRITICAL',
    title: '3 Damaged Units of SKU WH-2048 at Bin A01-01-02',
    description: 'Physical count inspection detected cracked housing on 3 IoT Telemetry modules.',
    affectedSku: 'WH-2048',
    affectedOrder: 'ORD-1042',
    suggestedAction: 'Place affected order on quarantine hold and pull replacement stock from Bin A01-01-03.',
    status: 'OPEN',
  },
  {
    code: 'EXC-105',
    type: 'QUANTITY_MISMATCH',
    severity: 'WARNING',
    title: 'Quantity Mismatch (-2 units) at Bin A02-04-01',
    description: 'Expected 14 units of CNC Motor WH-1024; picker found only 12.',
    affectedSku: 'WH-1024',
    affectedOrder: 'ORD-1007',
    suggestedAction: 'Update bin stock record and initiate inventory recount.',
    status: 'OPEN',
  },
  {
    code: 'EXC-106',
    type: 'LOCATION_MISMATCH',
    severity: 'WARNING',
    title: 'Missing SKU WH-5020 at Bin C01-02-03',
    description: 'Bin tag mismatch during bulk replenishment pass.',
    affectedSku: 'WH-5020',
    affectedOrder: 'None',
    suggestedAction: 'Search alternate stock bin B-14.',
    status: 'OPEN',
  },
];

export default function ExceptionsPage() {
  const { addLiveEvent, setCopilotOpen, sendCopilotQuery } = useWarehouseStore();
  const [exceptions, setExceptions] = useState(MOCK_EXCEPTIONS);

  const handleResolve = (code: string) => {
    setExceptions(exceptions.map(e => e.code === code ? { ...e, status: 'RESOLVED' } : e));
    addLiveEvent({
      id: `evt-exc-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      message: `Exception ${code} resolved by Operations Manager.`,
      type: 'SUCCESS',
    });
  };

  return (
    <div className="p-6 space-y-6 select-none font-sans text-slate-100 max-w-5xl mx-auto">
      <div>
        <h1 className="font-extrabold text-2xl tracking-tight text-white flex items-center space-x-3">
          <AlertOctagon className="w-7 h-7 text-rose-400" />
          <span>Exception Center — EXCEPTION → DECISION → RESOLUTION</span>
        </h1>
        <p className="text-xs text-slate-400 font-mono mt-1">
          Centralized Operational Discrepancy & Anomaly Resolution Workflow
        </p>
      </div>

      {/* Exception Lifecycle Flow Banner */}
      <div className="bg-warehouse-900 border border-warehouse-800 p-4 rounded-2xl flex items-center justify-between font-mono text-xs text-slate-300 shadow-md">
        <div className="flex items-center space-x-2 text-rose-400 font-bold">
          <AlertOctagon className="w-4 h-4" /> <span>EXCEPTION</span>
        </div>
        <ArrowRight className="w-4 h-4 text-slate-600" />
        <div className="flex items-center space-x-2 text-amber-400 font-bold">
          <span>AI ANALYSIS</span>
        </div>
        <ArrowRight className="w-4 h-4 text-slate-600" />
        <div className="flex items-center space-x-2 text-brand-cyan font-bold">
          <span>MANAGER DECISION</span>
        </div>
        <ArrowRight className="w-4 h-4 text-slate-600" />
        <div className="flex items-center space-x-2 text-emerald-400 font-bold">
          <CheckCircle2 className="w-4 h-4" /> <span>RESOLUTION</span>
        </div>
      </div>

      {/* Exceptions List */}
      <div className="space-y-4">
        {exceptions.map((exc) => (
          <div
            key={exc.code}
            className={`p-5 rounded-2xl border transition-all space-y-3 ${
              exc.status === 'RESOLVED'
                ? 'bg-warehouse-900/60 border-warehouse-800 opacity-60'
                : exc.severity === 'CRITICAL'
                ? 'bg-rose-500/10 border-rose-500/30'
                : 'bg-amber-500/10 border-amber-500/30'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="font-extrabold text-sm font-mono text-slate-100">{exc.code}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                  exc.severity === 'CRITICAL' ? 'bg-rose-500/20 text-rose-400' : 'bg-amber-500/20 text-amber-400'
                }`}>
                  {exc.type}
                </span>
              </div>
              <span className="text-xs font-mono text-slate-400">STATUS: <b>{exc.status}</b></span>
            </div>

            <div>
              <h3 className="font-bold text-sm text-slate-100">{exc.title}</h3>
              <p className="text-xs text-slate-300 mt-1">{exc.description}</p>
            </div>

            <div className="bg-warehouse-850 p-3 rounded-xl border border-warehouse-750 text-xs font-sans space-y-1">
              <span className="text-[10px] font-bold text-brand-cyan uppercase tracking-wider block font-mono">
                AI SUGGESTED RESOLUTION:
              </span>
              <p className="text-slate-200 font-semibold">{exc.suggestedAction}</p>
            </div>

            {exc.status !== 'RESOLVED' && (
              <div className="flex items-center space-x-2 pt-1">
                <button
                  onClick={() => handleResolve(exc.code)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-emerald-600 hover:from-brand-500 hover:to-emerald-500 text-white font-extrabold text-xs shadow-md shadow-brand-500/20 flex items-center space-x-1.5 transition-all"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>CONFIRM & EXECUTE RESOLUTION</span>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
