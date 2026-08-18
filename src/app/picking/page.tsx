'use client';

import React from 'react';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';
import { calculateOptimizedPickingRoute } from '@/lib/engines/routeEngine';
import { Navigation, Zap, Clock, CheckCircle2, AlertTriangle, Eye, Play } from 'lucide-react';

export default function PickingPage() {
  const { setViewMode, setActiveRoute, setSelectedObject } = useWarehouseStore();

  const handleShow3DRoute = (orderNumber: string) => {
    const route = calculateOptimizedPickingRoute({
      orderId: orderNumber,
      orderNumber,
      itemCount: 8,
      pickBins: [
        { code: 'A01-01-02', x: -16, y: 0.5, z: -12 },
        { code: 'B01-01-02', x: 4, y: 0.5, z: -12 },
      ],
    });
    setActiveRoute(route);
    setViewMode('ROUTES');
  };

  return (
    <div className="p-6 space-y-6 select-none font-sans text-slate-100">
      {/* Header */}
      <div>
        <h1 className="font-extrabold text-2xl tracking-tight text-white flex items-center space-x-3">
          <Navigation className="w-7 h-7 text-brand-cyan" />
          <span>Picking Route Optimization & Task Management</span>
        </h1>
        <p className="text-xs text-slate-400 font-mono mt-1">
          A* Distance Minimization, Congestion Bypass & Picker Performance
        </p>
      </div>

      {/* Picking Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-warehouse-900 border border-warehouse-800 p-4 rounded-2xl">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">Active Pickers</span>
          <p className="text-xl font-bold font-mono text-emerald-400">4 Pickers Active</p>
        </div>
        <div className="bg-warehouse-900 border border-warehouse-800 p-4 rounded-2xl">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">Avg Pick Duration</span>
          <p className="text-xl font-bold font-mono text-slate-100">4m 12s / order</p>
        </div>
        <div className="bg-warehouse-900 border border-warehouse-800 p-4 rounded-2xl">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">Pick Accuracy</span>
          <p className="text-xl font-bold font-mono text-brand-cyan">99.2%</p>
        </div>
        <div className="bg-warehouse-900 border border-warehouse-800 p-4 rounded-2xl">
          <span className="text-[10px] text-slate-400 uppercase font-mono block">Route Optimization</span>
          <p className="text-xl font-bold font-mono text-amber-400">+18% Efficiency</p>
        </div>
      </div>

      {/* Picking Tasks Table */}
      <div className="bg-warehouse-900 border border-warehouse-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-4 border-b border-warehouse-800 flex items-center justify-between">
          <span className="font-bold text-sm text-slate-100">Active Picking Dispatch Stream</span>
          <span className="text-xs font-mono text-brand-cyan">ZONE B CONGESTION REROUTE ACTIVE</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-warehouse-850 text-slate-400 font-mono text-[10px] uppercase border-b border-warehouse-800">
              <tr>
                <th className="p-3">Task ID</th>
                <th className="p-3">Order Number</th>
                <th className="p-3">Assigned Picker</th>
                <th className="p-3">Stops</th>
                <th className="p-3">Distance</th>
                <th className="p-3">Est. Time</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warehouse-800/60 font-mono">
              <tr className="hover:bg-warehouse-850 transition-colors">
                <td className="p-3 font-bold text-slate-100">TSK-8801</td>
                <td className="p-3 text-brand-cyan font-bold">ORD-1042</td>
                <td className="p-3 font-sans text-slate-200">Alex Rivera (P-01)</td>
                <td className="p-3 text-slate-300">5 Stops</td>
                <td className="p-3 font-bold text-brand-cyan">184 meters</td>
                <td className="p-3 text-amber-400">4m 32s</td>
                <td className="p-3">
                  <button
                    onClick={() => handleShow3DRoute('ORD-1042')}
                    className="px-3 py-1 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-bold text-[10px] tracking-wider uppercase flex items-center space-x-1 shadow-sm transition-all"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>SHOW 3D ROUTE</span>
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-warehouse-850 transition-colors">
                <td className="p-3 font-bold text-slate-100">TSK-8802</td>
                <td className="p-3 text-brand-cyan font-bold">ORD-1088</td>
                <td className="p-3 font-sans text-slate-200">Elena Rostova (P-04)</td>
                <td className="p-3 text-slate-300">3 Stops</td>
                <td className="p-3 font-bold text-brand-cyan">110 meters</td>
                <td className="p-3 text-amber-400">2m 45s</td>
                <td className="p-3">
                  <button
                    onClick={() => handleShow3DRoute('ORD-1088')}
                    className="px-3 py-1 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-bold text-[10px] tracking-wider uppercase flex items-center space-x-1 shadow-sm transition-all"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>SHOW 3D ROUTE</span>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
