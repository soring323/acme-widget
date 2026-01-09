export interface Product {
  code: string;
  name: string;
  price: number;
}

export interface ProductCatalogue {
  [code: string]: Product;
}

export interface DeliveryRule {
  threshold: number;
  cost: number;
}

export interface Offer {
  type: string;
  productCode: string;
  apply: (items: string[], catalogue: ProductCatalogue) => number;
}
