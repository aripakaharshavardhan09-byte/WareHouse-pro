'use client';

import React from 'react';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';
import { Bot, Sparkles, Send, ArrowRight } from 'lucide-react';

export default function CopilotPage() {
  const { copilotMessages, sendCopilotQuery } = useWarehouseStore();
  const [input, setInput] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendCopilotQuery(input.trim());
    setInput('');
  };

  return (
    <div className="p-6 space-y-6 select-none font-sans text-slate-100 max-w-4xl mx-auto h-[calc(100vh-5rem)] flex flex-col">
      <div>
        <h1 className="font-extrabold text-2xl tracking-tight text-white flex items-center space-x-3">
          <Bot className="w-7 h-7 text-brand-cyan" />
          <span>AI Warehouse Copilot Command Interface</span>
        </h1>
        <p className="text-xs text-slate-400 font-mono mt-1">
          Context-Aware Natural Language Decision Engine
        </p>
      </div>

      <div className="flex-1 bg-warehouse-900 border border-warehouse-800 rounded-2xl p-4 overflow-y-auto space-y-4 shadow-xl">
        {copilotMessages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.sender === 'USER' ? 'items-end' : 'items-start'}`}>
            <div className={`p-4 rounded-2xl max-w-[85%] text-xs ${
              msg.sender === 'USER' ? 'bg-brand-600 text-white' : 'bg-warehouse-850 border border-warehouse-750 text-slate-200'
            }`}>
              <p className="font-semibold">{msg.text}</p>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex space-x-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask AI Copilot why ORD-1042 is delayed, locate SKUs, analyze risks..."
          className="flex-1 bg-warehouse-900 border border-warehouse-750 focus:border-brand-cyan rounded-xl px-4 py-3 text-xs text-slate-100 focus:outline-none"
        />
        <button
          type="submit"
          className="px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-extrabold text-xs flex items-center space-x-2 shadow-md"
        >
          <span>SEND QUERY</span>
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
