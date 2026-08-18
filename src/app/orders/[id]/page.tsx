'use client';

import React from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';
import { OrderLifecycleTimeline } from '@/components/orders/OrderLifecycleTimeline';
import { PriorityCard } from '@/components/orders/PriorityCard';
import { calculateOrderPriority } from '@/lib/engines/priorityEngine';
import { 
  ShoppingBag, 
  ArrowLeft, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  Zap, 
  Box, 
  User, 
  Truck, 
  ShieldAlert,
  Eye,
  Navigation
} from 'lucide-react';
import { FulfillmentStage } from '@/types';

const MOCK_ORDER_DETAILS: Record<string, any> = {
  'ORD-1042': {
    orderNumber: 'ORD-1042',
    customerName: 'AeroTech Systems Corp (Amazon Business)',
    customerTier: 'VIP',
    currentStage: 'PICKING' as FulfillmentStage,
    priorityScore: 92,
    minutesToSla: 24,
    riskStatus: 'CRITICAL',
    picker: 'Alex Rivera (P-01)',
    zone: 'Zone A (Aisle 1)',
    dock: 'DOCK-04 (FedEx Air)',
    items: [
      {
        sku: 'WH-IPHONE15',
        name: 'Apple iPhone 15 Pro Max (256GB Natural Titanium)',
        category: 'Smartphones & Electronics',
        qty: 5,
        pickedQty: 3,
        price: 1199.00,
        bin: 'A01-01-02',
        imageUrl: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&auto=format&fit=crop&q=80',
      },
      {
        sku: 'WH-SONYXM5',
        name: 'Sony WH-1000XM5 Wireless Headphones',
        category: 'Audio & Accessories',
        qty: 2,
        pickedQty: 0,
        price: 399.99,
        bin: 'A02-04-01',
        imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&auto=format&fit=crop&q=80',
      },
    ],
  },
  'ORD-1001': {
    orderNumber: 'ORD-1001',
    customerName: 'CyberDyne Retail (Flipkart SuperSeller)',
    customerTier: 'VIP',
    currentStage: 'INVENTORY_CHECKED' as FulfillmentStage,
    priorityScore: 88,
    minutesToSla: 35,
    riskStatus: 'WARNING',
    picker: 'Unassigned',
    zone: 'Zone A (Aisle 1)',
    dock: 'DOCK-02 (DHL Express)',
    items: [
      {
        sku: 'WH-IPHONE15',
        name: 'Apple iPhone 15 Pro Max (256GB Natural Titanium)',
        category: 'Smartphones & Electronics',
        qty: 10,
        pickedQty: 0,
        price: 1199.00,
        bin: 'A01-01-02',
        imageUrl: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&auto=format&fit=crop&q=80',
      },
    ],
  },
};

