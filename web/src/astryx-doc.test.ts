import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// vitest runs from web/: the D0 document is at the repo root.
const DOC = join(process.cwd(), '..', 'docs', 'astryx-componentes.md');

/** Pieces from the PRD (D0) plus breadcrumbs and segmented control (brain/design.md). */
const PIECES = [
  'button',
  'link',
  'card',
  'headline/text',
  'layout/stack',
  'accordion',
  'before/after slider',
  'text field',
  'select',
  'checkbox',
  'file attach',
  'textarea',
  'field error',
  'banner',
  'image',
  'breadcrumbs',
  'segmented control',
];

const PREFIXES = ['Astryx component:', 'composition with primitives:'];

/** Rows of the pieces table: cells of each `| piece | resolution | … |` line. */
function rows(md: string): string[][] {
  return md
    .split('\n')
    .filter((l) => l.trim().startsWith('|'))
    .map((l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
}

describe('docs/astryx-componentes.md (D0)', () => {
  it('exists and pins version 0.7.16 of the three packages', () => {
    expect(existsSync(DOC)).toBe(true);
    const md = readFileSync(DOC, 'utf8');
    expect(md).toContain('0.7.16');
    for (const p of ['@astryxdesign/core', '@astryxdesign/theme-neutral', '@astryxdesign/cli']) expect(md).toContain(p);
  });

  it('has one row per piece and each is resolved with a component or a composition', () => {
    const md = readFileSync(DOC, 'utf8');
    const table = rows(md);
    for (const piece of PIECES) {
      const row = table.find((f) => f[0]?.toLowerCase() === piece);
      expect(row, `missing row for «${piece}»`).toBeDefined();
      const resolution = row![1] ?? '';
      expect(
        PREFIXES.some((p) => resolution.startsWith(p)),
        `«${piece}» does not start with ${PREFIXES.join(' or ')}: ${resolution}`,
      ).toBe(true);
    }
  });

  it('leaves no piece unresolved and registers the compositions', () => {
    const md = readFileSync(DOC, 'utf8');
    expect(md).not.toMatch(/unresolved:/i);
    expect(md).toContain('## Registered compositions');
    for (const c of ['CintaEtiqueta', 'BotonWhatsApp', 'FranjaConfianza']) expect(md).toContain(c);
  });

  it('registers a row for the compositions of the service pages, Hotels and gallery', () => {
    const table = rows(readFileSync(DOC, 'utf8'));
    for (const c of ['PlantillaServicio', 'PasosServicio', 'GaleriaFiltrable']) {
      const row = table.find((f) => f[0] === c);
      expect(row, `missing row for ${c}`).toBeDefined();
      expect(row![1], `${c}: missing file`).toMatch(/web\/src\/ui\/\w+\.tsx/);
      expect(row![2]?.length ?? 0, `${c}: missing Astryx components`).toBeGreaterThan(0);
    }
    const steps = table.find((f) => f[0] === 'PasosServicio')!.join(' ');
    expect(steps).toContain('/hoteles-y-comunidades/');
  });

  it('the GaleriaFiltrable note describes the filter that wraps lines, not one that trims labels', () => {
    const gallery = rows(readFileSync(DOC, 'utf8'))
      .find((f) => f[0] === 'GaleriaFiltrable')!
      .join(' ');
    expect(gallery).not.toMatch(/trims/i);
    expect(gallery).toContain('filtro-galeria');
  });
});
