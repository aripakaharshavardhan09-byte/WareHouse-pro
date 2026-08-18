import { describe, it, expect } from 'vitest';
import { evaluateStockHealth } from '@/lib/engines/stockEngine';

describe('Stock Engine', () => {
  it('should flag CRITICAL_STOCKOUT when stock is zero', () => {
    const alert = evaluateStockHealth({
      sku: 'WH-4012',
      productName: 'Automated Guided Vehicle Optical Lens',
      availableQty: 0,
      reservedQty: 0,
      damagedQty: 0,
      dailyDemand: 50,
      reorderLevel: 150,
      locationBin: 'B03-02-01',
    });

    expect(alert.status).toBe('CRITICAL_STOCKOUT');
    expect(alert.recommendedReplenishmentQty).toBeGreaterThan(0);
  });

  it('should flag LOW_STOCK when available stock is at or below reorder level', () => {
    const alert = evaluateStockHealth({
      sku: 'WH-1024',
      productName: 'Precision CNC Micro-Stepper Motor',
      availableQty: 12,
      reservedQty: 5,
      damagedQty: 0,
      dailyDemand: 45,
      reorderLevel: 100,
      locationBin: 'A02-04-01',
    });

    expect(alert.status).toBe('LOW_STOCK');
    expect(alert.alertMessage).toContain('LOW STOCK ALERT');
  });
});
