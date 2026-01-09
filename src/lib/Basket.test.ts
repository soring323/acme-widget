import { describe, it, expect, beforeEach } from 'vitest';
import { Basket } from './Basket';
import { catalogue } from './catalogue';
import { deliveryRules } from './deliveryRules';
import { defaultOffers } from './offers';

describe('Basket', () => {
  let basket: Basket;

  beforeEach(() => {
    basket = new Basket(catalogue, deliveryRules, defaultOffers);
  });

  describe('add', () => {
    it('should add a product to the basket', () => {
      basket.add('R01');
      expect(basket.getItems()).toEqual(['R01']);
    });

    it('should add multiple products to the basket', () => {
      basket.add('R01');
      basket.add('G01');
      basket.add('B01');
      expect(basket.getItems()).toEqual(['R01', 'G01', 'B01']);
    });

    it('should throw an error for invalid product code', () => {
      expect(() => basket.add('INVALID')).toThrow('Product with code "INVALID" not found in catalogue');
    });
  });

  describe('remove', () => {
    it('should remove a product from the basket', () => {
      basket.add('R01');
      basket.add('G01');
      basket.remove('R01');
      expect(basket.getItems()).toEqual(['G01']);
    });

    it('should return false when removing non-existent product', () => {
      expect(basket.remove('R01')).toBe(false);
    });
  });

  describe('clear', () => {
    it('should clear all items from the basket', () => {
      basket.add('R01');
      basket.add('G01');
      basket.clear();
      expect(basket.getItems()).toEqual([]);
    });
  });

  describe('total - example test cases', () => {
    it('B01, G01 should total $37.85', () => {
      basket.add('B01');
      basket.add('G01');
      expect(basket.total()).toBe(37.85);
    });

    it('R01, R01 should total $54.37', () => {
      basket.add('R01');
      basket.add('R01');
      expect(basket.total()).toBe(54.37);
    });

    it('R01, G01 should total $60.85', () => {
      basket.add('R01');
      basket.add('G01');
      expect(basket.total()).toBe(60.85);
    });

    it('B01, B01, R01, R01, R01 should total $98.27', () => {
      basket.add('B01');
      basket.add('B01');
      basket.add('R01');
      basket.add('R01');
      basket.add('R01');
      expect(basket.total()).toBe(98.27);
    });
  });

  describe('delivery costs', () => {
    it('should charge $4.95 for orders under $50', () => {
      basket.add('B01');
      expect(basket.getDeliveryCost()).toBe(4.95);
    });

    it('should charge $2.95 for orders between $50 and $90', () => {
      basket.add('R01');
      basket.add('G01');
      expect(basket.getDeliveryCost()).toBe(2.95);
    });

    it('should have free delivery for orders $90 or more', () => {
      basket.add('R01');
      basket.add('R01');
      basket.add('R01');
      basket.add('G01');
      expect(basket.getDeliveryCost()).toBe(0);
    });
  });

  describe('offers', () => {
    it('should apply half price discount on second red widget', () => {
      basket.add('R01');
      basket.add('R01');
      expect(basket.getDiscount()).toBe(16.48);
    });

    it('should apply discount for multiple pairs of red widgets', () => {
      basket.add('R01');
      basket.add('R01');
      basket.add('R01');
      basket.add('R01');
      expect(basket.getDiscount()).toBe(32.96);
    });

    it('should not apply discount for single red widget', () => {
      basket.add('R01');
      expect(basket.getDiscount()).toBe(0);
    });

    it('should not apply discount for non-red widgets', () => {
      basket.add('G01');
      basket.add('G01');
      expect(basket.getDiscount()).toBe(0);
    });
  });
});
