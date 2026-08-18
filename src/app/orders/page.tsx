'use client';

import React, { useState } from 'react';
import { OrderLifecycleTimeline } from '@/components/orders/OrderLifecycleTimeline';
import { PriorityCard } from '@/components/orders/PriorityCard';
import { calculateOrderPriority } from '@/lib/engines/priorityEngine';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Zap, 
  Navigation,
  Eye
} from 'lucide-react';
import { FulfillmentStage } from '@/types';

const MOCK_ORDERS = [
  {
    id: 'ord-1042',
    orderNumber: 'ORD-1042',
    customerName: 'AeroTech Systems Corp',
    customerTier: 'VIP' as const,
    currentStage: 'PICKING' as FulfillmentStage,
    priorityScore: 92,
    minutesToSla: 24,
    riskStatus: 'CRITICAL',
    picker: 'Alex Rivera (P-01)',
    zone: 'ZONE-A',
    itemsCount: 8,
    inventoryAvailable: true,
  },
  {
    id: 'ord-1001',
    orderNumber: 'ORD-1001',
    customerName: 'CyberDyne Industries',
    customerTier: 'VIP' as const,
    currentStage: 'INVENTORY_CHECKED' as FulfillmentStage,
    priorityScore: 88,
    minutesToSla: 35,
    riskStatus: 'WARNING',
    picker: 'Unassigned',
    zone: 'ZONE-A',
    itemsCount: 10,
    inventoryAvailable: false,
  },
  {
    id: 'ord-1007',
    orderNumber: 'ORD-1007',
    customerName: 'Global Distribution Ltd',
    customerTier: 'STANDARD' as const,
    currentStage: 'ALLOCATED' as FulfillmentStage,
    priorityScore: 54,
    minutesToSla: 240,
    riskStatus: 'NORMAL',
    picker: 'Elena Rostova (P-04)',
    zone: 'ZONE-B',
    itemsCount: 5,
    inventoryAvailable: true,
  },
  {
    id: 'ord-1088',
    orderNumber: 'ORD-1088',
    customerName: 'Apex Robotics Labs',
    customerTier: 'EXPRESS' as const,
    currentStage: 'PACKING' as FulfillmentStage,
    priorityScore: 78,
    minutesToSla: 45,
    riskStatus: 'WARNING',
    picker: 'Alex Rivera (P-01)',
    zone: 'ZONE-A',
    itemsCount: 4,
    inventoryAvailable: true,
  },
];

export default function OrdersPage() {
  const { setViewMode, setSelectedObject, setCopilotOpen, sendCopilotQuery } = useWarehouseStore();
  const [selectedOrder, setSelectedOrder] = useState(MOCK_ORDERS[0]);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const priorityResult = calculateOrderPriority({
    orderId: selectedOrder.id,
    orderNumber: selectedOrder.orderNumber,
    customerTier: selectedOrder.customerTier,
    minutesToSla: selectedOrder.minutesToSla,
    inventoryAvailable: selectedOrder.inventoryAvailable,
    pickingDistanceMeters: 184,
    zoneCongested: selectedOrder.zone === 'ZONE-B',
    dockAvailable: true,
    totalQuantity: selectedOrder.itemsCount,
  });

  const filteredOrders = MOCK_ORDERS.filter(o => 
    statusFilter === 'ALL' || o.currentStage === statusFilter || (statusFilter === 'AT_RISK' && o.riskStatus !== 'NORMAL')
  );

  return (
    <div className="p-6 space-y-6 select-none font-sans text-slate-100">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-extrabold text-2xl tracking-tight text-white flex items-center space-x-3">
            <ShoppingBag className="w-7 h-7 text-brand-cyan" />
            <span>Order Management & Priority Engine</span>
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Real-Time Order Lifecycle & Rationale-Based Priority Scoring
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex items-center space-x-2 bg-warehouse-900 border border-warehouse-800 p-1.5 rounded-xl">
          {['ALL', 'PICKING', 'ALLOCATED', 'AT_RISK'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                statusFilter === st
                  ? 'bg-brand-500 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Orders Table Left, Priority Rationale Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Cols: Orders Table */}
        <div className="lg:col-span-7 bg-warehouse-900 border border-warehouse-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="p-4 border-b border-warehouse-800 flex items-center justify-between">
            <span className="font-bold text-sm text-slate-100">Active Warehouse Orders ({filteredOrders.length})</span>
            <span className="text-xs font-mono text-brand-cyan">CLICK ORDER TO INSPECT RATIONALE</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-warehouse-850 text-slate-400 font-mono text-[10px] uppercase border-b border-warehouse-800">
                <tr>
                  <th className="p-3">Order ID</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Priority</th>
                  <th className="p-3">Stage</th>
                  <th className="p-3">SLA Cutoff</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warehouse-800/60">
                {filteredOrders.map((ord) => {
                  const isSelected = selectedOrder.id === ord.id;
                  return (
                    <tr
                      key={ord.id}
                      onClick={() => setSelectedOrder(ord)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-brand-500/15 border-l-4 border-l-brand-cyan' : 'hover:bg-warehouse-850'
                      }`}
                    >
                      <td className="p-3 font-bold font-mono text-slate-100">{ord.orderNumber}</td>
                      <td className="p-3">
                        <p className="font-semibold text-slate-200">{ord.customerName}</p>
                        <span className="text-[10px] text-slate-400 font-mono">{ord.customerTier}</span>
                      </td>
                      <td className="p-3 font-mono font-bold text-amber-400">
                        <span className="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                          {ord.priorityScore}/100
                        </span>
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-500/20 text-brand-cyan border border-brand-500/30 font-mono">
                          {ord.currentStage}
                        </span>
                      </td>
                      <td className="p-3 font-mono">
                        <span className={ord.minutesToSla <= 30 ? 'text-rose-400 font-bold' : 'text-slate-300'}>
                          {ord.minutesToSla}m left
                        </span>
                      </td>
                      <td className="p-3">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setViewMode('3D');
                            setSelectedObject({
                              type: 'ORDER',
                              id: ord.orderNumber,
                              title: ord.orderNumber,
                              data: ord,
                            });
                          }}
                          className="p-1.5 rounded bg-warehouse-800 hover:bg-brand-500 text-slate-300 hover:text-white transition-colors"
                          title="Show in 3D"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right 5 Cols: Selected Order Detail & Priority Rationale */}
        <div className="lg:col-span-5 space-y-4">
          <OrderLifecycleTimeline
            currentStage={selectedOrder.currentStage}
            orderNumber={selectedOrder.orderNumber}
          />

          <PriorityCard
            priority={priorityResult}
            onStartPick={() => {
              setCopilotOpen(true);
              sendCopilotQuery(`Start priority picking execution for ${selectedOrder.orderNumber}.`);
            }}
          />
        </div>
      </div>
    </div>
  );
}
