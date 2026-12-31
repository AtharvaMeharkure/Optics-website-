import type { FrameMeasurements } from '../types/product';

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getDiscountPercent(priceInr: number, originalPriceInr?: number): number | null {
  if (!originalPriceInr || originalPriceInr <= priceInr) return null;
  return Math.round(((originalPriceInr - priceInr) / originalPriceInr) * 100);
}

export function formatMeasurements(m: FrameMeasurements): string {
  return `${m.lensWidthMm} □ ${m.bridgeWidthMm} — ${m.templeLengthMm} mm`;
}
