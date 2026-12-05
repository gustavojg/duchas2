import { describe, expect, it } from 'vitest';
import { contarPreguntas, extraerJsonLd, preguntasFaqPage, tieneAggregateRating } from './faq.js';

describe('ayudas del smoke de FAQ', () => {
  it('contarPreguntas suma las preguntas de todos los temas', () => {
    const faq = {
      temas: [
        { tema: 'A', preguntas: [{ p: '1', r: 'a' }, { p: '2', r: 'b' }] },
        { tema: 'B', preguntas: [{ p: '3', r: 'c' }] },
      ],
    };
    expect(contarPreguntas(faq)).toBe(3);
  });

  it('extraerJsonLd parsea los scripts ld+json de un HTML', () => {
    const html = `<html><script type="application/ld+json">{"@type":"A"}</script>
      <script>var x=1</script>
      <script type="application/ld+json">{"@type":"B"}</script></html>`;
    expect(extraerJsonLd(html)).toEqual([{ '@type': 'A' }, { '@type': 'B' }]);
  });

  it('extraerJsonLd acepta una lista de textos', () => {
    expect(extraerJsonLd(['{"@type":"A"}'])).toEqual([{ '@type': 'A' }]);
  });

  it('preguntasFaqPage devuelve el nº de mainEntity o undefined', () => {
    expect(preguntasFaqPage([{ '@type': 'FAQPage', mainEntity: [{}, {}, {}] }])).toBe(3);
    expect(preguntasFaqPage([{ '@type': 'LocalBusiness' }])).toBeUndefined();
  });

  it('tieneAggregateRating busca también anidado', () => {
    expect(tieneAggregateRating([{ '@type': 'LocalBusiness', a: { aggregateRating: { ratingValue: 5 } } }])).toBe(true);
    expect(tieneAggregateRating([{ '@type': 'LocalBusiness' }, { '@type': 'FAQPage' }])).toBe(false);
  });
});
