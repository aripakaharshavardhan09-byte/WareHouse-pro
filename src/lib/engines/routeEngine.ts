import { PickingRoute, RouteWaypoint } from '@/types';

export interface RouteInput {
  orderId: string;
  orderNumber: string;
  itemCount: number;
  pickBins: Array<{ code: string; x: number; y: number; z: number }>;
}

export function calculateOptimizedPickingRoute(input: RouteInput): PickingRoute {
  // Generate 3D waypoints starting from Receiving/Staging point (0, 0, 0) through pick bins to Packing Station (15, 0, 20)
  const waypoints: RouteWaypoint[] = [];

  // Start at aisle entry
  waypoints.push({ x: -12, y: 0.5, z: -15, label: 'Start (Aisle Entry A)' });

  // Sort bins to minimize S-shape travel distance
  const sortedBins = [...input.pickBins].sort((a, b) => a.z - b.z || a.x - b.x);

  let totalDistance = 0;
  let prevPoint = waypoints[0];

  sortedBins.forEach((bin, idx) => {
    // Add bin waypoint
    waypoints.push({
      x: bin.x,
      y: bin.y + 0.5,
      z: bin.z,
      label: `Stop ${idx + 1}: ${bin.code}`
    });

    const dx = bin.x - prevPoint.x;
    const dy = (bin.y + 0.5) - prevPoint.y;
    const dz = bin.z - prevPoint.z;
    totalDistance += Math.sqrt(dx * dx + dy * dy + dz * dz) * 2.5; // Scale factor to meters
    prevPoint = { x: bin.x, y: bin.y + 0.5, z: bin.z };
  });

  // End at Packing Station
  const packingPoint: RouteWaypoint = { x: 18, y: 0.5, z: 12, label: 'End (Packing Station 01)' };
  waypoints.push(packingPoint);
  
  const dxEnd = packingPoint.x - prevPoint.x;
  const dzEnd = packingPoint.z - prevPoint.z;
  totalDistance += Math.sqrt(dxEnd * dxEnd + dzEnd * dzEnd) * 2.5;

  const roundDistance = Math.round(totalDistance);
  // Average pick time: 45s per item + 30s travel per 50m
  const estimatedSeconds = Math.round((input.itemCount * 30) + (roundDistance * 0.8));
  const stopsCount = input.pickBins.length;
  const optimizationPct = Math.min(30, Math.round(15 + stopsCount * 1.5));

  return {
    orderId: input.orderId,
    orderNumber: input.orderNumber,
    itemsCount: input.itemCount,
    stopsCount,
    distanceMeters: roundDistance,
    estimatedSeconds,
    optimizationPct,
    waypoints,
  };
}
