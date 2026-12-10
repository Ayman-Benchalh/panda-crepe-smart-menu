import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { provisionalCatalog } from '../src/data/catalog.ts';
import { locales, validCatalog } from '../src/catalog.ts';

const root = new URL('../', import.meta.url);
const privateDirectory = new URL('inputs/private-approvals/', root);
const publicFile = new URL('src/data/commercial-decisions.json', root);
const conflictIds = [
  'dubai-chocolate-cups-pistache-chocolate-rice-crispy-a',
  'dubai-chocolate-cups-pistache-chocolate-rice-crispy-b',
];
const rowFields = ['id', 'categoryId', 'name', 'missingImage', 'sourceLine', 'provisionalCents',
  'status', 'variants', 'extras', 'approvedBy', 'approvedOn', 'evidence', 'resolution'];
const exact = (value, keys) => value && typeof value === 'object' && !Array.isArray(value)
  && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));
const text = (value, max) => typeof value === 'string' && value.trim().length > 0 && value.length <= max;
const localized = value => exact(value, locales) && locales.every(locale => text(value[locale], 160));
const id = value => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const money = value => Number.isSafeInteger(value) && value >= 0 && value <= 1_000_000;
const date = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
  && new Date(value).toJSON()?.slice(0, 10) === value && value <= new Date().toISOString().slice(0, 10);
const choices = list => Array.isArray(list) && list.length <= 30
  && list.every(choice => exact(choice, ['id', 'name', 'cents']) && id(choice.id)
    && localized(choice.name) && money(choice.cents))
  && new Set(list.map(choice => choice.id)).size === list.length;

export function buildTemplate(source) {
  let category;
  const sourceRows = source.split(/\r?\n/).flatMap((line, index) => {
    const heading = /^## \d{2} — (.+)$/.exec(line);
    if (heading) category = heading[1];
    const match = /^\| (.+?) \| (\d+) \|$/.exec(line);
    return match ? [{ category, label: match[1].replace(/ — entrée [AB], à confirmer$/, ''), sourceLine: index + 1, provisionalCents: Number(match[2]) * 100 }] : [];
  });
  if (sourceRows.length !== provisionalCatalog.products.length) throw new Error('Nombre de lignes source incompatible.');
  return {
    version: 1,
    entries: provisionalCatalog.products.map((product, index) => {
      const sourceRow = sourceRows[index];
      const categoryName = provisionalCatalog.categories.find(entry => entry.id === product.categoryId)?.name.fr;
      if (sourceRow.category !== categoryName || sourceRow.label !== product.name.fr || !money(sourceRow.provisionalCents)) {
        throw new Error('Rapprochement source impossible pour ' + product.id);
      }
      return {
        id: product.id, categoryId: product.categoryId, name: product.name,
        missingImage: !product.image, sourceLine: sourceRow.sourceLine, provisionalCents: sourceRow.provisionalCents,
        status: 'pending', variants: [], extras: [],
        approvedBy: '', approvedOn: '', evidence: '', resolution: '',
      };
    }),
  };
}

export function validateApproval(input, baseline) {
  if (!exact(input, ['version', 'entries']) || input.version !== 1 || !Array.isArray(input.entries)
    || input.entries.length !== baseline.entries.length) throw new Error('Version, structure ou nombre de lignes invalide.');

  const expected = new Map(baseline.entries.map(row => [row.id, row]));
  const rows = new Map();
  const decisions = {};
  for (const row of input.entries) {
    const reference = expected.get(row?.id);
    const fail = () => { throw new Error('Ligne invalide ou en double : ' + (reference?.id ?? 'identifiant inconnu')); };
    if (!reference || !exact(row, rowFields) || rows.has(row.id) || row.categoryId !== reference.categoryId
      || !localized(row.name) || locales.some(locale => row.name[locale] !== reference.name[locale])
      || row.sourceLine !== reference.sourceLine || row.provisionalCents !== reference.provisionalCents
      || row.missingImage !== reference.missingImage || !choices(row.variants) || !choices(row.extras)
      || !['pending', 'verified', 'unavailable'].includes(row.status)) fail();
    rows.set(row.id, row);
    if (row.status === 'pending') {
      if (row.variants.length || row.extras.length
        || [row.approvedBy, row.approvedOn, row.evidence, row.resolution].some(value => value !== '')) fail();
      continue;
    }
    if (!text(row.approvedBy, 160) || !date(row.approvedOn) || !text(row.evidence, 500)
      || typeof row.resolution !== 'string' || row.resolution.length > 1000) fail();
    if (row.status === 'unavailable') {
      if (row.variants.length || row.extras.length) fail();
      decisions[row.id] = { status: 'unavailable' };
    } else {
      if (!row.variants.length) fail();
      decisions[row.id] = { status: 'verified', variants: row.variants, extras: row.extras };
    }
  }

  const conflict = conflictIds.map(key => rows.get(key));
  if (conflict.some(row => row.status === 'verified')) {
    const [first, second] = conflict;
    if (conflict.filter(row => row.status === 'verified').length !== 1
      || conflict.some(row => row.status === 'pending')
      || !text(first.resolution, 1000) || first.resolution !== second.resolution) {
      throw new Error('Conflit Pistache : une décision motivée identique sur les deux lignes est requise, avec au plus une offre active.');
    }
  }
  const candidate = {
    categories: provisionalCatalog.categories,
    products: provisionalCatalog.products.map(product => ({ ...product, ...decisions[product.id] })),
  };
  if (!validCatalog(candidate)) throw new Error('Le catalogue dérivé est invalide.');
  return {
    decisions,
    report: {
      version: 1,
      total: rows.size,
      verified: [...rows.values()].filter(row => row.status === 'verified').length,
      unavailable: [...rows.values()].filter(row => row.status === 'unavailable').length,
      pending: [...rows.values()].filter(row => row.status === 'pending').length,
      missingImages: [...rows.values()].filter(row => row.missingImage).length,
      entries: [...rows.values()],
    },
  };
}

async function main([action, file]) {
  if (!['template', 'check', 'publish'].includes(action) || (action !== 'template' && !file)) {
    throw new Error('Usage : validate-catalogue.mjs template | check <registre.json> | publish <registre.json>');
  }
  const template = buildTemplate(await readFile(new URL('inputs/CATALOGUE_SOURCE.md', root), 'utf8'));
  await mkdir(privateDirectory, { recursive: true });
  const save = (url, data, options) => writeFile(url, JSON.stringify(data, null, 2) + '\n', options);
  if (action === 'template') {
    await save(new URL('template.json', privateDirectory), template, { flag: 'wx', mode: 0o600 });
    console.log('Modèle privé créé dans inputs/private-approvals/template.json');
    return;
  }
  const { decisions, report } = validateApproval(JSON.parse(await readFile(file, 'utf8')), template);
  await save(new URL('report.json', privateDirectory), report, { mode: 0o600 });
  if (action === 'publish') {
    // A reviewed ledger is the complete snapshot. No settings are appended to an older release.
    const temporary = new URL('commercial-decisions.json.tmp', privateDirectory);
    await save(temporary, decisions, { mode: 0o644 });
    await rename(temporary, publicFile);
  }
  console.log(`${report.total} lignes : ${report.verified} vérifiées, ${report.pending} en attente, ${report.unavailable} indisponibles.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
