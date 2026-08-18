import { create } from 'zustand';
import { ViewMode, PickingRoute, AllocationProposal, DecisionResponse, LiveEvent, UserRole } from '@/types';
import { queryWarehouseDecisionEngine } from '@/lib/engines/decisionEngine';

export interface Toast {
  id: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR';
  message: string;
}

export interface WarehouseStore {
  // Active User Role Interface
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;

  // Navigation & View State
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  
  // 3D Selection State
  selectedObject: {
    type: 'RACK' | 'BIN' | 'ORDER' | 'PRODUCT' | 'ZONE';
    id: string;
    title: string;
    data: any;
  } | null;
  setSelectedObject: (obj: WarehouseStore['selectedObject']) => void;
  clearSelection: () => void;

  // Active Picking Route in 3D
  activeRoute: PickingRoute | null;
  setActiveRoute: (route: PickingRoute | null) => void;

  // Smart Allocation Modal State
  allocationProposal: AllocationProposal | null;
  setAllocationProposal: (proposal: AllocationProposal | null) => void;

  // AI Copilot Drawer State
  isCopilotOpen: boolean;
  setCopilotOpen: (open: boolean) => void;
  toggleCopilot: () => void;
  copilotMessages: Array<{
    id: string;
    sender: 'USER' | 'AI';
    text: string;
    decisionResponse?: DecisionResponse;
    timestamp: string;
  }>;
  sendCopilotQuery: (query: string) => Promise<void>;

  // Live Simulation Stream
  liveEvents: LiveEvent[];
  addLiveEvent: (event: LiveEvent) => void;
  isSimulating: boolean;
  toggleSimulation: () => void;

  // Hackathon Demo Mode State
  isDemoActive: boolean;
  demoStep: number;
  setDemoStep: (step: number) => void;
  startDemo: () => void;
  nextDemoStep: () => void;
  prevDemoStep: () => void;
  exitDemo: () => void;

  // Global Search / Command Palette (Ctrl+K)
  isCommandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;

  // Auto-Dismissing Toast Notifications
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}

const INITIAL_EVENTS: LiveEvent[] = [
  {
    id: 'evt-1',
    timestamp: '17:14:02',
    message: 'Order ORD-1042 entered picking phase in Zone A.',
    type: 'INFO',
    orderId: 'ORD-1042',
    action: { label: 'SHOW IN 3D', type: 'SHOW_IN_3D', targetId: 'ORD-1042' },
  },
  {
    id: 'evt-2',
    timestamp: '17:14:18',
    message: 'SKU WH-1024 reached reorder threshold (12 units left).',
    type: 'WARNING',
    sku: 'WH-1024',
    action: { label: 'RESOLVE', type: 'RESOLVE', targetId: 'WH-1024' },
  },
  {
    id: 'evt-3',
    timestamp: '17:14:35',
    message: 'Zone B picking congestion detected (42% volume).',
    type: 'WARNING',
    zone: 'ZONE-B',
    action: { label: 'ASK AI', type: 'ASK_AI', targetId: 'Zone B congestion' },
  },
  {
    id: 'evt-4',
    timestamp: '17:14:50',
    message: 'Order ORD-1042 SLA cutoff in 24m — SLA Breach Risk!',
    type: 'CRITICAL',
    orderId: 'ORD-1042',
    action: { label: 'RESOLVE', type: 'RESOLVE', targetId: 'ORD-1042' },
  },
];

export const useWarehouseStore = create<WarehouseStore>((set, get) => ({
  userRole: 'MANAGER',
  setUserRole: (userRole) => set({ userRole }),

  viewMode: '3D',
  setViewMode: (viewMode) => set({ viewMode }),

  selectedObject: null,
  setSelectedObject: (selectedObject) => set({ selectedObject }),
  clearSelection: () => set({ selectedObject: null }),

  activeRoute: null,
  setActiveRoute: (activeRoute) => set({ activeRoute }),

  allocationProposal: null,
  setAllocationProposal: (allocationProposal) => set({ allocationProposal }),

  // AI Copilot is CLOSED BY DEFAULT as requested
  isCopilotOpen: false,
  setCopilotOpen: (isCopilotOpen) => set({ isCopilotOpen }),
  toggleCopilot: () => set((state) => ({ isCopilotOpen: !state.isCopilotOpen })),

  copilotMessages: [
    {
      id: 'welcome-msg',
      sender: 'AI',
      text: 'Hello Operations Manager. SmartFulfill X AI Copilot is online and monitoring Apex Command Center.',
      decisionResponse: {
        answer: 'SmartFulfill X Operational Engine reports overall warehouse status is STABLE (Health Score: 87/100).',
        evidence: [
          '248 Total Orders Today | 96.8% Fulfillment Rate',
          '7 Orders At Risk (Primary cause: Zone B congestion)',
          '4 SKUs Low Stock | 3 Exceptions Pending Resolution'
        ],
        reason: 'Zone B picking traffic is currently slowing order ORD-1042. Smart Allocation is recommended.',
        recommendation: 'Ask me any question or click the floating AI bubble to query real-time Gemini decision reasoning.',
        actions: [
          { label: 'WHICH ORDERS AT RISK?', actionType: 'QUERY', payload: { query: 'Which orders are at risk?' } },
          { label: 'RUN DEMO STORY', actionType: 'NAVIGATE', payload: { route: '/demo' } }
        ]
      },
      timestamp: '17:14:00',
    },
  ],

  sendCopilotQuery: async (query: string) => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const userMsg = {
      id: `usr-${Date.now()}`,
      sender: 'USER' as const,
      text: query,
      timestamp: timeStr,
    };

    set((state) => ({
      copilotMessages: [...state.copilotMessages, userMsg],
    }));

    let decisionResponse: DecisionResponse;
    try {
      const res = await fetch('/api/ai/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        decisionResponse = data.data;
      } else {
        decisionResponse = queryWarehouseDecisionEngine(query);
      }
    } catch {
      decisionResponse = queryWarehouseDecisionEngine(query);
    }

    const aiMsg = {
      id: `ai-${Date.now()}`,
      sender: 'AI' as const,
      text: decisionResponse.answer,
      decisionResponse,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    };

    set((state) => ({
      copilotMessages: [...state.copilotMessages, aiMsg],
    }));
  },

  liveEvents: INITIAL_EVENTS,
  addLiveEvent: (event) => set((state) => ({ liveEvents: [event, ...state.liveEvents.slice(0, 49)] })),

  isSimulating: true,
  toggleSimulation: () => set((state) => ({ isSimulating: !state.isSimulating })),

  isDemoActive: false,
  demoStep: 0,
  setDemoStep: (demoStep) => set({ demoStep }),
  startDemo: () => set({ isDemoActive: true, demoStep: 0 }),
  nextDemoStep: () => set((state) => ({ demoStep: Math.min(14, state.demoStep + 1) })),
  prevDemoStep: () => set((state) => ({ demoStep: Math.max(0, state.demoStep - 1) })),
  exitDemo: () => set({ isDemoActive: false, demoStep: 0 }),

  isCommandPaletteOpen: false,
  setCommandPaletteOpen: (isCommandPaletteOpen) => set({ isCommandPaletteOpen }),

  toasts: [],
  addToast: (toastData) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    const newToast: Toast = { id, ...toastData };
    set((state) => ({ toasts: [...state.toasts, newToast] }));

    // Auto-close after 3.5 seconds
    setTimeout(() => {
      get().removeToast(id);
    }, 3500);
  },
  removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));

