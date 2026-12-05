import { expect, type Page, test } from '@playwright/test';
import { contarPreguntas, extraerJsonLd, preguntasFaqPage, tieneAggregateRating } from '../../src/smoke/faq.ts';
import { cargarFaq, cargarResenas } from '../../web/src/lib/content.ts';

/** Smoke de staging de /preguntas-frecuentes/ (`pnpm e2e:staging`; también corre en `pnpm e2e`). Solo GET. */
const faq = cargarFaq();
const total = contarPreguntas(faq);
const primera = faq.temas[0].preguntas[0];
const RUTA = '/preguntas-frecuentes/';

const jsonLdDeLaPagina = async (page: Page) =>
  extraerJsonLd(await page.locator('script[type="application/ld+json"]').allTextContents());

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
    await expect(page.locator('main, [role="main"]').locator('button[aria-expanded]')).toHaveCount(total);
  });

  test('la primera pregunta se abre al tocarla', async ({ page }) => {
    await page.goto(RUTA);
    const boton = page.getByRole('button', { name: primera.p });
    await expect(boton).toHaveAttribute('aria-expanded', 'false');
    await boton.click();
    await expect(boton).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByText(primera.r)).toBeVisible();
  });

  test('el JSON-LD FAQPage tiene una pregunta por cada una de faq.json', async ({ page }) => {
    await page.goto(RUTA);
    expect(preguntasFaqPage(await jsonLdDeLaPagina(page))).toBe(total);
  });

  test('sin reseñas no hay AggregateRating', async ({ page }) => {
    test.skip(cargarResenas().length > 0, 'resenas.json tiene reseñas: el criterio solo vale mientras esté vacío');
    await page.goto(RUTA);
    expect(tieneAggregateRating(await jsonLdDeLaPagina(page))).toBe(false);
  });

  test.describe('a 360 px', () => {
    test.use({ viewport: { width: 360, height: 740 } });
    test('no hay scroll horizontal', async ({ page }) => {
      await page.goto(RUTA);
      const ancho = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(ancho).toBeLessThanOrEqual(360);
    });
  });
});
