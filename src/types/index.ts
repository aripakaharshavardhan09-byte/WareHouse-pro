export type UserRole = 'MANAGER' | 'SUPERVISOR' | 'PICKER' | 'WORKER';

export type FulfillmentStage = 
  | 'NEW' 
  | 'PRIORITY_SET' 
  | 'INVENTORY_CHECKED' 
  | 'ALLOCATED' 
  | 'PICKING' 
  | 'PACKING' 
  | 'QC' 
  | 'DISPATCHED' 
  | 'DELIVERED' 
  | 'CANCELLED' 
  | 'AT_RISK';

export type CustomerTier = 'VIP' | 'EXPRESS' | 'STANDARD';

export type RiskStatus = 'NORMAL' | 'WARNING' | 'CRITICAL';

export type ViewMode = '3D' | '2D' | 'HEATMAP' | 'ROUTES' | 'OCCUPANCY' | 'CONGESTION';

export type ExceptionType = 
  | 'DAMAGED_ITEM' 
  | 'MISSING_ITEM' 
  | 'QUANTITY_MISMATCH' 
  | 'LOCATION_MISMATCH' 
  | 'SLA_BREACH';

export interface PriorityFactor {
  name: string;
  points: number;
  description: string;
}

export interface PriorityResult {
  orderId: string;
  orderNumber: string;
  score: number; // 0-100
  recommendation: string;
  factors: PriorityFactor[];
}

export interface AllocationProposal {
  urgentOrderNumber: string;
  urgentRequested: number;
  urgentAvailable: number;
  competingOrderNumber: string;
  competingReserved: number;
  recommendedAction: string;
  reason: string;
  holdCompetingQty: number;
  allocateUrgentQty: number;
  replenishTriggerQty: number;
}

export interface RouteWaypoint {
  x: number;
  y: number;
  z: number;
  label?: string;
}

export interface PickingRoute {
  orderId: string;
  orderNumber: string;
  itemsCount: number;
  stopsCount: number;
  distanceMeters: number;
  estimatedSeconds: number;
  optimizationPct: number;
  waypoints: RouteWaypoint[];
}

export interface DecisionResponse {
  answer: string;
  evidence: string[];
  reason: string;
  recommendation: string;
  actions: Array<{
    label: string;
    actionType: string;
    payload?: Record<string, any>;
  }>;
}

export interface WarehouseHealthScore {
  totalScore: number;
  inventory: number;
  fulfillment: number;
  picking: number;
  packing: number;
  dispatch: number;
  exceptions: number;
  summary: string;
}

export interface LiveEvent {
  id: string;
  timestamp: string;
  message: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'CRITICAL';
  orderId?: string;
  sku?: string;
  zone?: string;
  action?: {
    label: string;
    type: 'VIEW' | 'SHOW_IN_3D' | 'RESOLVE' | 'ASK_AI';
    targetId?: string;
  };
}
