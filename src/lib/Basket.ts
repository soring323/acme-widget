import type { ProductCatalogue, DeliveryRule, Offer } from './types';
import { calculateDeliveryCost } from './deliveryRules';

export class Basket {
  private items: string[] = [];
  private catalogue: ProductCatalogue;
  private deliveryRules: DeliveryRule[];
  private offers: Offer[];

  constructor(
    catalogue: ProductCatalogue,
    deliveryRules: DeliveryRule[],
    offers: Offer[]
  ) {
    this.catalogue = catalogue;
    this.deliveryRules = deliveryRules;
    this.offers = offers;
  }

  add(productCode: string): void {
    if (!this.catalogue[productCode]) {
      throw new Error(`Product with code "${productCode}" not found in catalogue`);
    }
    this.items.push(productCode);
  }

  remove(productCode: string): boolean {
    const index = this.items.indexOf(productCode);
    if (index > -1) {
      this.items.splice(index, 1);
      return true;
    }
    return false;
  }

  clear(): void {
    this.items = [];
  }

  getItems(): string[] {
    return [...this.items];
  }

  getSubtotal(): number {
    return this.items.reduce((sum, code) => {
      const product = this.catalogue[code];
      return sum + (product?.price ?? 0);
    }, 0);
  }

  getDiscount(): number {
    return this.offers.reduce((totalDiscount, offer) => {
      return totalDiscount + offer.apply(this.items, this.catalogue);
    }, 0);
  }

  getDeliveryCost(): number {
    const subtotalAfterDiscount = this.getSubtotal() - this.getDiscount();
    return calculateDeliveryCost(subtotalAfterDiscount, this.deliveryRules);
  }

  total(): number {
    const subtotal = this.getSubtotal();
    const discount = this.getDiscount();
    const delivery = calculateDeliveryCost(subtotal - discount, this.deliveryRules);
    
    const total = subtotal - discount + delivery;
    
    return Math.round(total * 100) / 100;
  }
}
