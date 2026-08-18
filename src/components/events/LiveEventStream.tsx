'use client';

import React from 'react';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';
import { Activity, Play, Pause, ExternalLink, Box, Bot, AlertOctagon } from 'lucide-react';

export const LiveEventStream: React.FC = () => {
  const { 
    liveEvents, 
    isSimulating, 
    toggleSimulation, 
    setSelectedObject, 
    setViewMode, 
    sendCopilotQuery,
    setCopilotOpen
  } = useWarehouseStore();

  const handleAction = (type: string, targetId?: string) => {
    if (type === 'SHOW_IN_3D' && targetId) {
      setViewMode('3D');
      setSelectedObject({
        type: 'ORDER',
        id: targetId,
        title: `Order ${targetId}`,
        data: { orderId: targetId }
      });
    } else if (type === 'ASK_AI' && targetId) {
      setCopilotOpen(true);
      sendCopilotQuery(`Explain ${targetId} and recommend resolution.`);
    } else if (type === 'RESOLVE' && targetId) {
      setCopilotOpen(true);
      sendCopilotQuery(`How do I resolve issue with ${targetId}?`);
    }
  };

  return (
    <div className="bg-warehouse-900 border-t border-warehouse-800 p-2.5 flex items-center justify-between text-xs">
      {/* Left: Stream Title & Sim Toggle */}
      <div className="flex items-center space-x-3 shrink-0 mr-4">
        <div className="flex items-center space-x-2 text-brand-cyan font-bold font-mono">
          <Activity className="w-4 h-4 animate-pulse" />
          <span>LIVE EVENTS</span>
        </div>

        <button
          onClick={toggleSimulation}
          className="flex items-center space-x-1.5 px-2 py-0.5 rounded bg-warehouse-850 hover:bg-warehouse-800 border border-warehouse-700 text-[10px] text-slate-300 font-mono"
        >
          {isSimulating ? <Pause className="w-3 h-3 text-emerald-400" /> : <Play className="w-3 h-3 text-amber-400" />}
          <span>{isSimulating ? 'PAUSE STREAM' : 'RESUME STREAM'}</span>
        </button>
      </div>

      {/* Center: Latest Event Ticker */}
      <div className="flex-1 overflow-x-auto flex items-center space-x-3 no-scrollbar py-0.5">
        {liveEvents.slice(0, 4).map((evt) => (
          <div
            key={evt.id}
            className={`flex items-center space-x-2 px-2.5 py-1 rounded-lg border text-xs whitespace-nowrap transition-all ${
              evt.type === 'CRITICAL'
                ? 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                : evt.type === 'WARNING'
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                : 'bg-warehouse-850 border-warehouse-700 text-slate-300'
            }`}
          >
            <span className="font-mono text-[10px] opacity-70">{evt.timestamp}</span>
            <span className="font-medium">{evt.message}</span>

            {evt.action && (
              <button
                onClick={() => handleAction(evt.action!.type, evt.action!.targetId)}
                className="ml-1 px-1.5 py-0.5 rounded bg-warehouse-800 hover:bg-brand-500 hover:text-white border border-warehouse-700 text-[10px] font-bold tracking-wider uppercase transition-colors"
              >
                [{evt.action.label}]
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
