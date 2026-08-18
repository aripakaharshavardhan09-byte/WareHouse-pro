'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Box, 
  Search, 
  Command, 
  Bell, 
  Bot, 
  User, 
  Sun, 
  Moon, 
  Play, 
  Eye, 
  Sparkles,
  ChevronDown,
  CheckCircle2,
  AlertTriangle,
  Users
} from 'lucide-react';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';
import { UserRole } from '@/types';

export const Header: React.FC = () => {
  const { 
    isCopilotOpen, 
    toggleCopilot, 
    setCommandPaletteOpen, 
    startDemo,
    liveEvents,
    userRole,
    setUserRole
  } = useWarehouseStore();

  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  React.useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.header-dropdown-container')) {
        setShowNotifications(false);
        setShowRoleMenu(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowNotifications(false);
        setShowRoleMenu(false);
      }
    };
    window.addEventListener('click', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('click', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };


  const criticalAlerts = liveEvents.filter(e => e.type === 'CRITICAL' || e.type === 'WARNING');

  const ROLE_OPTIONS: Array<{ key: UserRole; title: string; label: string; icon: string }> = [
    { key: 'MANAGER', title: 'Operations Manager', label: 'Full Oversight & Smart Allocation', icon: '🛡️' },
    { key: 'SUPERVISOR', title: 'Shift Supervisor', label: 'Zone Congestion & Picker Queue', icon: '👷' },
    { key: 'PICKER', title: 'Order Picker', label: 'Step-by-Step Bin Pick Checklist', icon: '📦' },
    { key: 'WORKER', title: 'QC & Pack Specialist', label: 'Barcode Scanner & Quality Inspection', icon: '🏭' },
  ];

  const currentRole = ROLE_OPTIONS.find(r => r.key === userRole) || ROLE_OPTIONS[0];

  return (
    <header className="h-16 bg-warehouse-900 border-b border-warehouse-800 px-4 flex items-center justify-between sticky top-0 z-40 text-slate-100 shadow-md">
      {/* Left: Brand Logo & Status */}
      <div className="flex items-center space-x-4">
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-brand-500 to-brand-cyan flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:scale-105 transition-transform">
            <Box className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-brand-cyan">
                SMARTFULFILL <span className="text-brand-cyan font-black">X</span>
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider rounded bg-brand-500/20 text-brand-cyan border border-brand-500/30">
                PRO
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-mono tracking-wider">COMMAND CENTER</p>
          </div>
        </Link>

        {/* Live Status Indicator */}
        <div className="hidden lg:flex items-center space-x-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>LIVE ●</span>
        </div>
      </div>

      {/* Center: Global Search & Command Palette Trigger */}
      <div className="flex-1 max-w-md mx-6 hidden sm:block">
        <button
          onClick={() => setCommandPaletteOpen(true)}
          className="w-full bg-warehouse-850 hover:bg-warehouse-800 border border-warehouse-700 hover:border-brand-500/50 rounded-xl px-3.5 py-1.5 flex items-center justify-between text-xs text-slate-400 transition-all group"
        >
          <div className="flex items-center space-x-2.5">
            <Search className="w-4 h-4 text-slate-400 group-hover:text-brand-cyan transition-colors" />
            <span>Search orders, SKUs, racks, bins, alerts...</span>
          </div>
          <kbd className="hidden md:inline-flex items-center space-x-1 font-mono text-[10px] bg-warehouse-800 border border-warehouse-700 px-1.5 py-0.5 rounded text-slate-400">
            <Command className="w-3 h-3" />
            <span>K</span>
          </kbd>
        </button>
      </div>

      {/* Right Action Bar */}
      <div className="flex items-center space-x-2.5">
        {/* Hackathon Demo Launcher */}
        <button
          onClick={startDemo}
          className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white font-semibold text-xs shadow-md shadow-brand-500/20 transition-all transform hover:scale-105"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span className="hidden sm:inline">2-MIN DEMO</span>
        </button>

        {/* Dedicated 3D Digital Twin Navigation Button */}
        <Link
          href="/3d-warehouse"
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-warehouse-850 hover:bg-warehouse-800 border border-warehouse-700 text-brand-cyan font-bold text-xs transition-colors"
          title="3D Warehouse Digital Twin Space"
        >
          <Box className="w-4 h-4" />
          <span className="hidden md:inline">3D WAREHOUSE</span>
        </Link>

        {/* Theme Switcher */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-warehouse-850 hover:bg-warehouse-800 border border-warehouse-700 text-slate-300 hover:text-amber-400 transition-colors"
          title="Toggle Theme"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notifications Bell */}
        <div className="relative header-dropdown-container">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-lg bg-warehouse-850 hover:bg-warehouse-800 border border-warehouse-700 text-slate-300 relative transition-colors"
          >
            <Bell className="w-4 h-4" />
            {criticalAlerts.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center animate-pulse">
                {criticalAlerts.length}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-warehouse-900 border border-warehouse-700 rounded-xl shadow-2xl z-50 p-3">
              <div className="flex items-center justify-between border-b border-warehouse-800 pb-2 mb-2">
                <span className="font-bold text-xs text-slate-200">System Notifications</span>
                <span className="text-[10px] text-brand-cyan">{criticalAlerts.length} Active Alerts</span>
              </div>
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {criticalAlerts.map((evt) => (
                  <div key={evt.id} className="p-2 rounded-lg bg-warehouse-850 border border-warehouse-800 text-xs">
                    <div className="flex items-center space-x-1.5 text-rose-400 font-semibold mb-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>{evt.type}</span>
                      <span className="text-[10px] text-slate-400 ml-auto">{evt.timestamp}</span>
                    </div>
                    <p className="text-slate-300">{evt.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* AI Copilot Drawer Toggle */}
        <button
          onClick={toggleCopilot}
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
            isCopilotOpen
              ? 'bg-brand-500/20 text-brand-cyan border-brand-500/50 shadow-md shadow-brand-500/10'
              : 'bg-warehouse-850 hover:bg-warehouse-800 text-slate-300 border-warehouse-700'
          }`}
        >
          <Bot className="w-4 h-4 text-brand-cyan" />
          <span className="hidden md:inline">AI COPILOT</span>
        </button>

        {/* Role Switcher Profile Dropdown */}
        <div className="relative header-dropdown-container">
          <button
            onClick={() => setShowRoleMenu(!showRoleMenu)}
            className="flex items-center space-x-2 pl-2 pr-3 py-1 rounded-lg bg-warehouse-850 hover:bg-warehouse-800 border border-brand-500/40 transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-white text-xs">
              {currentRole.icon}
            </div>
            <div className="hidden xl:block text-left">
              <p className="text-xs font-bold text-slate-200 leading-none flex items-center space-x-1">
                <span>{currentRole.title}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </p>
              <p className="text-[10px] text-brand-cyan leading-none mt-0.5 font-mono">Role Perspective</p>
            </div>
          </button>

          {/* Role Switcher Menu */}
          {showRoleMenu && (
            <div className="absolute right-0 mt-2 w-72 bg-warehouse-900 border border-warehouse-700 rounded-xl shadow-2xl z-50 p-2 space-y-1">
              <div className="px-2 py-1 border-b border-warehouse-800 mb-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase font-mono">Switch User Perspective:</span>
              </div>
              {ROLE_OPTIONS.map((r) => {
                const isActive = userRole === r.key;
                return (
                  <button
                    key={r.key}
                    onClick={() => {
                      setUserRole(r.key);
                      setShowRoleMenu(false);
                    }}
                    className={`w-full text-left p-2.5 rounded-lg text-xs flex items-center space-x-3 transition-all ${
                      isActive
                        ? 'bg-brand-500/20 text-brand-cyan border border-brand-500/40 font-bold'
                        : 'hover:bg-warehouse-850 text-slate-300'
                    }`}
                  >
                    <span className="text-lg">{r.icon}</span>
                    <div>
                      <p className="font-bold">{r.title}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{r.label}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
