import type { Product, ProductCatalogue } from './types';

export const products: Product[] = [
  { code: 'R01', name: 'Red Widget', price: 32.95 },
  { code: 'G01', name: 'Green Widget', price: 24.95 },
  { code: 'B01', name: 'Blue Widget', price: 7.95 },
];

export const catalogue: ProductCatalogue = products.reduce((acc, product) => {
  acc[product.code] = product;
  return acc;
}, {} as ProductCatalogue);
