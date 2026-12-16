import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempDisposableSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it } from 'vitest';

it('preserves nested public URLs in a workspace with spaces and versions changed content', () => {
  const workspace = mkdtempDisposableSync(join(tmpdir(), 'Panda Crêpe QA '));
  try {
    const dist = join(workspace.path, 'dist');
    const script = join(workspace.path, 'scripts', 'precache.mjs');
    mkdirSync(join(workspace.path, 'scripts'));
    mkdirSync(join(dist, 'assets', 'menu'), { recursive: true });
    copyFileSync(new URL('../scripts/precache.mjs', import.meta.url), script);
    for (const file of ['index.html', '_headers', '_redirects']) writeFileSync(join(dist, file), file);

    function generate(content) {
      copyFileSync(new URL('../public/sw.js', import.meta.url), join(dist, 'sw.js'));
      writeFileSync(join(dist, 'assets', 'menu', 'items.js'), content);
      execFileSync(process.execPath, [script]);
      const worker = readFileSync(join(dist, 'sw.js'), 'utf8');
      expect(worker).toContain('const assets = ["/assets/menu/items.js","/index.html"];');
      return worker.match(/panda-menu-[a-f0-9]{16}/)?.[0];
    }

    const initial = generate('first');
    expect(initial).toBeDefined();
    expect(generate('first')).toBe(initial);
    expect(generate('second')).not.toBe(initial);
  } finally {
    workspace.remove();
  }
});
