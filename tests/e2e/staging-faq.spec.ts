import { expect, type Page, test } from '@playwright/test';
import { contarPreguntas, extraerJsonLd, preguntasFaqPage, tieneAggregateRating } from '../../src/smoke/faq.ts';
import { cargarFaq, cargarResenas } from '../../web/src/lib/content.ts';

/**
 * Smoke de staging de /preguntas-frecuentes/ (`pnpm e2e:staging`; también corre en `pnpm e2e`). Solo GET: no gasta
 * el límite de POST por IP del smoke de contacto. El número de preguntas sale de faq.json.
 */
const faq = cargarFaq();
const total = contarPreguntas(faq);
const resenas = cargarResenas();
const primera = faq.temas[0].preguntas[0];
const RUTA = '/preguntas-frecuentes/';

const jsonLdDe = (page: Page) =>
  page.locator('script[type="application/ld+json"]').evaluateAll((els) => els.map((e) => e.textContent ?? ''));

test.describe('smoke de staging: preguntas frecuentes', () => {
  test('responde 200 con un único h1 «Preguntas frecuentes»', async ({ page }) => {
    const res = await page.goto(RUTA);
    expect(res?.status()).toBe(200);
    const h1 = page.locator('h1');
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText('Preguntas frecuentes');
  });

  test('hay un desplegable por pregunta de faq.json', async ({ page }) => {
    await page.goto(RUTA);
    await expect(page.getByRole('main').locator('button[aria-expanded]')).toHaveCount(total);
  });

  test('la primera pregunta se abre al tocarla', async ({ page }) => {
    await page.goto(RUTA);
    const boton = page.getByRole('button', { name: primera.p });
    await expect(boton).toHaveAttribute('aria-expanded', 'false');
    await boton.click();
    await expect(boton).toHaveAttribute('aria-expanded', 'true');
    const idPanel = await boton.getAttribute('aria-controls');
    if (idPanel) await expect(page.locator(`[id="${idPanel}"]`)).toBeVisible();
    else await expect(boton.locator('xpath=following::*[1]')).toBeVisible();
  });

  test('el JSON-LD FAQPage tiene una pregunta por cada una de faq.json', async ({ page }) => {
    await page.goto(RUTA);
    const ld = extraerJsonLd(await jsonLdDe(page));
    expect(preguntasFaqPage(ld)).toBe(total);
  });

  test('sin reseñas, ningún JSON-LD lleva aggregateRating', async ({ page }) => {
    test.skip(resenas.length > 0, 'el criterio solo vale mientras resenas.json esté vacío');
    await page.goto(RUTA);
    const ld = extraerJsonLd(await jsonLdDe(page));
    expect(tieneAggregateRating(ld)).toBe(false);
  });

  test.describe('en un móvil de 360 × 740', () => {
    test.use({ viewport: { width: 360, height: 740 } });

    test('sin scroll horizontal', async ({ page }) => {
      await page.goto(RUTA);
      const ancho = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(ancho).toBeLessThanOrEqual(360);
    });
  });
});
