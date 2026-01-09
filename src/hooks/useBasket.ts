import { useState, useCallback, useMemo } from 'react';
import { Basket, catalogue, deliveryRules, defaultOffers } from '../lib';
import type { ProductCatalogue, DeliveryRule, Offer } from '../lib';

interface BasketState {
  items: string[];
  subtotal: number;
  discount: number;
  deliveryCost: number;
  total: number;
}

export function useBasket(
  productCatalogue: ProductCatalogue = catalogue,
  rules: DeliveryRule[] = deliveryRules,
  offers: Offer[] = defaultOffers
) {
  const [basket] = useState(() => new Basket(productCatalogue, rules, offers));
  const [state, setState] = useState<BasketState>(() => ({
    items: [],
    subtotal: 0,
    discount: 0,
    deliveryCost: 0,
    total: 0,
  }));

  const updateState = useCallback(() => {
    setState({
      items: basket.getItems(),
      subtotal: basket.getSubtotal(),
      discount: basket.getDiscount(),
      deliveryCost: basket.getDeliveryCost(),
      total: basket.total(),
    });
  }, [basket]);

  const addItem = useCallback((productCode: string) => {
    basket.add(productCode);
    updateState();
  }, [basket, updateState]);

  const removeItem = useCallback((productCode: string) => {
    basket.remove(productCode);
    updateState();
  }, [basket, updateState]);

  const clearBasket = useCallback(() => {
    basket.clear();
    updateState();
  }, [basket, updateState]);

  const itemCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    state.items.forEach(code => {
      counts[code] = (counts[code] || 0) + 1;
    });
    return counts;
  }, [state.items]);

  return {
    ...state,
    itemCounts,
    addItem,
    removeItem,
    clearBasket,
  };
}
