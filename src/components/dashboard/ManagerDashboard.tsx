'use client';

import React from 'react';
import Link from 'next/link';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';
import { 
  ShoppingBag, 
  AlertTriangle, 
  CheckCircle2, 
  Package, 
  Activity, 
  Zap, 
  Clock, 
  Truck,
  Sparkles,
  ArrowRight,
  GitMerge,
  ShieldAlert,
  BarChart3
} from 'lucide-react';

export const ManagerDashboard: React.FC = () => {
  const { setCopilotOpen, sendCopilotQuery, setAllocationProposal } = useWarehouseStore();

  const KPIS = [
    { label: 'Orders Today', value: '248', change: '+12.4%', color: 'text-slate-100', icon: ShoppingBag },
    { label: 'Orders At Risk', value: '7', change: '3 Critical', color: 'text-rose-400', icon: AlertTriangle, alert: true },
    { label: 'Fulfillment Rate', value: '96.8%', change: '+1.2%', color: 'text-emerald-400', icon: CheckCircle2 },
    { label: 'Inventory Availability', value: '94.2%', change: '4 Low Stock', color: 'text-amber-400', icon: Package },
    { label: 'Warehouse Utilization', value: '78.5%', change: 'Zone B High', color: 'text-brand-cyan', icon: Activity },
    { label: 'Pick Rate', value: '52 /hr', change: '+4.5 picks', color: 'text-emerald-400', icon: Zap },
    { label: 'Avg Pick Time', value: '4m 12s', change: '-18s faster', color: 'text-slate-100', icon: Clock },
    { label: 'Dispatch SLA', value: '98.1%', change: 'On Track', color: 'text-emerald-400', icon: Truck },
  ];

  return (
    <div className="space-y-6">
      {/* Top Role Badge Banner */}
      <div className="flex items-center justify-between bg-warehouse-900 border border-brand-500/30 p-4 rounded-2xl shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center text-white font-extrabold text-sm shadow-md">
            🛡️
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="font-extrabold text-base text-white">Operations Manager Command Center</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-brand-500/20 text-brand-cyan font-mono text-[10px] font-bold border border-brand-500/30">
                EXECUTIVE PERMISSIONS
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono">
              Strategic Decision Oversight, Smart Allocation Approvals & SLA Risk Management
            </p>
          </div>
        </div>

        <Link
          href="/3d-warehouse"
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-cyan hover:from-brand-500 hover:to-brand-cyan text-white font-extrabold text-xs shadow-md shadow-brand-500/20 flex items-center space-x-2 transition-all transform hover:scale-105"
        >
          <span>OPEN 3D DIGITAL TWIN SPACE</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {KPIS.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={idx}
              className={`p-3 rounded-2xl border transition-all ${
                kpi.alert
                  ? 'bg-rose-500/10 border-rose-500/30 shadow-md shadow-rose-500/5'
                  : 'bg-warehouse-900 border-warehouse-800 hover:border-warehouse-700'
              }`}
            >
              <div className="flex items-center justify-between text-slate-400 mb-1">
                <span className="text-[10px] font-medium truncate">{kpi.label}</span>
                <Icon className={`w-3.5 h-3.5 ${kpi.color}`} />
              </div>
              <p className={`font-extrabold text-base font-mono ${kpi.color}`}>{kpi.value}</p>
              <span className="text-[9px] font-mono text-slate-400 mt-0.5 block truncate">{kpi.change}</span>
            </div>
          );
        })}
      </div>

      {/* Main Operations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: Operational Workflows */}
        <div className="lg:col-span-8 space-y-6">
          {/* Smart Allocation Conflict Card */}
          <div className="bg-warehouse-900 border border-brand-500/40 p-5 rounded-2xl shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-warehouse-800 pb-3">
              <div className="flex items-center space-x-2">
                <GitMerge className="w-5 h-5 text-amber-400" />
                <span className="font-bold text-sm text-slate-100">Smart Allocation Proposal Pending Approval</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">
                ACTION REQUIRED
              </span>
            </div>

            <p className="text-xs text-slate-300">
              Urgent Order <b>ORD-1001</b> requires 10 units of SKU WH-2048. Available stock: 7 units. Competing Order <b>ORD-1007</b> has 5 units reserved.
            </p>

            <div className="flex items-center space-x-3">
              <Link
                href="/allocation"
                className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-sm flex items-center space-x-1.5"
              >
                <span>REVIEW ALLOCATION DECISION</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Quick Action Navigation Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <Link href="/orders" className="p-4 rounded-2xl bg-warehouse-900 border border-warehouse-800 hover:border-brand-500/50 space-y-2 group transition-all">
              <div className="flex items-center justify-between text-brand-cyan">
                <ShoppingBag className="w-5 h-5" />
                <span className="text-[10px] font-mono font-bold bg-brand-500/20 px-2 py-0.5 rounded">10 ORDERS</span>
              </div>
              <p className="font-bold text-sm text-slate-100 group-hover:text-brand-cyan transition-colors">Orders & Priority</p>
              <p className="text-[10px] text-slate-400">Explainable Priority Engine</p>
            </Link>

            <Link href="/inventory" className="p-4 rounded-2xl bg-warehouse-900 border border-warehouse-800 hover:border-brand-500/50 space-y-2 group transition-all">
              <div className="flex items-center justify-between text-amber-400">
                <Package className="w-5 h-5" />
                <span className="text-[10px] font-mono font-bold bg-amber-500/20 px-2 py-0.5 rounded">4 LOW STOCK</span>
              </div>
              <p className="font-bold text-sm text-slate-100 group-hover:text-amber-400 transition-colors">Inventory Intelligence</p>
              <p className="text-[10px] text-slate-400">Predictive Stock Alerts</p>
            </Link>

            <Link href="/exceptions" className="p-4 rounded-2xl bg-warehouse-900 border border-warehouse-800 hover:border-brand-500/50 space-y-2 group transition-all">
              <div className="flex items-center justify-between text-rose-400">
                <ShieldAlert className="w-5 h-5" />
                <span className="text-[10px] font-mono font-bold bg-rose-500/20 px-2 py-0.5 rounded">3 OPEN</span>
              </div>
              <p className="font-bold text-sm text-slate-100 group-hover:text-rose-400 transition-colors">Exception Center</p>
              <p className="text-[10px] text-slate-400">Resolution Workflow</p>
            </Link>
          </div>
        </div>

        {/* Right 4 Cols: Health Score & AI Summary */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-warehouse-900 border border-warehouse-800 p-5 rounded-2xl shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-warehouse-800 pb-3">
              <span className="font-bold text-sm text-slate-100">Warehouse Health Score</span>
              <span className="font-bold font-mono text-emerald-400 text-base">87 / 100</span>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-slate-400">Inventory Accuracy:</span>
                <span className="text-emerald-400 font-bold">92%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Fulfillment SLA:</span>
                <span className="text-amber-400 font-bold">88%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Picking Throughput:</span>
                <span className="text-emerald-400 font-bold">81%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Exception Rate:</span>
                <span className="text-rose-400 font-bold">76%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
