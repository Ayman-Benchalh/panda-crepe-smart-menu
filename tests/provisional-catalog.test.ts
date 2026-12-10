import { existsSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { locales, quote, validCatalog } from '../src/catalog';
import { catalog, provisionalCatalog } from '../src/data/catalog';

const sourceFile = new URL('../inputs/CATALOGUE_SOURCE.md', import.meta.url);
const csvFile = new URL('../docs/CATALOGUE_VALIDATION.csv', import.meta.url);
const privateEvidence = existsSync(sourceFile) && existsSync(csvFile);

it('validates the public demonstration catalogue and all three translations', () => {
  expect(validCatalog(catalog)).toBe(true);
  for (const category of catalog.categories) {
    expect(catalog.products.some(product => product.categoryId === category.id)).toBe(true);
  }
  for (const product of catalog.products) {
    expect(locales.every(locale => product.name[locale].trim())).toBe(true);
  }
});

it.runIf(privateEvidence)('retains every source row, exact source labels and all three translations', () => {
  const source = readFileSync(sourceFile, 'utf8');
  const categories = [...source.matchAll(/^## \d{2} — (.+)$/gm)].map(match => match[1]);
  const labels = [...source.matchAll(/^\| (.+?) \| \d+ \|$/gm)]
    .map(match => match[1]?.replace(/ — entrée [AB], à confirmer$/, ''));
  expect(categories).toHaveLength(15);
  expect(labels).toHaveLength(122);
  expect(validCatalog(provisionalCatalog)).toBe(true);
  expect(provisionalCatalog.categories.map(category => category.name.fr)).toEqual(categories);
  expect(provisionalCatalog.products.map(product => product.name.fr)).toEqual(labels);
  for (const product of provisionalCatalog.products) {
    expect(locales.every(locale => product.name[locale].trim())).toBe(true);
  }
});

it('keeps both conflict entries distinct and shows provisional entries while excluding them from the cart', () => {
  const conflicts = provisionalCatalog.products.filter(product => product.name.fr === 'Pistache Chocolate Rice Crispy');
  expect(conflicts.map(product => product.id)).toEqual([
    'dubai-chocolate-cups-pistache-chocolate-rice-crispy-a',
    'dubai-chocolate-cups-pistache-chocolate-rice-crispy-b',
  ]);
  expect(catalog.products).toHaveLength(122);
  expect(catalog.categories).toHaveLength(15);
  for (const product of provisionalCatalog.products) {
    expect(product.status).toBe('pending');
    expect(product.variants).toEqual([]);
    expect(product.extras).toBeUndefined();
    expect(quote(provisionalCatalog, { productId: product.id, variantId: 'standard', extraIds: [], quantity: 1 })).toBeNull();
  }
});

it.runIf(privateEvidence)('reconciles each CSV row with its source line, category, translations and provisional price', () => {
  const lines = readFileSync(sourceFile, 'utf8').split(/\r?\n/);
  const csvLines = readFileSync(csvFile, 'utf8').trimEnd().split(/\r?\n/);
  const encodeCell = (value: string | number) => {
    const text = String(value);
    return /[",\r\n]/.test(text) ? '"' + text.replaceAll('"', '""') + '"' : text;
  };
  const expectedRows: string[] = [];
  let categoryIndex = -1;
  for (const [index, line] of lines.entries()) {
    if (/^## \d{2} — /.test(line)) categoryIndex++;
    const match = /^\| (.+?) \| (\d+) \|$/.exec(line);
    if (!match) continue;
    const product = provisionalCatalog.products[expectedRows.length]!;
    const category = provisionalCatalog.categories[categoryIndex]!;
    expect(product.categoryId).toBe(category.id);
    const status = / — entrée [AB], à confirmer$/.test(match[1]!)
      ? 'pending_price_conflict' : 'pending_source_verification';
    expectedRows.push([
      product.id, category.id, match[1]!, product.name.fr, product.name.ar, product.name.en,
      'inputs/CATALOGUE_SOURCE.md', index + 1, Number(match[2]) * 100, '',
      status, 'unknown', 'missing', 'false',
    ].map(encodeCell).join(','));
  }
  expect(csvLines.slice(1)).toEqual(expectedRows);
});
