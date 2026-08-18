'use client';

import React, { useState } from 'react';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  ArrowRight,
  MessageSquare,
  ChevronDown
} from 'lucide-react';

const QUICK_PROMPTS = [
  'Which orders are at risk?',
  'Where is SKU WH-2048?',
  'Which products are low in stock?',
  'Which zones are congested?',
  'Show damaged inventory',
  'Summarize today’s warehouse problems',
];

export const CopilotDrawer: React.FC = () => {
  const { 
    isCopilotOpen, 
    toggleCopilot, 
    copilotMessages, 
    sendCopilotQuery, 
    setViewMode, 
    setSelectedObject,
    addToast
  } = useWarehouseStore();

  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendCopilotQuery(input.trim());
    setInput('');
  };

  const handleQuickClick = (prompt: string) => {
    sendCopilotQuery(prompt);
  };

  const handleActionClick = (actionType: string, payload?: Record<string, any>) => {
    if (actionType === 'SHOW_3D') {
      setViewMode('3D');
      if (payload?.targetId) {
        setSelectedObject({
          type: 'ORDER',
          id: payload.targetId,
          title: `Selected ${payload.targetId}`,
          data: payload,
        });
      }
      addToast({ type: 'INFO', message: `3D View focused on target: ${payload?.targetId || 'Object'}` });
    } else if (actionType === 'SET_VIEW_MODE') {
      if (payload?.mode) {
        setViewMode(payload.mode);
        addToast({ type: 'INFO', message: `View mode switched to ${payload.mode}` });
      }
    } else if (actionType === 'QUERY') {
      if (payload?.query) sendCopilotQuery(payload.query);
    } else if (actionType === 'PRIORITY_PICK') {
      addToast({ type: 'SUCCESS', message: `Priority pick dispatched for Order ${payload?.orderId || 'ORD-1042'}` });
    } else if (actionType === 'REPLENISH') {
      addToast({ type: 'SUCCESS', message: `Replenishment order created for SKU ${payload?.sku || 'WH-2048'} (${payload?.qty || 250} units)` });
    } else if (actionType === 'APPLY_REROUTE') {
      addToast({ type: 'SUCCESS', message: `Picking traffic rerouted in ${payload?.zone || 'Zone B'}` });
    }
  };

  return (
    <>
      {/* Floating Right-Side AI Bubble Trigger Option */}
      {!isCopilotOpen && (
        <div className="fixed bottom-6 right-6 z-50 group">
          <button
            onClick={toggleCopilot}
            aria-label="Open AI Copilot"
            className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-brand-600 via-brand-500 to-brand-cyan text-white shadow-2xl shadow-brand-500/40 hover:scale-110 hover:shadow-brand-500/60 active:scale-95 transition-all duration-300 border-2 border-cyan-300/40"
          >
            <Bot className="w-7 h-7 text-white animate-bounce-subtle" />

            {/* Glowing Pulse Indicator */}
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-warehouse-950"></span>
            </span>

            {/* Tooltip Label on Hover */}
            <span className="absolute right-16 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-warehouse-900/95 border border-brand-500/40 text-slate-100 text-xs font-bold whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 backdrop-blur-md">
              ✨ AI Copilot Option (Gemini Engine)
            </span>
          </button>
        </div>
      )}

      {/* Floating AI Copilot Drawer Panel on Right Side */}
      {isCopilotOpen && (
        <aside className="fixed bottom-6 right-6 top-20 z-50 w-96 max-w-[calc(100vw-2rem)] bg-warehouse-900/95 border border-brand-500/50 backdrop-blur-xl rounded-2xl shadow-2xl flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-200 overflow-hidden font-sans text-slate-100">
          {/* Drawer Header */}
          <div className="p-3.5 border-b border-warehouse-800 flex items-center justify-between bg-warehouse-950/80 backdrop-blur-md">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-brand-500/20 border border-brand-500/40 flex items-center justify-center text-brand-cyan shadow-sm">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-sm text-slate-100">AI Warehouse Copilot</span>
                  <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    GEMINI ENGINE
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 font-mono">Context-Aware Operational Decision System</p>
              </div>
            </div>

            <button
              onClick={toggleCopilot}
              className="p-1.5 rounded-xl bg-warehouse-850 hover:bg-warehouse-800 text-slate-400 hover:text-slate-100 transition-colors"
              title="Close Copilot"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-4 text-xs font-sans">
            {copilotMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'USER' ? 'items-end' : 'items-start'}`}
              >
                {msg.sender === 'USER' ? (
                  <div className="bg-gradient-to-r from-brand-600 to-brand-500 text-white p-3 rounded-2xl rounded-tr-none max-w-[85%] shadow-md">
                    <p>{msg.text}</p>
                    <span className="text-[9px] opacity-70 mt-1 block text-right font-mono">{msg.timestamp}</span>
                  </div>
                ) : (
                  <div className="bg-warehouse-850/90 border border-warehouse-750 p-3 rounded-2xl rounded-tl-none max-w-full text-slate-200 shadow-md space-y-2.5">
                    {/* Answer Banner */}
                    <div className="flex items-start space-x-2">
                      <Sparkles className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                      <p className="font-semibold text-slate-100 leading-snug">{msg.text}</p>
                    </div>

                    {/* Structured Evidence Card */}
                    {msg.decisionResponse && (
                      <div className="space-y-2 border-t border-warehouse-750 pt-2 text-[11px]">
                        {/* EVIDENCE */}
                        {msg.decisionResponse.evidence && msg.decisionResponse.evidence.length > 0 && (
                          <div className="bg-warehouse-900/80 p-2 rounded-lg border border-warehouse-800">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 font-mono">
                              EVIDENCE DATA:
                            </span>
                            <ul className="space-y-1 text-slate-300">
                              {msg.decisionResponse.evidence.map((item, idx) => (
                                <li key={idx} className="flex items-center space-x-1.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* REASON */}
                        {msg.decisionResponse.reason && (
                          <div className="bg-warehouse-900/50 p-2 rounded-lg border border-warehouse-800">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 font-mono">
                              OPERATIONAL REASON:
                            </span>
                            <p className="text-slate-300 leading-relaxed">{msg.decisionResponse.reason}</p>
                          </div>
                        )}

                        {/* RECOMMENDATION */}
                        {msg.decisionResponse.recommendation && (
                          <div className="bg-brand-500/10 p-2 rounded-lg border border-brand-500/30">
                            <span className="text-[10px] font-bold text-brand-cyan uppercase tracking-wider block mb-1 font-mono">
                              AI RECOMMENDATION:
                            </span>
                            <p className="text-slate-200 font-medium">{msg.decisionResponse.recommendation}</p>
                          </div>
                        )}

                        {/* ACTION BUTTONS */}
                        {msg.decisionResponse.actions && msg.decisionResponse.actions.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {msg.decisionResponse.actions.map((act, idx) => (
                              <button
                                key={idx}
                                onClick={() => handleActionClick(act.actionType, act.payload)}
                                className="px-2.5 py-1 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-bold text-[10px] tracking-wider uppercase flex items-center space-x-1 shadow-sm transition-all transform hover:scale-105"
                              >
                                <span>[{act.label}]</span>
                                <ArrowRight className="w-3 h-3" />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    <span className="text-[9px] text-slate-400 block text-right font-mono pt-1">
                      {msg.timestamp}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick Suggestions Chips */}
          <div className="p-2.5 border-t border-warehouse-800 bg-warehouse-950/60">
            <p className="text-[10px] font-mono text-slate-400 mb-1.5 uppercase tracking-wider">Suggested Queries:</p>
            <div className="flex flex-wrap gap-1">
              {QUICK_PROMPTS.slice(0, 3).map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickClick(prompt)}
                  className="text-[10px] bg-warehouse-850 hover:bg-warehouse-800 border border-warehouse-750 text-slate-300 px-2 py-1 rounded-lg transition-colors text-left"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-warehouse-800 bg-warehouse-900">
            <div className="relative flex items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Gemini AI about orders, SKUs, SLAs..."
                className="w-full bg-warehouse-850 border border-warehouse-700 focus:border-brand-cyan rounded-xl pl-3 pr-10 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="absolute right-1.5 p-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </aside>
      )}
    </>
  );
};

