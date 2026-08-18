import { PriorityResult, PriorityFactor } from '@/types';

export interface PriorityInput {
  orderId: string;
  orderNumber: string;
  customerTier: 'VIP' | 'EXPRESS' | 'STANDARD';
  minutesToSla: number; // e.g. 24 minutes left
  inventoryAvailable: boolean;
  pickingDistanceMeters: number; // e.g. 150m
  zoneCongested: boolean;
  dockAvailable: boolean;
  totalQuantity: number;
}

export function calculateOrderPriority(input: PriorityInput): PriorityResult {
  const factors: PriorityFactor[] = [];
  let score = 50; // base score

  // 1. SLA Deadline Urgency (Up to +35 pts)
  if (input.minutesToSla <= 30) {
    factors.push({
      name: 'Dispatch Deadline Risk',
      points: 35,
      description: `Critical SLA breach risk: Only ${input.minutesToSla}m remaining until dispatch cutoff.`
    });
    score += 35;
  } else if (input.minutesToSla <= 60) {
    factors.push({
      name: 'Approaching SLA Cutoff',
      points: 20,
      description: `Elevated deadline urgency: ${input.minutesToSla}m remaining.`
    });
    score += 20;
  } else if (input.minutesToSla <= 120) {
    factors.push({
      name: 'Standard SLA Window',
      points: 10,
      description: `${Math.round(input.minutesToSla / 60)}h remaining in SLA window.`
    });
    score += 10;
  }

  // 2. Customer Tier (Up to +20 pts)
  if (input.customerTier === 'VIP') {
    factors.push({
      name: 'High Customer Priority',
      points: 20,
      description: 'Tier 1 Enterprise VIP customer order.'
    });
    score += 20;
  } else if (input.customerTier === 'EXPRESS') {
    factors.push({
      name: 'Express Shipping Customer',
      points: 12,
      description: 'Express shipping SLA tier requested.'
    });
    score += 12;
  }

  // 3. Stock Availability (Up to +15 pts or -20 pts)
  if (input.inventoryAvailable) {
    factors.push({
      name: 'Inventory Available',
      points: 15,
      description: 'All SKUs present and 100% allocated in primary bins.'
    });
    score += 15;
  } else {
    factors.push({
      name: 'Stock Shortage Delay',
      points: -20,
      description: 'Insufficient stock in primary bin; reallocation required.'
    });
    score -= 20;
  }

  // 4. Picking Route Efficiency (Up to +12 pts)
  if (input.pickingDistanceMeters <= 100) {
    factors.push({
      name: 'Short Picking Route',
      points: 12,
      description: `Optimal picking distance (${input.pickingDistanceMeters}m).`
    });
    score += 12;
  } else if (input.pickingDistanceMeters <= 250) {
    factors.push({
      name: 'Medium Picking Route',
      points: 6,
      description: `Standard picking distance (${input.pickingDistanceMeters}m).`
    });
    score += 6;
  }

  // 5. Zone Congestion Impact (-10 pts or +5 pts)
  if (input.zoneCongested) {
    factors.push({
      name: 'Zone Congestion Alert',
      points: -10,
      description: 'Pick bins located in high-density congested aisle.'
    });
    score -= 10;
  } else {
    factors.push({
      name: 'Clear Zone Traffic',
      points: 5,
      description: 'Pick zone is clear of traffic bottlenecks.'
    });
    score += 5;
  }

  // 6. Dock Availability (+10 pts)
  if (input.dockAvailable) {
    factors.push({
      name: 'Dispatch Dock Available',
      points: 10,
      description: 'Assigned loading dock (DOCK-04) is clear for immediate staging.'
    });
    score += 10;
  }

  // Clamp score between 0 and 100
  const finalScore = Math.max(0, Math.min(100, score));

  let recommendation = 'Standard Priority Queue';
  if (finalScore >= 85) {
    recommendation = 'IMMEDIATE PRIORITY PICK REQUIRED';
  } else if (finalScore >= 70) {
    recommendation = 'Elevate to Top Tier Picking Stream';
  } else if (finalScore < 40) {
    recommendation = 'Hold in Staging Queue';
  }

  return {
    orderId: input.orderId,
    orderNumber: input.orderNumber,
    score: finalScore,
    recommendation,
    factors,
  };
}
