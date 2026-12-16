import { expect, it } from 'vitest';
import { quote, restoreCart, validCatalog } from '../src/catalog';
import { fixture } from './fixture';

it('recalculates a restored cart and drops removed choices', () => {
  const updated = structuredClone(fixture);
  const raw = JSON.stringify([{ productId: 'test-a', variantId: 'simple', extraIds: ['extra'], quantity: 2, cents: 1 }]);
  updated.products[0]!.variants[0]!.cents = 3000;
  expect(quote(updated, restoreCart(updated, raw)[0]!)?.total).toBe(7000);
  updated.products[0]!.extras = [];
  expect(restoreCart(updated, raw)).toEqual([]);
});

it('rejects pending variants and remote product imagery', () => {
  const invalid = structuredClone(fixture);
  invalid.products[1]!.variants = invalid.products[0]!.variants;
  expect(validCatalog(invalid)).toBe(false);
  invalid.products[1]!.variants = [];
  invalid.products[0]!.image = { src: '//example.org/photo.webp', width: 64, height: 64, alt: invalid.products[0]!.name };
  expect(validCatalog(invalid)).toBe(false);
});
