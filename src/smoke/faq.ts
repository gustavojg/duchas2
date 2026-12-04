/**
 * Ayudas del smoke de /preguntas-frecuentes/ (tests/e2e/staging-faq.spec.ts). Puras: sin red ni disco; el spec
 * pasa el contenido de cargarFaq() y el HTML de la página.
 */
export interface FaqContenido {
  temas: { preguntas: readonly unknown[] }[];
}

type Nodo = Record<string, unknown>;

/** Total de preguntas: suma de temas[].preguntas.length. */
export function contarPreguntas(faq: FaqContenido): number {
  return faq.temas.reduce((n, t) => n + t.preguntas.length, 0);
}

/** Objetos de los <script type="application/ld+json"> de un HTML (o de una lista de textos JSON ya extraídos). */
export function extraerJsonLd(entrada: string | readonly string[]): unknown[] {
  const textos =
    typeof entrada === 'string'
      ? [...entrada.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1])
      : entrada;
  return textos.map((t) => JSON.parse(t) as unknown);
}

const nodos = (ld: unknown): Nodo[] => {
  if (Array.isArray(ld)) return ld.flatMap(nodos);
  if (ld && typeof ld === 'object') {
    const o = ld as Nodo;
    return Array.isArray(o['@graph']) ? [o, ...nodos(o['@graph'])] : [o];
  }
  return [];
};

/** mainEntity.length del nodo FAQPage, o undefined si no hay. */
export function preguntasFaqPage(ldList: readonly unknown[]): number | undefined {
  const faq = nodos(ldList).find((n) => n['@type'] === 'FAQPage');
  if (!faq) return undefined;
  return Array.isArray(faq.mainEntity) ? faq.mainEntity.length : faq.mainEntity ? 1 : 0;
}

/** true si la clave aggregateRating aparece en cualquier nodo, también anidado. */
export function tieneAggregateRating(valor: unknown): boolean {
  if (Array.isArray(valor)) return valor.some(tieneAggregateRating);
  if (valor && typeof valor === 'object') {
    return Object.entries(valor).some(([k, v]) => k === 'aggregateRating' || tieneAggregateRating(v));
  }
  return false;
}
