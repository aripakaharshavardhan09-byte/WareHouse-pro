'use client';

import React from 'react';
import Link from 'next/link';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';
import { evaluateStockHealth } from '@/lib/engines/stockEngine';
import { Package, AlertTriangle, RefreshCw, Eye, ArrowRight, CheckCircle2 } from 'lucide-react';

const MOCK_INVENTORIES = [
  { sku: 'WH-2048', name: 'Industrial IoT Telemetry Sensor Module', category: 'Electronics', available: 184, reserved: 42, damaged: 3, dailyDemand: 38, reorderLevel: 100, bin: 'A01-01-02', abc: 'A' },
  { sku: 'WH-1024', name: 'Precision CNC Micro-Stepper Motor', category: 'Heavy Machinery', available: 12, reserved: 5, damaged: 0, dailyDemand: 45, reorderLevel: 100, bin: 'A02-04-01', abc: 'A' },
  { sku: 'WH-3096', name: 'High-Density Lithium Battery Pack 48V', category: 'Electronics', available: 95, reserved: 30, damaged: 1, dailyDemand: 22, reorderLevel: 80, bin: 'B01-01-02', abc: 'A' },
  { sku: 'WH-4012', name: 'Automated Guided Vehicle Optical Lens', category: 'Optics', available: 0, reserved: 0, damaged: 0, dailyDemand: 50, reorderLevel: 150, bin: 'B03-02-01', abc: 'B' },
  { sku: 'WH-5020', name: 'Heavy-Duty M12 Titanium Fasteners (100pk)', category: 'Fasteners', available: 450, reserved: 60, damaged: 0, dailyDemand: 60, reorderLevel: 200, bin: 'D01-01-01', abc: 'C' },
  { sku: 'WH-6110', name: 'Cold-Chain Cryogenic Bio-Container', category: 'Medical', available: 48, reserved: 10, damaged: 0, dailyDemand: 12, reorderLevel: 50, bin: 'C01-01-01', abc: 'A' },
];

export default function InventoryPage() {
  const { setCopilotOpen, sendCopilotQuery, addLiveEvent } = useWarehouseStore();

  const handleReplenish = (sku: string, qty: number) => {
    addLiveEvent({
      id: `evt-repl-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      message: `Replenishment order created for ${sku} (+${qty} units).`,
      type: 'SUCCESS',
      sku,
    });
    setCopilotOpen(true);
    sendCopilotQuery(`Confirm replenishment order status for SKU ${sku}.`);
  };

  return (
    <div className="p-6 space-y-6 select-none font-sans text-slate-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-extrabold text-2xl tracking-tight text-white flex items-center space-x-3">
            <Package className="w-7 h-7 text-brand-cyan" />
            <span>Inventory Intelligence & Stock Alerts</span>
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Real-Time SKU Monitoring, ABC Classification & Predictive Replenishment
          </p>
        </div>

        <Link
          href="/inventory/data-view"
          className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-warehouse-900 hover:bg-warehouse-850 border border-warehouse-750 text-brand-cyan text-xs font-bold transition-colors"
        >
          <Eye className="w-4 h-4" />
          <span>ACCESSIBLE 2D DATA VIEW (WCAG 90+)</span>
        </Link>
      </div>

      {/* Low-Stock Alert Banners */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MOCK_INVENTORIES.map((inv) => {
          const evalRes = evaluateStockHealth({
            sku: inv.sku,
            productName: inv.name,
            availableQty: inv.available,
            reservedQty: inv.reserved,
            damagedQty: inv.damaged,
            dailyDemand: inv.dailyDemand,
            reorderLevel: inv.reorderLevel,
            locationBin: inv.bin,
          });

          if (evalRes.status === 'HEALTHY') return null;

          return (
            <div
              key={inv.sku}
              className={`p-4 rounded-2xl border flex flex-col justify-between space-y-3 ${
                evalRes.status === 'CRITICAL_STOCKOUT'
                  ? 'bg-rose-500/10 border-rose-500/30'
                  : 'bg-amber-500/10 border-amber-500/30'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-xs text-slate-100 font-mono">{inv.sku} - {inv.name}</span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-black/40 text-amber-400">
                    Bin: {inv.bin}
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-200">{evalRes.alertMessage}</p>
              </div>

              <div className="flex items-center justify-between border-t border-warehouse-800/60 pt-2">
                <span className="text-[10px] font-mono text-slate-400">
                  Est. Depletion: <b>{evalRes.estimatedDepletionHours}h</b>
                </span>

                <button
                  onClick={() => handleReplenish(inv.sku, evalRes.recommendedReplenishmentQty)}
                  className="px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-bold text-[11px] flex items-center space-x-1 shadow-sm transition-all"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>CREATE REPLENISHMENT (+{evalRes.recommendedReplenishmentQty})</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Inventory Table */}
      <div className="bg-warehouse-900 border border-warehouse-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-4 border-b border-warehouse-800 flex items-center justify-between">
          <span className="font-bold text-sm text-slate-100">SKU Inventory Master Catalog</span>
          <span className="text-xs font-mono text-slate-400">6 SKUs Tracked</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-warehouse-850 text-slate-400 font-mono text-[10px] uppercase border-b border-warehouse-800">
              <tr>
                <th className="p-3">SKU</th>
                <th className="p-3">Product Name</th>
                <th className="p-3">ABC</th>
                <th className="p-3">Available</th>
                <th className="p-3">Reserved</th>
                <th className="p-3">Damaged</th>
                <th className="p-3">Days Remaining</th>
                <th className="p-3">Location Bin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warehouse-800/60 font-mono">
              {MOCK_INVENTORIES.map((inv) => {
                const days = inv.dailyDemand > 0 ? (inv.available / inv.dailyDemand).toFixed(1) : '99';
                return (
                  <tr key={inv.sku} className="hover:bg-warehouse-850 transition-colors">
                    <td className="p-3 font-bold text-slate-100">{inv.sku}</td>
                    <td className="p-3 font-sans font-medium text-slate-200">{inv.name}</td>
                    <td className="p-3 font-bold text-brand-cyan">{inv.abc}</td>
                    <td className={`p-3 font-bold ${inv.available <= inv.reorderLevel ? 'text-amber-400' : 'text-emerald-400'}`}>
                      {inv.available}
                    </td>
                    <td className="p-3 text-slate-300">{inv.reserved}</td>
                    <td className={`p-3 ${inv.damaged > 0 ? 'text-rose-400 font-bold' : 'text-slate-400'}`}>
                      {inv.damaged}
                    </td>
                    <td className="p-3 text-slate-200">{days} days</td>
                    <td className="p-3 text-slate-300">{inv.bin}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
