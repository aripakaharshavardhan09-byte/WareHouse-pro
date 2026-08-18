'use client';

import React from 'react';
import Link from 'next/link';
import { Eye, ArrowLeft, Box, CheckCircle2, AlertTriangle } from 'lucide-react';

const ZONES_DATA = [
  {
    code: 'ZONE-A',
    name: 'Zone A (High Demand Pick)',
    racks: [
      {
        code: 'Rack A-01',
        bins: [
          { code: 'A01-01-01', sku: 'WH-2048', productName: 'Industrial IoT Telemetry Sensor Module', stock: 184, reserved: 42, damaged: 3, status: 'Healthy' },
          { code: 'A01-01-02', sku: 'WH-2048', productName: 'Industrial IoT Telemetry Sensor Module', stock: 120, reserved: 20, damaged: 0, status: 'Healthy' },
        ]
      },
      {
        code: 'Rack A-02',
        bins: [
          { code: 'A02-04-01', sku: 'WH-1024', productName: 'Precision CNC Micro-Stepper Motor', stock: 12, reserved: 5, damaged: 0, status: 'Low Stock' },
        ]
      }
    ]
  },
  {
    code: 'ZONE-B',
    name: 'Zone B (Bulk Storage)',
    racks: [
      {
        code: 'Rack B-01',
        bins: [
          { code: 'B01-01-02', sku: 'WH-3096', productName: 'High-Density Lithium Battery Pack 48V', stock: 95, reserved: 30, damaged: 1, status: 'Healthy' },
        ]
      },
      {
        code: 'Rack B-03',
        bins: [
          { code: 'B03-02-01', sku: 'WH-4012', productName: 'Automated Guided Vehicle Optical Lens', stock: 0, reserved: 0, damaged: 0, status: 'Out of Stock' },
        ]
      }
    ]
  }
];

export default function AccessibleDataViewPage() {
  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto font-sans text-slate-100 select-none">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-warehouse-800 pb-4">
        <div>
          <h1 className="font-extrabold text-2xl tracking-tight text-white flex items-center space-x-3">
            <Eye className="w-7 h-7 text-brand-cyan" />
            <span>Accessible Warehouse Data View</span>
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            WCAG 90+ Screen Reader & Keyboard Accessible Floor Structure
          </p>
        </div>

        <Link
          href="/inventory"
          className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-warehouse-900 hover:bg-warehouse-850 border border-warehouse-750 text-xs font-bold text-slate-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO INVENTORY</span>
        </Link>
      </div>

      {/* Semantic Accessible Tree Table */}
      <div className="space-y-6">
        {ZONES_DATA.map((z) => (
          <section key={z.code} aria-labelledby={`zone-${z.code}`} className="bg-warehouse-900 border border-warehouse-800 rounded-2xl p-4 shadow-xl space-y-4">
            <h2 id={`zone-${z.code}`} className="font-extrabold text-base text-brand-cyan flex items-center space-x-2">
              <Box className="w-5 h-5" />
              <span>{z.name}</span>
            </h2>

            {z.racks.map((r) => (
              <div key={r.code} className="bg-warehouse-850 rounded-xl p-3.5 border border-warehouse-750 space-y-2">
                <h3 className="font-bold text-xs text-slate-200 font-mono uppercase tracking-wider">{r.code}</h3>

                <table className="w-full text-left text-xs font-sans">
                  <thead className="text-[10px] text-slate-400 font-mono uppercase border-b border-warehouse-750">
                    <tr>
                      <th scope="col" className="pb-2">Bin Code</th>
                      <th scope="col" className="pb-2">SKU</th>
                      <th scope="col" className="pb-2">Product Name</th>
                      <th scope="col" className="pb-2">Available</th>
                      <th scope="col" className="pb-2">Reserved</th>
                      <th scope="col" className="pb-2">Damaged</th>
                      <th scope="col" className="pb-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-warehouse-800/60 font-mono text-[11px]">
                    {r.bins.map((b) => (
                      <tr key={b.code} className="hover:bg-warehouse-800/50">
                        <td className="py-2 font-bold text-slate-100">{b.code}</td>
                        <td className="py-2 text-brand-cyan">{b.sku}</td>
                        <td className="py-2 font-sans text-slate-300">{b.productName}</td>
                        <td className="py-2 font-bold text-emerald-400">{b.stock}</td>
                        <td className="py-2 text-slate-400">{b.reserved}</td>
                        <td className="py-2 text-rose-400">{b.damaged}</td>
                        <td className="py-2">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              b.status === 'Healthy'
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                                : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                            }`}
                          >
                            {b.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
