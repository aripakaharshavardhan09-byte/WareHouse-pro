'use client';

import React from 'react';
import { FulfillmentStage } from '@/types';
import { CheckCircle2, Clock, AlertCircle } from 'lucide-react';

const STAGES: Array<{ key: FulfillmentStage; label: string }> = [
  { key: 'NEW', label: 'Created' },
  { key: 'PRIORITY_SET', label: 'Priority' },
  { key: 'INVENTORY_CHECKED', label: 'Inventory' },
  { key: 'ALLOCATED', label: 'Allocated' },
  { key: 'PICKING', label: 'Picking' },
  { key: 'PACKING', label: 'Packing' },
  { key: 'QC', label: 'Quality Check' },
  { key: 'DISPATCHED', label: 'Dispatch' },
];

interface TimelineProps {
  currentStage: FulfillmentStage;
  orderNumber: string;
}

export const OrderLifecycleTimeline: React.FC<TimelineProps> = ({ currentStage, orderNumber }) => {
  const getStageIndex = (stage: FulfillmentStage) => {
    return STAGES.findIndex((s) => s.key === stage);
  };

  const currentIndex = getStageIndex(currentStage);

  return (
    <div className="bg-warehouse-850 border border-warehouse-750 p-4 rounded-2xl space-y-3 font-sans select-none">
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center space-x-2">
          <span className="font-bold text-slate-100 text-sm">{orderNumber}</span>
          <span className="px-2 py-0.5 rounded-full bg-brand-500/20 text-brand-cyan font-mono font-bold text-[11px] border border-brand-500/30">
            CURRENT: {currentStage}
          </span>
        </div>
        <span className="text-[10px] text-slate-400 font-mono">LIFECYCLE PROGRESSION</span>
      </div>

      {/* Timeline Steps */}
      <div className="grid grid-cols-8 gap-1.5 relative">
        {STAGES.map((s, idx) => {
          const isCompleted = idx < currentIndex;
          const isCurrent = idx === currentIndex;

          return (
            <div key={s.key} className="flex flex-col items-center space-y-1.5 relative">
              {/* Node Indicator */}
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  isCompleted
                    ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                    : isCurrent
                    ? 'bg-brand-500 text-white ring-4 ring-brand-500/30 animate-pulse'
                    : 'bg-warehouse-800 text-slate-500 border border-warehouse-700'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : isCurrent ? (
                  <Clock className="w-4 h-4" />
                ) : (
                  <span>{idx + 1}</span>
                )}
              </div>

              {/* Label */}
              <span
                className={`text-[10px] font-semibold text-center truncate w-full ${
                  isCompleted || isCurrent ? 'text-slate-200' : 'text-slate-500'
                }`}
              >
                {s.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
