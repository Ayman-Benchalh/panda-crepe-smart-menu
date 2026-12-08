import { describe, expect, it } from 'vitest';
import { locales, matchProduct, quote, restoreCart, upsert, validCatalog } from '../src/catalog';
import { copy } from '../src/i18n';
import { catalog } from '../src/data/catalog';
import { fixture } from './fixture';

const item = { productId: 'test-a', variantId: 'large', extraIds: ['extra'], quantity: 2 };

describe('catalogue et panier', () => {
  it('validates both data sources and rejects duplicate products', () => {
    expect(validCatalog(catalog)).toBe(true);
    expect(validCatalog(fixture)).toBe(true);
    expect(validCatalog({ ...fixture, products: [...fixture.products, ...fixture.products] })).toBe(false);
  });
  it('calculates integer variant, extra and quantity totals', () => {
    expect(quote(fixture, item)).toMatchObject({ unit: 4000, total: 8000 });
  });
  it('rejects pending and unavailable products, unknown variants, repeated extras and invalid quantity', () => {
    expect(quote(fixture, { ...item, productId: 'test-b' })).toBeNull();
    const unavailable = structuredClone(fixture);
    unavailable.products[0]!.status = 'unavailable';
    expect(quote(unavailable, item)).toBeNull();
    expect(quote(fixture, { ...item, variantId: 'fake' })).toBeNull();
    expect(quote(fixture, { ...item, extraIds: ['extra', 'extra'] })).toBeNull();
    expect(quote(fixture, { ...item, quantity: -1 })).toBeNull();
  });
  it('merges matching lines, caps quantities, and supports replacement', () => {
    const merged = upsert([item], { ...item, quantity: 98 });
    expect(merged).toEqual([{ ...item, quantity: 99 }]);
    expect(upsert(merged, item, true)).toEqual([item]);
  });
  it('restores valid data, ignores stale items, and tolerates corrupted storage', () => {
    expect(restoreCart(fixture, JSON.stringify([item, { ...item, productId: 'retired' }]))).toEqual([item]);
    expect(restoreCart(fixture, '{')).toEqual([]);
    expect(restoreCart(fixture, JSON.stringify([{ ...item, total: 1 }]))).toEqual([item]);
  });
  it('provides complete translations and matches accent-insensitive search', () => {
    for (const locale of locales) {
      expect(Object.keys(copy[locale]).sort()).toEqual(Object.keys(copy.fr).sort());
      expect(Object.values(copy[locale]).every(Boolean)).toBe(true);
    }
    expect(matchProduct(fixture.products[0]!, 'fr', 'crepe')).toBe(true);
  });
});
