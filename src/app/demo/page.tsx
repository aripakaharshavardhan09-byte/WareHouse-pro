'use client';

import React, { useEffect } from 'react';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';
import { Play, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function DemoPage() {
  const { startDemo } = useWarehouseStore();

  useEffect(() => {
    startDemo();
  }, [startDemo]);

  return (
    <div className="p-6 space-y-6 select-none font-sans text-slate-100 max-w-4xl mx-auto text-center py-16">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-600 via-brand-500 to-purple-600 flex items-center justify-center text-white mx-auto shadow-2xl shadow-brand-500/30">
        <Sparkles className="w-8 h-8 fill-current" />
      </div>

      <div className="space-y-2">
        <h1 className="font-black text-3xl tracking-tight text-white">
          SmartFulfill X Hackathon Demo Mode
        </h1>
        <p className="text-sm text-slate-400 max-w-lg mx-auto font-mono">
          2-Minute Guided Story: Exception → Decision → Resolution
        </p>
      </div>

      <div className="pt-4 flex justify-center space-x-3">
        <Link
          href="/"
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-purple-600 text-white font-extrabold text-xs shadow-lg flex items-center space-x-2"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>RETURN TO COMMAND CENTER 3D</span>
        </Link>
      </div>
    </div>
  );
}
