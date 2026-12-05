import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/**
 * Language guard for the English migration (ADR 0008: code and docs in English, UI in Spanish).
 * Each later tranche appends its files to this list.
 */
export const ENGLISH_DOCS = [
  'brain/CONTEXT.md',
  'brain/architecture.md',
  'brain/conventions.md',
  'brain/avatar.md',
  'brain/design.md',
  'brain/design-brief.md',
  'brain/decisions/0001-stack.md',
  'brain/decisions/0002-contenido-json-y-datos-confirmados.md',
  'brain/decisions/0003-formulario-sqlite-fotos-smtp.md',
  'brain/decisions/0004-astryx-css-precompilado-y-d0.md',
  'brain/decisions/0005-seo-en-build-y-modo-borrador.md',
  'brain/decisions/0006-conservacion-y-privacidad.md',
  'README.md',
  'docs/ARCHITECTURE.md',
  'docs/COMPETENCIA.md',
  'docs/CONTEXT.md',
  'docs/DESIGN.md',
  'docs/PRD.md',
  'docs/astryx-componentes.md',
  'docs/research.md',
  'docs/vision.md',
] as const;

/**
 * Spanish function words. None of them is a common English word, so a hit outside quotes or code means
 * Spanish prose is left. `\b` in a JS regex without the `u` flag treats accented letters as non-word
 * characters, so the list sticks to unaccented words.
 */
const SPANISH_WORD = /\b(el|la|los|las|que|para|con|una|del|por|este|esta|pero|como)\b/i;

const read = (file: string) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

/** Removes the spans that may stay in Spanish: code, UI literals and identifiers. */
// `Estado:` lines are a public contract parsed by the factory and are not translated (ADR 0008).
const FACTORY_STATE_LINE = /^\s*(?:[-*]\s+)?Estado:/;

export function stripLiterals(text: string): string {
  return text
    .replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1[^\n]*$/gm, '')
    .replace(/`[^`\n]*`/g, '')
    .replace(/«[^»]*»/g, '')
    .replace(/"[^"\n]*"/g, '')
    .replace(/“[^”]*”/g, '')
    // The factory stamps this Spanish status marker into ADRs and reads it back, so it may stay in Spanish.
    .replace(/^[ \t]*(?:-[ \t]+)?Estado:[^\n]*$/gm, '');
}

export function spanishLines(text: string): string[] {
  return stripLiterals(text)
    .split('\n')
    .filter((line) => !FACTORY_STATE_LINE.test(line))
    .filter((line) => SPANISH_WORD.test(line));
}

describe('stripLiterals and spanishLines', () => {
  it('ignores the factory status line but not prose that mentions Estado', () => {
    expect(spanishLines('Estado: aceptado el 2026-12-04 (entrega 19265f1eec, PR 34)')).toEqual([]);
    expect(spanishLines('- Estado: aceptado el 2026-12-04')).toEqual([]);
    expect(spanishLines('Estado is the state of the web para la ducha')).toHaveLength(1);
  });

  it('flag Spanish prose and ignore quoted, inline and fenced Spanish', () => {
    expect(spanishLines('Esta es la web del plato.')).toHaveLength(1);
    expect(spanishLines('The H1 is «Tu plato de ducha se repara».')).toEqual([]);
    expect(spanishLines('The table `peticiones` and "para la ducha".')).toEqual([]);
    expect(spanishLines('Text\n```bash\npnpm build   # exporta la web\n```\nMore text')).toEqual([]);
    expect(spanishLines('Use the console and a parallel paragraph.')).toEqual([]);
  });

  it('ignores factory-parsed Estado: lines but still flags Estado inside prose', () => {
    expect(spanishLines('Estado: aceptado el 2026-12-04 (entrega 19265f1eec, PR 34)')).toEqual([]);
    expect(spanishLines('- Estado: aceptado el 2026-12-04 (entrega 19265f1eec, PR 34)')).toEqual([]);
    expect(spanishLines('The Estado is set por the factory.')).toHaveLength(1);
    expect(spanishLines('Note: Estado: se guarda para el ADR')).toHaveLength(1);
  });
});

describe('docs in English', () => {
  for (const file of ENGLISH_DOCS) {
    it(`${file} is in English`, () => {
      expect(existsSync(new URL(`../${file}`, import.meta.url)), `${file} exists`).toBe(true);
      expect(spanishLines(read(file))).toEqual([]);
    });
  }

  it('brain/design-brief.md keeps the "Estado: aprobado" marker the factory reads', () => {
    expect(read('brain/design-brief.md')).toMatch(/^Estado: aprobado$/m);
  });

  it('docs/PRD.md keeps the `## Cambios` heading that sf prd-check reads', () => {
    expect(read('docs/PRD.md')).toMatch(/^## Cambios$/m);
  });
});
