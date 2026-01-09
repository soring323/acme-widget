import type { DeliveryRule } from './types';

export const deliveryRules: DeliveryRule[] = [
  { threshold: 90, cost: 0 },
  { threshold: 50, cost: 2.95 },
  { threshold: 0, cost: 4.95 },
];

export function calculateDeliveryCost(subtotal: number, rules: DeliveryRule[]): number {
  const sortedRules = [...rules].sort((a, b) => b.threshold - a.threshold);
  
  for (const rule of sortedRules) {
    if (subtotal >= rule.threshold) {
      return rule.cost;
    }
  }
  
  return sortedRules[sortedRules.length - 1]?.cost ?? 0;
}
