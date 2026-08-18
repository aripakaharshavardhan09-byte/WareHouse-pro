'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';
import { 
  Search, 
  Command, 
  X, 
  ShoppingBag, 
  Package, 
  AlertOctagon, 
  Bot, 
  Box, 
  Navigation, 
  Truck, 
  Activity,
  ArrowRight
} from 'lucide-react';

export const CommandPalette: React.FC = () => {
  const { 
    isCommandPaletteOpen, 
    setCommandPaletteOpen, 
    setViewMode, 
    setCopilotOpen, 
    sendCopilotQuery 
  } = useWarehouseStore();
  
  const router = useRouter();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!isCommandPaletteOpen);
      } else if (e.key === 'Escape' && isCommandPaletteOpen) {
        setCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, setCommandPaletteOpen]);

  if (!isCommandPaletteOpen) return null;

  const COMMANDS = [
    { label: 'Go to Orders Command Center', icon: ShoppingBag, action: () => router.push('/orders') },
    { label: 'Go to Inventory Intelligence', icon: Package, action: () => router.push('/inventory') },
    { label: 'Show At-Risk Orders in AI Copilot', icon: Bot, action: () => { setCopilotOpen(true); sendCopilotQuery('Which orders are at risk?'); } },
    { label: 'Show Low Stock Alerts', icon: AlertOctagon, action: () => router.push('/inventory') },
    { label: 'Open Exception Center', icon: AlertOctagon, action: () => router.push('/exceptions') },
    { label: 'Switch to 3D Warehouse Digital Twin', icon: Box, action: () => { router.push('/'); setViewMode('3D'); } },
    { label: 'Show Active Picking Routes', icon: Navigation, action: () => { router.push('/'); setViewMode('ROUTES'); } },
    { label: 'Show Loading Docks & Dispatch SLA', icon: Truck, action: () => router.push('/dispatch') },
    { label: 'Run Warehouse Health Check', icon: Activity, action: () => { setCopilotOpen(true); sendCopilotQuery('Summarize today’s warehouse problems'); } },
  ];

  const filteredCommands = COMMANDS.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-24 z-50 p-4 select-none">
      <div className="bg-warehouse-900 border border-warehouse-700 rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden font-sans text-slate-100 animate-in fade-in zoom-in-95 duration-150">
        <div className="p-3.5 border-b border-warehouse-800 flex items-center justify-between">
          <div className="flex items-center space-x-3 flex-1">
            <Search className="w-5 h-5 text-brand-cyan" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a command or search orders, SKUs..."
              className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
            />
          </div>
          <button
            onClick={() => setCommandPaletteOpen(false)}
            className="p-1 rounded bg-warehouse-850 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-2 max-h-80 overflow-y-auto space-y-1">
          {filteredCommands.map((cmd, idx) => {
            const Icon = cmd.icon;
            return (
              <button
                key={idx}
                onClick={() => {
                  cmd.action();
                  setCommandPaletteOpen(false);
                }}
                className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-warehouse-850 text-left text-xs text-slate-200 transition-colors group"
              >
                <div className="flex items-center space-x-3">
                  <Icon className="w-4 h-4 text-slate-400 group-hover:text-brand-cyan transition-colors" />
                  <span className="font-semibold">{cmd.label}</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-brand-cyan transition-opacity" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
