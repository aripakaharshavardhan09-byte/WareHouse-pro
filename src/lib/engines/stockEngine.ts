export interface StockEvaluationInput {
  sku: string;
  productName: string;
  availableQty: number;
  reservedQty: number;
  damagedQty: number;
  dailyDemand: number;
  reorderLevel: number;
  locationBin: string;
}

export interface StockAlert {
  sku: string;
  productName: string;
  status: 'HEALTHY' | 'LOW_STOCK' | 'CRITICAL_STOCKOUT' | 'DAMAGED_EXCESS';
  daysRemaining: number;
  estimatedDepletionHours: number;
  recommendedReplenishmentQty: number;
  alertMessage: string;
  locationBin: string;
}

export function evaluateStockHealth(input: StockEvaluationInput): StockAlert {
  const netAvailable = Math.max(0, input.availableQty - input.reservedQty);
  const daysRemaining = input.dailyDemand > 0 ? parseFloat((netAvailable / input.dailyDemand).toFixed(1)) : 99;
  const estimatedDepletionHours = Math.round(daysRemaining * 24);

  let status: 'HEALTHY' | 'LOW_STOCK' | 'CRITICAL_STOCKOUT' | 'DAMAGED_EXCESS' = 'HEALTHY';
  let recommendedReplenishmentQty = 0;
  let alertMessage = `Stock status healthy: ${input.availableQty} units available.`;

  if (input.availableQty <= 0) {
    status = 'CRITICAL_STOCKOUT';
    recommendedReplenishmentQty = Math.max(250, input.reorderLevel * 2);
    alertMessage = `🚨 STOCKOUT EMERGENCY: SKU ${input.sku} is out of stock! Immediate replenishment of ${recommendedReplenishmentQty} units required.`;
  } else if (input.availableQty <= input.reorderLevel || daysRemaining <= 3) {
    status = 'LOW_STOCK';
    recommendedReplenishmentQty = Math.max(200, Math.round(input.reorderLevel * 1.5));
    alertMessage = `🚨 LOW STOCK ALERT: SKU ${input.sku} has ${input.availableQty} units (${daysRemaining} days remaining). Recommended replenishment: ${recommendedReplenishmentQty} units.`;
  } else if (input.damagedQty > 5) {
    status = 'DAMAGED_EXCESS';
    alertMessage = `⚠️ DAMAGE EXCEPTION: ${input.damagedQty} damaged units detected at Bin ${input.locationBin}. Quarantine inspection required.`;
  }

  return {
    sku: input.sku,
    productName: input.productName,
    status,
    daysRemaining,
    estimatedDepletionHours,
    recommendedReplenishmentQty,
    alertMessage,
    locationBin: input.locationBin,
  };
}
