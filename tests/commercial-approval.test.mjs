import { expect, it } from 'vitest';
import { buildTemplate, validateApproval } from '../scripts/validate-catalogue.mjs';
import { provisionalCatalog } from '../src/data/catalog';

const source = provisionalCatalog.categories.flatMap((category, index) => [
  '## ' + String(index + 1).padStart(2, '0') + ' — ' + category.name.fr,
  ...provisionalCatalog.products.filter(product => product.categoryId === category.id)
    .map(product => '| ' + product.name.fr + ' | 1 |'),
]).join('\n');
const baseline = buildTemplate(source);
const approval = {
  status: 'verified',
  approvedBy: 'Fixture test',
  approvedOn: '2024-02-29',
  evidence: 'Fixture test only',
  variants: [{ id: 'standard', name: { fr: 'Standard', ar: 'عادي', en: 'Standard' }, cents: 2500 }],
};

it('exports all pending entries without commercial fields', () => {
  const { decisions, report } = validateApproval(baseline, baseline);
  expect(decisions).toEqual({});
  expect(report).toMatchObject({ total: 122, verified: 0, pending: 122, unavailable: 0, missingImages: 122 });
});

it('retains explicit prices and strips private approval evidence from publication', () => {
  const input = structuredClone(baseline);
  const key = input.entries[0].id;
  Object.assign(input.entries[0], approval);
  const { decisions, report } = validateApproval(input, baseline);
  expect(decisions[key]).toEqual({ status: 'verified', variants: approval.variants, extras: [] });
  expect(report.entries[0].approvedBy).toBe(approval.approvedBy);
});

it.each([
  ['unknown field', row => { row.autoApprove = true; }],
  ['invalid date', row => { row.approvedOn = '2025-02-29'; }],
  ['missing evidence', row => { row.evidence = ' '; }],
  ['fractional cents', row => { row.variants[0].cents = 0.5; }],
  ['unapproved category change', row => { row.categoryId = 'jus'; }],
  ['altered source price', row => { row.provisionalCents = 0; }],
])('rejects %s', (_label, mutate) => {
  const input = structuredClone(baseline);
  Object.assign(input.entries[0], structuredClone(approval));
  mutate(input.entries[0]);
  expect(() => validateApproval(input, baseline)).toThrow();
});

it('rejects duplicates and an unresolved Pistache activation', () => {
  const duplicate = structuredClone(baseline);
  duplicate.entries[1] = duplicate.entries[0];
  expect(() => validateApproval(duplicate, baseline)).toThrow();
  const input = structuredClone(baseline);
  const [a, b] = input.entries.filter(row => row.id.includes('pistache-chocolate-rice-crispy'));
  Object.assign(a, approval);
  expect(() => validateApproval(input, baseline)).toThrow(/Conflit/);
  Object.assign(b, { status: 'unavailable', approvedBy: approval.approvedBy, approvedOn: approval.approvedOn, evidence: approval.evidence });
  a.resolution = b.resolution = 'Fixture test: une seule offre confirmée.';
  const { report } = validateApproval(input, baseline);
  expect(report).toMatchObject({ verified: 1, unavailable: 1 });
});
