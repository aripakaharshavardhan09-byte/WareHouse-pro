import { describe, it, expect } from 'vitest';
import { evaluateSmartAllocation } from '@/lib/engines/allocationEngine';

describe('Smart Inventory Allocation Engine', () => {
  it('should formulate reallocation proposal when urgent order lacks stock and competing order holds reservation', () => {
    const proposal = evaluateSmartAllocation({
      sku: 'WH-2048',
      productName: 'Industrial IoT Telemetry Sensor Module',
      urgentOrderNumber: 'ORD-1001',
      urgentOrderRequested: 10,
      availableStock: 7,
      competingOrderNumber: 'ORD-1007',
      competingOrderReserved: 5,
      urgentSlaMinutes: 24,
      competingSlaMinutes: 240,
    });

    expect(proposal.allocateUrgentQty).toBe(10);
    expect(proposal.holdCompetingQty).toBe(3);
    expect(proposal.replenishTriggerQty).toBe(3);
    expect(proposal.recommendedAction).toContain('Allocate 10 units to urgent ORD-1001');
  });
});
