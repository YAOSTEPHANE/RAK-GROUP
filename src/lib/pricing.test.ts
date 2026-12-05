import { describe, expect, it } from 'vitest';
import { INITIAL_PRODUCTS } from '@/data/seed';
import {
  calculateTotals,
  computeBrandBreakdown,
  recommendShoeSize,
  unitPrice,
  variantLabel,
} from './pricing';

const productsById = new Map(INITIAL_PRODUCTS.map((p) => [p.id, p]));

describe('Rak Group business rules', () => {
  it('computes dynamic pricing for Rak Hair length x density', () => {
    const wig = productsById.get('h1')!;
    expect(unitPrice(wig, { v: 0, len: 0, o2: 0, size: null })).toBe(189);
    expect(unitPrice(wig, { v: 0, len: 1, o2: 1, size: null })).toBe(189 + 30 + 25);
    expect(variantLabel(wig, { v: 0, len: 1, o2: 1, size: null })).toBe('20" (51 cm) · 180 %');
  });

  it('applies 10% complete look discount only when all 3 brands are present', () => {
    const twoBrands = [
      { key: 'e1|50ml', id: 'e1', label: '50 ml', price: 55, qty: 1 },
      { key: 's1|38', id: 's1', label: 'Pointure 38', price: 59, qty: 1 },
    ];
    const t2 = calculateTotals(twoBrands, productsById);
    expect(t2.look).toBe(0);
    expect(t2.ship).toBe(0); // 114 >= 60

    const threeBrands = [
      ...twoBrands,
      { key: 'h1|16', id: 'h1', label: '16" · 150 %', price: 189, qty: 1 },
    ];
    const t3 = calculateTotals(threeBrands, productsById, { promoCode: 'BIENVENUE' });
    expect(t3.sub).toBe(303);
    expect(t3.look).toBe(30.3);
    expect(t3.promo).toBe(5);
    expect(t3.total).toBe(267.7);
  });

  it('splits discounts pro-rata across brands for back-office accounting', () => {
    const breakdown = computeBrandBreakdown(
      [
        { id: 'e1', brand: 'essence', name: 'Ambre Sacré', label: '50 ml', price: 50, qty: 1 },
        { id: 'h1', brand: 'hair', name: 'Body Wave', label: '16"', price: 150, qty: 1 },
      ],
      20
    );
    expect(breakdown).toEqual([
      { brand: 'essence', gross: 50, discountShare: 5, net: 45 },
      { brand: 'hair', gross: 150, discountShare: 15, net: 135 },
    ]);
  });

  it('recommends EU/UK/US shoe size from foot length in cm', () => {
    expect(recommendShoeSize(24.5)).toEqual({ eu: 38, cm: 24.5, uk: 5, us: 7.5 });
    expect(recommendShoeSize(28.5)).toBeNull();
  });
});