export default function OrderDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const orderId = (params?.id as string) || 'ORD-1042';
  const order = MOCK_ORDER_DETAILS[orderId] || MOCK_ORDER_DETAILS['ORD-1042'];

  const { setViewMode, setSelectedObject, setCopilotOpen, sendCopilotQuery } = useWarehouseStore();

  const priorityResult = calculateOrderPriority({
    orderId: order.orderNumber,
    orderNumber: order.orderNumber,
    customerTier: order.customerTier,
    minutesToSla: order.minutesToSla,
    inventoryAvailable: true,
    pickingDistanceMeters: 184,
    zoneCongested: false,
    dockAvailable: true,
    totalQuantity: order.items.reduce((acc: number, item: any) => acc + item.qty, 0),
  });

  const totalValue = order.items.reduce((acc: number, item: any) => acc + item.qty * item.price, 0);

  const handleShow3D = () => {
    setViewMode('3D');
    setSelectedObject({
      type: 'ORDER',
      id: order.orderNumber,
      title: order.orderNumber,
      data: order,
    });
    router.push('/3d-warehouse');
  };

  return (
    <div className="p-6 space-y-6 select-none font-sans text-slate-100 max-w-6xl mx-auto">
      {/* Back Button & Top Navigation */}
      <div className="flex items-center justify-between border-b border-warehouse-800 pb-4">
        <div className="flex items-center space-x-3">
          <Link
            href="/orders"
            className="p-2 rounded-xl bg-warehouse-900 hover:bg-warehouse-850 border border-warehouse-750 text-slate-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="font-extrabold text-2xl tracking-tight text-white">{order.orderNumber}</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-brand-500/20 text-brand-cyan font-mono text-xs font-bold border border-brand-500/30">
                {order.currentStage}
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono mt-0.5">{order.customerName}</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleShow3D}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-cyan hover:from-brand-500 hover:to-brand-cyan text-white font-extrabold text-xs shadow-md flex items-center space-x-1.5 transition-all"
          >
            <Eye className="w-4 h-4" />
            <span>SHOW LOCATION IN 3D</span>
          </button>
        </div>
      </div>

      {/* SLA Risk Banner */}
      {order.minutesToSla <= 30 && (
        <div className="bg-rose-500/10 border border-rose-500/30 p-4 rounded-2xl flex items-center justify-between text-xs text-rose-300">
          <div className="flex items-center space-x-2 font-bold">
            <AlertTriangle className="w-4 h-4" />
            <span>CRITICAL SLA CUTOFF RISK: Only {order.minutesToSla} minutes remaining in dispatch cutoff window!</span>
          </div>
          <button
            onClick={() => {
              setCopilotOpen(true);
              sendCopilotQuery(`Prioritize order ${order.orderNumber} for immediate pick.`);
            }}
            className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-[11px]"
          >
            EXECUTE PRIORITY PICK
          </button>
        </div>
      )}

      {/* Lifecycle Timeline */}
      <OrderLifecycleTimeline currentStage={order.currentStage} orderNumber={order.orderNumber} />

      {/* Main Grid: Items List Left, Order Metrics Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Cols: Order Items Table with Amazon/Flipkart Product Imagery */}
        <div className="lg:col-span-7 bg-warehouse-900 border border-warehouse-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex justify-between items-center border-b border-warehouse-800 pb-3">
            <span className="font-bold text-sm text-slate-100">Order Product Manifest</span>
            <span className="text-xs font-mono text-slate-400">Total Value: <b className="text-emerald-400">${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</b></span>
          </div>

          <div className="space-y-3">
            {order.items.map((item: any) => (
              <div key={item.sku} className="p-3.5 rounded-xl bg-warehouse-850 border border-warehouse-750 flex items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <img src={item.imageUrl} alt={item.name} className="w-14 h-14 rounded-lg object-cover border border-warehouse-700 shrink-0" />
                  <div>
                    <span className="font-bold text-xs text-slate-100 block">{item.name}</span>
                    <span className="text-[10px] text-brand-cyan font-mono block">SKU: {item.sku}</span>
                    <span className="text-[10px] text-slate-400 font-mono">Bin Location: <b className="text-amber-400">{item.bin}</b></span>
                  </div>
                </div>

                <div className="text-right font-mono text-xs shrink-0">
                  <span className="text-slate-400 block">QTY: <b>{item.qty} units</b></span>
                  <span className="font-bold text-slate-200 block">${item.price.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 5 Cols: Priority Rationale Card */}
        <div className="lg:col-span-5 space-y-4">
          <PriorityCard
            priority={priorityResult}
            onStartPick={() => {
              setCopilotOpen(true);
              sendCopilotQuery(`Start picking execution for ${order.orderNumber}`);
            }}
          />

          {/* Logistics Staging Summary */}
          <div className="bg-warehouse-900 border border-warehouse-800 p-4 rounded-2xl space-y-2 font-mono text-xs text-slate-300">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">LOGISTICS DETAILS</span>
            <p>Assigned Picker: <b className="text-slate-100">{order.picker}</b></p>
            <p>Warehouse Zone: <b className="text-brand-cyan">{order.zone}</b></p>
            <p>Dispatch Dock: <b className="text-amber-400">{order.dock}</b></p>
          </div>
        </div>
      </div>
    </div>
  );
}
