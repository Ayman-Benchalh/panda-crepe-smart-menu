import { test, expect } from '@playwright/test';
import { createServer } from 'node:http';
import { once } from 'node:events';

const production = process.env.PANDA_DOCKER ? 'http://localhost:3000' : 'http://localhost:3011';

test('activates a new offline menu without losing the language or deleting unrelated caches', async ({ page, context }) => {
  test.setTimeout(90_000);
  // Simulate two releases on a per-test loopback origin without changing the running menu.
  let version = 'one';
  const server = createServer(async (request, response) => {
    const path = request.url ?? '/';
    if (!/^\/(?:assets\/[\w.-]+|[\w.-]*)$/.test(path)) {
      response.writeHead(404).end();
      return;
    }
    try {
      const upstream = await fetch(production + path);
      let body = Buffer.from(await upstream.arrayBuffer());
      if (path === '/sw.js') {
        body = Buffer.from(body.toString().replace(/panda-menu-[a-f0-9]{16}/, 'panda-menu-' + version));
      } else if (path === '/' || path === '/index.html') {
        body = Buffer.from(body.toString().replace('<html ', '<html data-release="' + version + '" '));
      }
      response.writeHead(upstream.status, {
        'Content-Type': upstream.headers.get('content-type') ?? 'application/octet-stream',
        'Cache-Control': 'no-store',
      }).end(body);
    } catch {
      response.writeHead(502).end();
    }
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    const address = server.address();
    if (!address || typeof address === 'string') throw new Error('Missing test port');
    await page.goto('http://127.0.0.1:' + address.port);
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-release', 'one');
    await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller), { timeout: 20000 }).toBe(true);
    await page.getByRole('combobox').selectOption('ar');
    await expect(html).toHaveAttribute('dir', 'rtl');
    await page.evaluate(async () => { await caches.open('unrelated'); });
    version = 'two';
    await page.evaluate(async () => { await (await navigator.serviceWorker.ready).update(); });
    await page.getByRole('button', { name: 'تحديث القائمة' }).click();
    await expect(html).toHaveAttribute('data-release', 'two', { timeout: 20000 });
    await expect(html).toHaveAttribute('lang', 'ar');
    expect(await page.evaluate(async () => (await caches.keys()).sort())).toEqual(['panda-menu-two', 'unrelated']);
    await context.setOffline(true);
    await page.reload();
    await expect(html).toHaveAttribute('data-release', 'two');
    await expect(html).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('.status-strip')).toContainText('غير متصل');
    await expect(page.getByRole('article')).toHaveCount(122);
  } finally {
    server.close();
    server.closeAllConnections();
  }
});
