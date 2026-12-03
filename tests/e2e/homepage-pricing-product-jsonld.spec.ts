import { test, expect, type Page } from '@playwright/test';
import { IGNORABLE_ERROR_PATTERNS } from './routes';

// The homepage Product + Offer JSON-LD, after the 2026-12-03 offer change: we set up the automations,
// then a $500 or $1,000 monthly retainer, or a share of the savings (no published percentage). The
// block and the visible #pricing cards both come from src/data/offer.ts, so these tests check the
// structured data against what the visitor can see.

const isIgnorable = (msg: string) => IGNORABLE_ERROR_PATTERNS.some((re) => re.test(msg));
const PRODUCT_NAME = 'Digital Craft AI Automation';

interface Offer { '@type'?: string; name?: string; price?: string; priceCurrency?: string; availability?: string; url?: string; priceSpecification?: { unitText?: string } }
interface Product { '@context'?: string; '@type'?: string; name?: string; url?: string; description?: string; brand?: { '@type'?: string; name?: string }; offers?: Offer[] }

async function gotoHome(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => { const m = `pageerror: ${e.message}`; if (!isIgnorable(m)) errors.push(m); });
  const res = await page.goto('/', { waitUntil: 'domcontentloaded' });
  expect(res!.status()).toBeLessThan(400);
  return errors;
}

async function blocks(page: Page): Promise<unknown[]> {
  await expect.poll(() => page.$$eval('script[type="application/ld+json"]', (n) => n.some((s) => (s.textContent ?? '').includes('"Digital Craft AI Automation"'))), { timeout: 10_000 }).toBe(true);
  return page.$$eval('script[type="application/ld+json"]', (n) => n.map((s) => JSON.parse(s.textContent ?? 'null')));
}
const ours = (all: unknown[]) => all.filter((b): b is Product => (b as Product)?.['@type'] === 'Product' && (b as Product).name === PRODUCT_NAME);

test('one Product block with brand, url, the offer line, and two monthly offers', async ({ page }) => {
  const errors = await gotoHome(page);
  const products = ours(await blocks(page));
  expect(products).toHaveLength(1);
  const p = products[0];
  expect(p['@context']).toBe('https://schema.org');
  expect(p.url).toBe('https://digitalcraftai.com');
  expect(p.brand?.['@type']).toBe('Brand');
  expect(p.description).toMatch(/\$500 or \$1,000 a month, or for a share of what we save you/);
  expect(p.description).toMatch(/90-day minimum/);
  expect(p.offers?.map((o) => o.price)).toEqual(['500', '1000']);
  for (const o of p.offers!) {
    expect(o['@type']).toBe('Offer');
    expect(o.priceCurrency).toBe('USD');
    expect(o.availability).toBe('https://schema.org/InStock');
    expect(o.url).toMatch(/^https:\/\//);
    expect(o.priceSpecification?.unitText).toBe('MONTH');
  }
  expect(errors).toEqual([]);
});

test('the visible #pricing cards show the same prices and the share-of-savings option', async ({ page }) => {
  await gotoHome(page);
  const pricing = page.locator('#pricing');
  await pricing.scrollIntoViewIfNeeded();
  await expect(pricing).toContainText('$500');
  await expect(pricing).toContainText('$1,000');
  await expect(pricing).toContainText('share of what we save you');
  await expect(pricing).toContainText('Setup is included in your first month');
  await expect(pricing).not.toContainText('4,999');
  const p = ours(await blocks(page))[0];
  for (const o of p.offers!) await expect(pricing).toContainText(o.name!);
});

test('the Product block has no em-dashes', async ({ page }) => {
  await gotoHome(page);
  const p = ours(await blocks(page))[0];
  expect(JSON.stringify(p).includes('—')).toBe(false);
});

test('coexists with the Organization and WebSite blocks', async ({ page }) => {
  const errors = await gotoHome(page);
  const all = await blocks(page);
  expect(ours(all)).toHaveLength(1);
  expect(all.filter((b) => (b as { '@type'?: string; contactPoint?: unknown })['@type'] === 'Organization' && (b as { contactPoint?: unknown }).contactPoint !== undefined)).toHaveLength(1);
  expect(all.filter((b) => (b as { '@type'?: string; potentialAction?: unknown })['@type'] === 'WebSite' && (b as { potentialAction?: unknown }).potentialAction !== undefined)).toHaveLength(1);
  expect(errors).toEqual([]);
});
