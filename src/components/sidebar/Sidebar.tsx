'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Box, 
  ShoppingBag, 
  Package, 
  GitMerge, 
  Navigation, 
  Archive, 
  CheckSquare, 
  Truck, 
  AlertOctagon, 
  BarChart3, 
  Bot, 
  Settings,
  Activity
} from 'lucide-react';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';

const NAV_ITEMS = [
  { label: 'Command Center', icon: LayoutDashboard, href: '/' },
  { label: 'Master Activities', icon: Activity, href: '/activities', badge: 'LIVE', badgeColor: 'bg-emerald-500/20 text-emerald-400' },
  { label: '3D Warehouse Twin', icon: Box, href: '/3d-warehouse', badge: '3D SPACE', badgeColor: 'bg-brand-500/20 text-brand-cyan' },
  { label: 'Orders', icon: ShoppingBag, href: '/orders', badge: '10' },
  { label: 'Inventory', icon: Package, href: '/inventory', badge: '6' },
  { label: 'Allocation', icon: GitMerge, href: '/allocation', badge: 'Urgent', badgeColor: 'bg-amber-500/20 text-amber-400' },
  { label: 'Picking', icon: Navigation, href: '/picking' },
  { label: 'Packing', icon: Archive, href: '/packing' },
  { label: 'Quality Check', icon: CheckSquare, href: '/quality' },
  { label: 'Dispatch', icon: Truck, href: '/dispatch' },
  { label: 'Exceptions', icon: AlertOctagon, href: '/exceptions', badge: '3', badgeColor: 'bg-rose-500/20 text-rose-400' },
  { label: 'Analytics', icon: BarChart3, href: '/analytics' },
  { label: 'AI Copilot', icon: Bot, href: '/copilot' },
  { label: 'Settings', icon: Settings, href: '/settings' },
];

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const { userRole } = useWarehouseStore();

  return (
    <aside className="w-60 bg-warehouse-900 border-r border-warehouse-800 flex flex-col h-[calc(100vh-4rem)] sticky top-16 select-none z-30">
      <div className="p-3">
        <div className="flex items-center justify-between px-3 mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono">
            OPERATIONAL NAV
          </span>
          <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-brand-500/20 text-brand-cyan">
            {userRole}
          </span>
        </div>

        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all group ${
                  isActive
                    ? 'bg-brand-500/15 text-brand-cyan border border-brand-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-warehouse-850'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-brand-cyan' : 'text-slate-400 group-hover:text-slate-200'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`px-1.5 py-0.5 text-[10px] font-mono rounded font-bold ${item.badgeColor || 'bg-warehouse-800 text-slate-300'}`}>
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer KPI Status Widget */}
      <div className="mt-auto p-3 border-t border-warehouse-800 bg-warehouse-950/50">
        <div className="p-2.5 rounded-xl bg-warehouse-850 border border-warehouse-700/70">
          <div className="flex items-center justify-between text-[11px] mb-1.5">
            <span className="text-slate-400 font-medium">Warehouse Health</span>
            <span className="font-bold text-emerald-400 font-mono">87 / 100</span>
          </div>
          <div className="w-full bg-warehouse-800 rounded-full h-1.5 overflow-hidden">
            <div className="bg-gradient-to-r from-brand-cyan via-emerald-400 to-emerald-500 h-full w-[87%]" />
          </div>
          <p className="text-[10px] text-slate-400 mt-2 font-mono">
            Zone B traffic congestion active
          </p>
        </div>
      </div>
    </aside>
  );
};
