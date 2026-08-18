'use client';

import React from 'react';
import Link from 'next/link';
import { Activity, ShoppingBag, Package, AlertTriangle, Truck, Eye, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';

const RECENT_ACTIVITIES = [
  { time: '18:24:12', text: 'Order ORD-1042 entered Picking stage in Zone A.', type: 'INFO' },
  { time: '18:22:05', text: 'Smart Allocation Proposal approved for SKU WH-IPHONE15 (+7 units allocated to ORD-1001).', type: 'SUCCESS' },
  { time: '18:18:40', text: 'Stockout alert issued for Sony WH-1000XM5 (12 units remaining).', type: 'WARNING' },
  { time: '18:15:10', text: 'FedEx Express Air staged at Loading Dock DOCK-04.', type: 'INFO' },
];

export default function MasterActivitiesPage() {
  const { setCopilotOpen, sendCopilotQuery } = useWarehouseStore();

  return (
    <div className="p-6 space-y-6 select-none font-sans text-slate-100 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-warehouse-800 pb-4">
        <div>
          <h1 className="font-extrabold text-2xl tracking-tight text-white flex items-center space-x-3">
            <Activity className="w-7 h-7 text-brand-cyan" />
            <span>Master Warehouse Operations & Activity Hub</span>
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Real-Time Activity Logs, Pending Order Queues & Stock Balances
          </p>
        </div>

        <Link
          href="/orders"
          className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md transition-colors"
        >
          <span>VIEW ALL ORDERS</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Cols: Activity Stream & Pending Orders */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-warehouse-900 border border-warehouse-800 rounded-2xl p-5 shadow-xl space-y-4">
            <span className="font-bold text-sm text-slate-100 block border-b border-warehouse-800 pb-2">
              Live Activity Audit Trail
            </span>

            <div className="space-y-3">
              {RECENT_ACTIVITIES.map((act, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-warehouse-850 border border-warehouse-750 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center space-x-3">
                    <span className="text-slate-400 text-[10px]">{act.time}</span>
                    <span className="font-medium text-slate-200">{act.text}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                    act.type === 'SUCCESS' ? 'bg-emerald-500/20 text-emerald-400' : act.type === 'WARNING' ? 'bg-amber-500/20 text-amber-400' : 'bg-brand-500/20 text-brand-cyan'
                  }`}>
                    {act.type}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Orders Queue */}
          <div className="bg-warehouse-900 border border-warehouse-800 rounded-2xl p-5 shadow-xl space-y-3">
            <span className="font-bold text-sm text-slate-100 block border-b border-warehouse-800 pb-2">
              Pending Orders Queue
            </span>

            <div className="space-y-2 font-mono text-xs">
              <Link href="/orders/ORD-1042" className="p-3 rounded-xl bg-warehouse-850 hover:bg-warehouse-800 border border-warehouse-750 flex items-center justify-between transition-colors group">
                <div>
                  <span className="font-bold text-brand-cyan group-hover:text-white transition-colors">ORD-1042</span>
                  <span className="text-slate-400 text-[10px] block">AeroTech Systems (VIP)</span>
                </div>
                <span className="text-rose-400 font-bold">24m SLA Cutoff</span>
              </Link>

              <Link href="/orders/ORD-1001" className="p-3 rounded-xl bg-warehouse-850 hover:bg-warehouse-800 border border-warehouse-750 flex items-center justify-between transition-colors group">
                <div>
                  <span className="font-bold text-brand-cyan group-hover:text-white transition-colors">ORD-1001</span>
                  <span className="text-slate-400 text-[10px] block">CyberDyne Retail (VIP)</span>
                </div>
                <span className="text-amber-400 font-bold">35m SLA Cutoff</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Warehouse Quick Links */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-warehouse-900 border border-warehouse-800 p-5 rounded-2xl shadow-xl space-y-3 font-mono text-xs">
            <span className="font-bold text-slate-100 block text-sm border-b border-warehouse-800 pb-2">
              Quick Operations Navigation
            </span>

            <Link href="/inventory" className="p-3 rounded-xl bg-warehouse-850 hover:bg-warehouse-800 flex items-center justify-between transition-colors">
              <span>Inventory Stock Master</span>
              <ArrowRight className="w-4 h-4 text-brand-cyan" />
            </Link>

            <Link href="/picking" className="p-3 rounded-xl bg-warehouse-850 hover:bg-warehouse-800 flex items-center justify-between transition-colors">
              <span>Picking Tasks & Routes</span>
              <ArrowRight className="w-4 h-4 text-brand-cyan" />
            </Link>

            <Link href="/dispatch" className="p-3 rounded-xl bg-warehouse-850 hover:bg-warehouse-800 flex items-center justify-between transition-colors">
              <span>Dispatch & Loading Docks</span>
              <ArrowRight className="w-4 h-4 text-brand-cyan" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
