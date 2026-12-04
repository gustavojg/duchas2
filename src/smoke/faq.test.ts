import { describe, expect, it } from 'vitest';
import { contarPreguntas, extraerJsonLd, preguntasFaqPage, tieneAggregateRating } from './faq.js';

describe('smoke de preguntas frecuentes', () => {
  it('contarPreguntas suma sobre los temas', () => {
    expect(contarPreguntas({ temas: [{ preguntas: [1, 2] }, { preguntas: [3] }] })).toBe(3);
  });

  it('extraerJsonLd parsea los scripts ld+json', () => {
    const html = `<script type="application/ld+json">{"@type":"A"}</script><p>x</p>
<script type="application/ld+json">{"@type":"B"}</script><script>var a=1</script>`;
    expect(extraerJsonLd(html)).toEqual([{ '@type': 'A' }, { '@type': 'B' }]);
  });

  it('preguntasFaqPage devuelve el nº de mainEntity o undefined', () => {
    expect(preguntasFaqPage([{ '@type': 'FAQPage', mainEntity: [{}, {}, {}] }])).toBe(3);
    expect(preguntasFaqPage([{ '@type': 'LocalBusiness' }])).toBeUndefined();
  });

  it('tieneAggregateRating detecta la clave anidada', () => {
    expect(tieneAggregateRating([{ '@type': 'LocalBusiness', review: { aggregateRating: { ratingValue: 5 } } }])).toBe(true);
    expect(tieneAggregateRating([{ '@type': 'LocalBusiness', name: 'x' }])).toBe(false);
  });
});
