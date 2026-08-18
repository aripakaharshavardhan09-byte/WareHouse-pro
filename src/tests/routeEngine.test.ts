import { describe, it, expect } from 'vitest';
import { calculateOptimizedPickingRoute } from '@/lib/engines/routeEngine';

describe('Picking Route Engine', () => {
  it('should calculate waypoints, total distance in meters, and estimated picking duration', () => {
    const route = calculateOptimizedPickingRoute({
      orderId: 'ord-1042',
      orderNumber: 'ORD-1042',
      itemCount: 8,
      pickBins: [
        { code: 'A01-01-02', x: -16, y: 0.5, z: -12 },
        { code: 'B01-01-02', x: 4, y: 0.5, z: -12 },
      ],
    });

    expect(route.stopsCount).toBe(2);
    expect(route.distanceMeters).toBeGreaterThan(0);
    expect(route.waypoints.length).toBeGreaterThanOrEqual(4);
    expect(route.optimizationPct).toBeGreaterThan(0);
  });
});
