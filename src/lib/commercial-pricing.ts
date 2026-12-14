export type ServicePricingMode = "store-purchase" | "service-only";

export interface LaborPriceResult {
  baseLabor: number;
  adjustmentRate: 0.25 | 0.5;
  adjustmentAmount: number;
  finalLabor: number;
}

/**
 * Commercial policy:
 * - Product purchased from D.PEDRO SOLUÇÕES + related service: 25% labor discount.
 * - Service only: 50% labor surcharge.
 * Product/material prices are never changed by this labor policy.
 */
export function calculateLaborPrice(
  baseLabor: number,
  mode: ServicePricingMode,
): LaborPriceResult {
  if (!Number.isFinite(baseLabor) || baseLabor < 0) {
    throw new Error("A mão de obra-base deve ser um valor válido e não negativo.");
  }

  const adjustmentRate = mode === "store-purchase" ? 0.25 : 0.5;
  const adjustmentAmount = baseLabor * adjustmentRate;
  const finalLabor =
    mode === "store-purchase"
      ? baseLabor - adjustmentAmount
      : baseLabor + adjustmentAmount;

  return {
    baseLabor,
    adjustmentRate,
    adjustmentAmount,
    finalLabor,
  };
}
