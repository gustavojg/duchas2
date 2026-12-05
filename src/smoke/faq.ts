/**
 * Ayudas del smoke de /preguntas-frecuentes/ (tests/e2e/staging-faq.spec.ts). Puras: sin red ni disco.
 * El faq.json lo carga el spec con cargarFaq() de web/src/lib/content.ts.
 */

/** Total de preguntas de todos los temas. */
export function contarPreguntas(faq: { temas: readonly { preguntas: readonly unknown[] }[] }): number {
  return faq.temas.reduce((n, t) => n + t.preguntas.length, 0);
}

/** Parsea los <script type="application/ld+json"> de un HTML (o una lista de textos JSON ya extraídos). */
export function extraerJsonLd(entrada: string | readonly string[]): unknown[] {
  const textos =
    typeof entrada === 'string'
      ? [...entrada.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1])
      : entrada;
  return textos.map((t) => JSON.parse(t) as unknown);
}

/** mainEntity.length del nodo FAQPage, o undefined si no hay. */
export function preguntasFaqPage(ldList: readonly unknown[]): number | undefined {
  for (const nodo of ldList) {
    const n = nodo as { '@type'?: unknown; mainEntity?: unknown } | null;
    if (n && n['@type'] === 'FAQPage' && Array.isArray(n.mainEntity)) return n.mainEntity.length;
  }
  return undefined;
}

/** true si algún nodo, a cualquier profundidad, tiene la clave aggregateRating. */
export function tieneAggregateRating(ldList: readonly unknown[]): boolean {
  const busca = (v: unknown): boolean => {
    if (Array.isArray(v)) return v.some(busca);
    if (v && typeof v === 'object') {
      return Object.entries(v).some(([k, x]) => k === 'aggregateRating' || busca(x));
    }
    return false;
  };
  return busca(ldList);
}
