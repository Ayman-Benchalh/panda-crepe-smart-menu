import { test, expect } from '@playwright/test';

const fixture = 'http://localhost:3010/tests/fixture.html';
const production = 'http://localhost:3011';

test('customizes a product, updates and persists the cart, and shows the in-store summary', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(fixture);
  await page.getByRole('link', { name: 'Voir la carte' }).click();
  await page.getByRole('searchbox').fill('crepe');
  await expect(page.getByRole('article')).toHaveCount(1);
  await page.getByRole('button', { name: 'Voir le produit' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel(/Grande/).check();
  await dialog.getByLabel(/Supplément test/).check();
  await dialog.getByRole('button', { name: 'Augmenter la quantité' }).click();
  await dialog.getByRole('button', { name: /Ajouter au panier.*80/ }).click();
  await page.reload();
  await page.getByRole('button', { name: /Panier.*2/ }).click();
  await dialog.getByRole('button', { name: 'Diminuer la quantité' }).click();
  await expect(dialog.locator('.total')).toContainText('40');
  await dialog.getByRole('button', { name: 'Présenter en magasin' }).click();
  await expect(dialog.getByRole('heading', { name: 'Votre récapitulatif' })).toBeVisible();
  await expect(dialog).toContainText('À présenter au serveur — commande non envoyée.');
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await page.getByRole('button', { name: /Panier.*1/ }).click();
  await dialog.getByRole('button', { name: 'Retirer' }).click();
  await expect(dialog).toContainText('Votre panier est vide');
});

test('filters pending products and blocks ordering with an unverified price', async ({ page }) => {
  await page.goto(fixture);
  await page.getByRole('navigation').getByRole('link', { name: 'La carte' }).click();
  await page.getByRole('button', { name: 'Catégorie B (1)' }).click();
  await expect(page.getByRole('article')).toHaveCount(1);
  await page.getByRole('button', { name: 'Voir le produit' }).click();
  await expect(page.getByRole('dialog')).toContainText('Prix en attente de validation');
  await expect(page.getByRole('button', { name: 'Ajouter au panier' })).toHaveCount(0);
});

test('persists the language and renders Arabic right-to-left at all requested widths', async ({ page }) => {
  await page.goto(fixture);
  await page.getByRole('combobox', { name: 'Langue' }).selectOption('en');
  await expect(page.getByRole('heading', { name: 'Take a sweet break.' })).toBeVisible();
  await page.getByRole('combobox', { name: 'Language' }).selectOption('ar');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  for (const width of [320, 360, 375, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 760 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await page.setViewportSize({ width: 844, height: 390 });
  await page.getByRole('button', { name: /السلة/ }).click();
  await expect(page.getByRole('dialog')).toBeInViewport();
});

test('shows a static image with reduced motion, loads without errors, and reloads offline', async ({ page, context }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.status() >= 400) errors.push(response.url()); });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(production);
  const hero = page.getByRole('img', { name: /Illustration/ });
  await expect(hero).toBeVisible();
  await expect.poll(() => hero.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await hero.hover();
  await expect(hero.locator('../..')).toHaveCSS('transform', 'none');
  await expect(page.getByText('Carte provisoire.', { exact: false })).toBeVisible();
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole('status').filter({ hasText: 'Hors ligne' })).toBeVisible();
  await expect(hero).toBeVisible();
  await expect.poll(() => hero.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await page.getByRole('button', { name: /Panier.*0/ }).click();
  await expect(page.getByRole('dialog')).toContainText('Votre panier est vide');
  expect(errors).toEqual([]);
});

test('renders the complete provisional catalogue and keeps both conflict rows unorderable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('http://localhost:3010/tests/catalog-preview.html');
  await page.getByRole('link', { name: 'Voir la carte' }).click();
  await expect(page.getByRole('article')).toHaveCount(122);
  const dubai = page.getByRole('button', { name: /^Dubai Chocolate Cups/ });
  await expect(dubai).toHaveAccessibleName('Dubai Chocolate Cups (4)');
  await dubai.click();
  await expect(page.getByRole('article')).toHaveCount(4);
  await page.getByRole('searchbox').fill('pistache');
  await expect(dubai).toHaveAccessibleName('Dubai Chocolate Cups (2)');
  await expect(dubai).toHaveAttribute('aria-pressed', 'true');
  const conflicts = page.getByRole('article');
  await expect(conflicts).toHaveCount(2);
  for (const card of await conflicts.all()) {
    await expect(card).toContainText('Pistache Chocolate Rice Crispy');
    await expect(card).not.toContainText(/55|69/);
    await card.getByRole('button').click();
    await expect(page.getByRole('dialog')).toContainText('Prix en attente de validation');
    await expect(page.getByRole('dialog').getByRole('button', { name: /Ajouter au panier/ })).toHaveCount(0);
    await page.keyboard.press('Escape');
  }
  await page.getByRole('searchbox').fill('');
  await page.getByRole('combobox', { name: 'Langue' }).selectOption('ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await page.getByRole('searchbox').fill('فستق');
  await expect(page.getByRole('article')).toHaveCount(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('keeps separate configurations and confirms cart clearing with a persistent bounded note', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(fixture);
  const detail = page.getByRole('article').filter({ hasText: 'Crêpe de test' }).getByRole('button');
  const dialog = page.getByRole('dialog');
  await detail.click();
  await dialog.getByRole('button', { name: /Ajouter au panier/ }).click();
  await detail.click();
  await dialog.getByLabel(/Grande/).check();
  await dialog.getByRole('button', { name: /Ajouter au panier/ }).click();
  await page.getByRole('button', { name: /Panier.*2/ }).click();
  await expect(dialog.locator('.cart-lines li')).toHaveCount(2);
  const note = dialog.getByRole('textbox', { name: /Note pour le serveur/ });
  await expect(note).toHaveAttribute('maxlength', '160');
  await note.fill('Servir ensemble.');
  await page.reload();
  await page.getByRole('button', { name: /Panier.*2/ }).click();
  await expect(note).toHaveValue('Servir ensemble.');
  await dialog.getByRole('button', { name: 'Vider le panier' }).click();
  await dialog.getByRole('button', { name: 'Annuler' }).click();
  await expect(dialog.locator('.cart-lines li')).toHaveCount(2);
  await dialog.getByRole('button', { name: 'Présenter en magasin' }).click();
  await expect(dialog).toContainText('Servir ensemble.');
  await expect(dialog).toContainText('À présenter au serveur — commande non envoyée.');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: /Panier.*2/ }).click();
  await dialog.getByRole('button', { name: 'Vider le panier' }).click();
  await dialog.getByRole('button', { name: 'Vider le panier' }).click();
  await expect(dialog).toContainText('Votre panier est vide');
  expect(await page.evaluate(() => localStorage.getItem('panda-cart-note-v1'))).toBe('');
});

test('rejects a forged pending cart line and works with blocked storage', async ({ browser }) => {
  const tampered = await browser.newPage();
  await tampered.addInitScript(() => {
    localStorage.setItem('panda-cart-v1', JSON.stringify([{
      productId: 'dubai-chocolate-cups-pistache-chocolate-rice-crispy-a',
      variantId: 'standard', extraIds: [], quantity: 2, cents: 1,
    }]));
  });
  await tampered.goto(production);
  await tampered.getByRole('button', { name: /Panier.*0/ }).click();
  await expect(tampered.getByRole('dialog')).toContainText('Votre panier est vide');
  await tampered.close();

  const blocked = await browser.newPage();
  await blocked.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Blocked', 'SecurityError'); } });
  });
  await blocked.goto(fixture);
  const opener = blocked.getByRole('article').first().getByRole('button');
  await opener.focus();
  await blocked.keyboard.press('Enter');
  await expect(blocked.getByRole('dialog')).toBeVisible();
  await blocked.keyboard.press('Escape');
  await expect(opener).toBeFocused();
  await opener.click();
  await blocked.getByRole('button', { name: /Ajouter au panier/ }).click();
  await blocked.getByRole('button', { name: /Panier.*1/ }).click();
  await expect(blocked.getByRole('dialog').locator('.cart-lines li')).toHaveCount(1);
  await blocked.close();
});
