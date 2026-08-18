import { describe, it, expect } from 'vitest';
import { calculateOrderPriority } from '@/lib/engines/priorityEngine';

describe('Priority Engine', () => {
  it('should calculate critical priority score (>85) for urgent VIP order nearing SLA deadline', () => {
    const result = calculateOrderPriority({
      orderId: 'ord-1042',
      orderNumber: 'ORD-1042',
      customerTier: 'VIP',
      minutesToSla: 24,
      inventoryAvailable: true,
      pickingDistanceMeters: 90,
      zoneCongested: false,
      dockAvailable: true,
      totalQuantity: 8,
    });

    expect(result.score).toBeGreaterThanOrEqual(85);
    expect(result.recommendation).toContain('IMMEDIATE PRIORITY PICK');
    expect(result.factors.some((f) => f.name === 'Dispatch Deadline Risk')).toBe(true);
  });

  it('should deduct points when stock is unavailable or pick zone is congested', () => {
    const result = calculateOrderPriority({
      orderId: 'ord-1001',
      orderNumber: 'ORD-1001',
      customerTier: 'STANDARD',
      minutesToSla: 180,
      inventoryAvailable: false,
      pickingDistanceMeters: 300,
      zoneCongested: true,
      dockAvailable: false,
      totalQuantity: 10,
    });

    expect(result.score).toBeLessThan(60);
    expect(result.factors.some((f) => f.name === 'Stock Shortage Delay')).toBe(true);
    expect(result.factors.some((f) => f.name === 'Zone Congestion Alert')).toBe(true);
  });
});
