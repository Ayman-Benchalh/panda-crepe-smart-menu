import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';

const root = new URL('../dist/', import.meta.url);
const entries = (await readdir(root, { recursive: true, withFileTypes: true }))
  .filter(entry => entry.isFile() && !['sw.js', '_headers', '_redirects'].includes(entry.name))
  .map(entry => '/' + [entry.parentPath.slice(root.pathname.length), entry.name].filter(Boolean).join('/'))
  .sort();
const hash = createHash('sha256');
for (const entry of entries) hash.update(entry).update(await readFile(new URL('.' + entry, root)));
const workerPath = new URL('sw.js', root);
const worker = await readFile(workerPath, 'utf8');
hash.update(worker);
await writeFile(workerPath, worker.replace('panda-menu-dev', 'panda-menu-' + hash.digest('hex').slice(0, 16))
  .replace('const assets = [];', 'const assets = ' + JSON.stringify(entries) + ';'));
