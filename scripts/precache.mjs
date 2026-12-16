import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const distDir = join(__dirname, '../dist');

const entries = (await readdir(distDir, { recursive: true, withFileTypes: true }))
  .filter(entry => entry.isFile() && !['sw.js', '_headers', '_redirects'].includes(entry.name))
  .map(entry => '/' + [entry.parentPath.slice(distDir.length + 1), entry.name].filter(Boolean).join('/').replace(/\\/g, '/'))
  .sort();
const hash = createHash('sha256');
for (const entry of entries) hash.update(entry).update(await readFile(join(distDir, entry.slice(1))));
const workerPath = join(distDir, 'sw.js');
const worker = await readFile(workerPath, 'utf8');
hash.update(worker);
await writeFile(workerPath, worker.replace('panda-menu-dev', 'panda-menu-' + hash.digest('hex').slice(0, 16))
  .replace('const assets = [];', 'const assets = ' + JSON.stringify(entries) + ';'));
