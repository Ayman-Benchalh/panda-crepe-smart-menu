export const locales = ['fr', 'ar', 'en'] as const;
export type Locale = typeof locales[number];
export type Localized = Record<Locale, string>;

export interface Choice {
  id: string;
  name: Localized;
  cents: number;
}

export interface Product {
  id: string;
  categoryId: string;
  name: Localized;
  description?: Localized;
  status: 'verified' | 'pending' | 'unavailable';
  variants: Choice[];
  extras?: Choice[];
  image?: { src: string; srcSet?: string; width: number; height: number; alt: Localized };
}

export interface Catalog {
  categories: { id: string; name: Localized }[];
  products: Product[];
}

export interface Line {
  productId: string;
  variantId: string;
  extraIds: string[];
  quantity: number;
}

export const maxQuantity = 99;
const validId = (value: unknown) => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const validText = (value: Localized) => locales.every(locale => typeof value?.[locale] === 'string' && value[locale].trim());
const unique = (items: { id: string }[]) => new Set(items.map(item => item.id)).size === items.length;
const validChoices = (items: Choice[]) => unique(items) && items.every(item =>
  validId(item.id) && validText(item.name) && Number.isSafeInteger(item.cents) && item.cents >= 0 && item.cents <= 1_000_000,
);

export function validCatalog(catalog: Catalog) {
  return unique(catalog.categories) && unique(catalog.products)
    && catalog.categories.every(category => validId(category.id) && validText(category.name))
    && catalog.products.every(product =>
      validId(product.id) && validText(product.name) && (!product.description || validText(product.description))
      && catalog.categories.some(category => category.id === product.categoryId)
      && ['verified', 'pending', 'unavailable'].includes(product.status)
      && (product.status !== 'verified' || product.variants.length > 0)
      && validChoices(product.variants) && validChoices(product.extras ?? []),
    );
}

export function quote(catalog: Catalog, line: Line) {
  if (!Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > maxQuantity) return null;
  const product = catalog.products.find(item => item.id === line.productId && item.status === 'verified');
  const variant = product?.variants.find(item => item.id === line.variantId);
  if (!product || !variant || new Set(line.extraIds).size !== line.extraIds.length) return null;
  const extras = (product.extras ?? []).filter(item => line.extraIds.includes(item.id));
  if (extras.length !== line.extraIds.length) return null;
  const unit = variant.cents + extras.reduce((sum, item) => sum + item.cents, 0);
  return { product, variant, extras, unit, total: unit * line.quantity };
}

export function lineKey(line: Line) {
  return JSON.stringify([line.productId, line.variantId, [...line.extraIds].sort()]);
}

export function upsert(lines: Line[], line: Line, replace = false): Line[] {
  const key = lineKey(line);
  const previous = lines.find(item => lineKey(item) === key);
  if (!previous) return [...lines, line];
  const quantity = replace ? line.quantity : Math.min(maxQuantity, previous.quantity + line.quantity);
  return lines.map(item => lineKey(item) === key ? { ...item, quantity } : item);
}

export function restoreCart(catalog: Catalog, raw: string | null) {
  let parsed: unknown;
  try { parsed = JSON.parse(raw ?? '[]'); } catch { return []; }
  if (!Array.isArray(parsed)) return [];
  let cart: Line[] = [];
  for (const item of parsed) {
    if (!item || !validId(item.productId) || !validId(item.variantId)
      || !Array.isArray(item.extraIds) || !item.extraIds.every(validId) || !quote(catalog, item)) continue;
    cart = upsert(cart, { productId: item.productId, variantId: item.variantId, extraIds: item.extraIds, quantity: item.quantity });
  }
  return cart;
}

export function money(cents: number, locale: Locale) {
  return new Intl.NumberFormat({fr:'fr-MA', ar:'ar-MA', en:'en-MA'}[locale], {
    style: 'currency', currency: 'MAD',
  }).format(cents / 100);
}

export function matchProduct(product: Product, locale: Locale, query: string) {
  const normalize = (value: string) => value.normalize('NFD').replace(/\p{M}|ـ/gu, '').replace(/ى/g, 'ي').replace(/ک/g, 'ك').toLocaleLowerCase(locale);
  return normalize(product.name[locale] + ' ' + (product.description?.[locale] ?? '')).includes(normalize(query.trim()));
}
