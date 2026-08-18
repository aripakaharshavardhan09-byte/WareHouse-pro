'use client';

import React from 'react';
import { PriorityResult } from '@/types';
import { Award, Zap, Check, ShieldAlert, ArrowRight } from 'lucide-react';

interface PriorityCardProps {
  priority: PriorityResult;
  onStartPick?: () => void;
}

export const PriorityCard: React.FC<PriorityCardProps> = ({ priority, onStartPick }) => {
  return (
    <div className="bg-warehouse-850 border border-warehouse-750 p-4 rounded-2xl space-y-3 font-sans">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Award className="w-5 h-5 text-amber-400" />
          <span className="font-bold text-sm text-slate-100">Explainable Priority Rationale</span>
        </div>
        <div className="flex items-center space-x-1.5 px-3 py-1 rounded-xl bg-gradient-to-r from-amber-500/20 to-brand-500/20 border border-amber-500/30">
          <span className="text-[10px] text-slate-400 font-mono">SCORE:</span>
          <span className="font-extrabold text-amber-400 text-sm font-mono">{priority.score}/100</span>
        </div>
      </div>

      <p className="text-xs font-semibold text-brand-cyan bg-brand-500/10 p-2 rounded-lg border border-brand-500/20">
        💡 Recommendation: {priority.recommendation}
      </p>

      {/* Rationale Breakdown Factors */}
      <div className="space-y-1.5 text-xs">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">
          SCORING FACTORS BREAKDOWN:
        </span>
        {priority.factors.map((f, idx) => (
          <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-warehouse-900 border border-warehouse-800">
            <div className="flex items-center space-x-2">
              <span className={`font-mono font-bold text-xs ${f.points > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {f.points > 0 ? `+${f.points}` : f.points}
              </span>
              <span className="font-medium text-slate-200">{f.name}</span>
            </div>
            <span className="text-[10px] text-slate-400 truncate max-w-[200px]">{f.description}</span>
          </div>
        ))}
      </div>

      {onStartPick && (
        <button
          onClick={onStartPick}
          className="w-full mt-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-brand-600 via-brand-500 to-emerald-600 hover:from-brand-500 hover:to-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-brand-500/20 flex items-center justify-center space-x-2 transition-all transform hover:scale-[1.02]"
        >
          <Zap className="w-4 h-4 fill-current" />
          <span>START PRIORITY PICK NOW</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
