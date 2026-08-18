import { AllocationProposal } from '@/types';

export interface AllocationInput {
  sku: string;
  productName: string;
  urgentOrderNumber: string;
  urgentOrderRequested: number;
  availableStock: number;
  competingOrderNumber: string;
  competingOrderReserved: number;
  urgentSlaMinutes: number;
  competingSlaMinutes: number;
}

export function evaluateSmartAllocation(input: AllocationInput): AllocationProposal {
  const shortage = input.urgentOrderRequested - input.availableStock;

  // Decision logic:
  // Urgent order has higher SLA risk (e.g. 24m vs 240m)
  let allocateUrgentQty = input.availableStock;
  let holdCompetingQty = 0;
  let replenishTriggerQty = 0;

  if (shortage > 0 && input.competingOrderReserved > 0) {
    // We can pull stock from the lower-priority competing order
    const qtyFromCompeting = Math.min(shortage, input.competingOrderReserved);
    allocateUrgentQty += qtyFromCompeting;
    holdCompetingQty = qtyFromCompeting;
    replenishTriggerQty = shortage;
  } else {
    replenishTriggerQty = shortage;
  }

  const recommendedAction = `Allocate ${allocateUrgentQty} units to urgent ${input.urgentOrderNumber}. Place ${input.competingOrderNumber} on exception hold for ${holdCompetingQty} units. Trigger replenishment for ${replenishTriggerQty} units.`;

  const reason = `${input.urgentOrderNumber} has higher SLA risk (${input.urgentSlaMinutes}m remaining vs ${input.competingSlaMinutes}m for ${input.competingOrderNumber}). Stock reallocation prevents high-cost SLA breach while initiating automated replenishment from Reserve Zone D.`;

  return {
    urgentOrderNumber: input.urgentOrderNumber,
    urgentRequested: input.urgentOrderRequested,
    urgentAvailable: input.availableStock,
    competingOrderNumber: input.competingOrderNumber,
    competingReserved: input.competingOrderReserved,
    recommendedAction,
    reason,
    holdCompetingQty,
    allocateUrgentQty,
    replenishTriggerQty,
  };
}
