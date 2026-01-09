import type { Offer, ProductCatalogue } from './types';

export function createBuyOneGetSecondHalfPriceOffer(productCode: string): Offer {
  return {
    type: 'BUY_ONE_GET_SECOND_HALF_PRICE',
    productCode,
    apply: (items: string[], catalogue: ProductCatalogue): number => {
      const matchingItems = items.filter(code => code === productCode);
      const product = catalogue[productCode];
      
      if (!product || matchingItems.length < 2) {
        return 0;
      }
      
      const pairsCount = Math.floor(matchingItems.length / 2);
      const discount = pairsCount * (product.price / 2);
      
      return discount;
    },
  };
}

export const defaultOffers: Offer[] = [
  createBuyOneGetSecondHalfPriceOffer('R01'),
];
