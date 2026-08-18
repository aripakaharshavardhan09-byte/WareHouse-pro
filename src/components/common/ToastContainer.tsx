'use client';

import React from 'react';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';
import { CheckCircle2, AlertTriangle, Info, AlertOctagon, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useWarehouseStore();

  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col space-y-2 max-w-sm pointer-events-none select-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto flex items-center justify-between p-3 rounded-2xl border backdrop-blur-md shadow-2xl text-xs font-sans text-slate-100 animate-in fade-in slide-in-from-left-4 duration-200 ${
            toast.type === 'SUCCESS'
              ? 'bg-emerald-950/90 border-emerald-500/40 text-emerald-200'
              : toast.type === 'WARNING'
              ? 'bg-amber-950/90 border-amber-500/40 text-amber-200'
              : toast.type === 'ERROR'
              ? 'bg-rose-950/90 border-rose-500/40 text-rose-200'
              : 'bg-warehouse-900/90 border-brand-500/40 text-brand-cyan'
          }`}
        >
          <div className="flex items-center space-x-2.5">
            {toast.type === 'SUCCESS' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
            {toast.type === 'WARNING' && <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />}
            {toast.type === 'ERROR' && <AlertOctagon className="w-4 h-4 text-rose-400 shrink-0" />}
            {toast.type === 'INFO' && <Info className="w-4 h-4 text-brand-cyan shrink-0" />}
            <span className="font-semibold text-slate-100">{toast.message}</span>
          </div>

          <button
            onClick={() => removeToast(toast.id)}
            className="ml-3 p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
