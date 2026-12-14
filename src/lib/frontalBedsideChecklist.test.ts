import { describe, expect, it } from 'vitest';
import { FRONTAL_BEDSIDE_CHECKLIST, FRONTAL_FAB } from '@/data/frontalBedsideChecklist';
import { sanitizeCopyText } from '@/lib/copyResults';
import {
  TOTAL_FINDINGS,
  buildChecklistReport,
  buildFabReportLines,
  buildReportWithFab,
  countSelected,
  fabAssessedCount,
  fabTotal,
  formatFabTotal,
  generateClinicalImpression,
  groupSelectedByDomain,
} from './frontalBedsideChecklist';

const domains = FRONTAL_BEDSIDE_CHECKLIST.domains;
const find = (name: string) => {
  const f = domains.flatMap((d) => d.findings).find((x) => x.name === name);
  if (!f) throw new Error(`missing ${name}`);
  return f.id;
};
const sel = (...names: string[]) => new Set(names.map(find));

describe('frontal bedside checklist data', () => {
  it('has 11 domains with the expected finding counts (76 total)', () => {
    expect(domains).toHaveLength(11);
    expect(domains.map((d) => d.findings.length)).toEqual([11, 12, 5, 10, 5, 10, 8, 5, 3, 3, 4]);
    expect(TOTAL_FINDINGS).toBe(76);
    expect(domains.map((d) => d.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  });

  it('uses unique ids', () => {
    const ids = domains.flatMap((d) => [d.id, ...d.findings.map((f) => f.id)]);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('keeps the author wording verbatim', () => {
    const names = domains.flatMap((d) => d.findings.map((f) => f.name));
    expect(names).toContain('Broca’s aphasia');
    expect(names).toContain('Paratonia (Gegenhalten)');
    expect(names).toContain('Fecal incontinence');
    expect(domains[0].name).toBe('Behaviour and motivation');
    expect(domains[0].subtitle).toBe('Orbitofrontal and medial frontal circuits');
    expect(domains[3].subtitle).toBe('Dominant frontal language networks and right frontal prosodic networks');
    expect(FRONTAL_BEDSIDE_CHECKLIST.title).toBe('Practical Bedside Frontal Lobe Examination Checklist');
  });

  it('defines the six FAB items', () => {
    expect(FRONTAL_FAB.title).toBe('Frontal Assessment Battery (FAB)');
    expect(FRONTAL_FAB.subtitle).toBe('An additional standardized quantitative assessment of frontal executive dysfunction.');
    expect(FRONTAL_FAB.items.map((i) => `${i.number}. ${i.domain} / ${i.test}`)).toEqual([
      '1. Conceptualization / Similarities',
      '2. Mental flexibility / Lexical fluency',
      '3. Motor programming / Luria fist-edge-palm sequence',
      '4. Sensitivity to interference / Conflicting instructions',
      '5. Inhibitory control / Go/No-Go test',
      '6. Environmental autonomy / Prehension behaviour',
    ]);
  });
});

describe('selection helpers', () => {
  it('counts and groups by domain in domain then list order', () => {
    const s = sel('Mutism', 'Apathy', 'Moria', 'Anosmia');
    expect(countSelected(s)).toBe(4);
    const g = groupSelectedByDomain(s);
    expect(g.map((x) => x.domain.name)).toEqual(['Behaviour and motivation', 'Speech and language', 'Olfactory dysfunction']);
    expect(g[0].findings.map((f) => f.name)).toEqual(['Apathy', 'Moria']);
  });

  it('ignores unknown ids', () => {
    expect(countSelected(new Set(['nope']))).toBe(0);
  });
});

describe('buildChecklistReport', () => {
  it('is just the title and a zero total when empty', () => {
    expect(buildChecklistReport(new Set())).toBe(
      'Practical Bedside Frontal Lobe Examination Checklist\nTotal/score: 0 positive findings',
    );
  });

  it('uses the singular for one finding', () => {
    expect(buildChecklistReport(sel('Apathy'))).toBe(
      'Practical Bedside Frontal Lobe Examination Checklist\nBehaviour and motivation: Apathy\nTotal/score: 1 positive finding',
    );
  });

  it('lists domains in order with trimmed observations', () => {
    const s = sel('Anosmia', 'Moria', 'Apathy', 'Broca’s aphasia');
    expect(buildChecklistReport(s, '  Left sided weakness \n\n noted  ')).toBe(
      [
        'Practical Bedside Frontal Lobe Examination Checklist',
        'Behaviour and motivation: Apathy, Moria',
        'Speech and language: Broca’s aphasia',
        'Olfactory dysfunction: Anosmia',
        'Total/score: 4 positive findings',
        'Additional observations: Left sided weakness noted',
      ].join('\n'),
    );
  });

  it('omits whitespace-only observations', () => {
    expect(buildChecklistReport(new Set(), '  \n ')).not.toContain('Additional observations');
  });

  it('survives the shared clipboard sanitizer unchanged for every finding', () => {
    const all = new Set(domains.flatMap((d) => d.findings.map((f) => f.id)));
    const report = buildReportWithFab(all, 'Some note', { 1: 3, 2: 2, 3: 1, 4: 0, 5: 2, 6: 3 });
    expect(sanitizeCopyText(report)).toBe(report);
  });
});

describe('generateClinicalImpression', () => {
  it('returns empty text when nothing is selected', () => {
    expect(generateClinicalImpression(new Set())).toBe('');
  });

  it('emits one count line per domain with positives, verbatim names', () => {
    const s = sel('Apathy', 'Abulia', 'Paratonia (Gegenhalten)', 'Spasticity', 'Hyperreflexia');
    expect(generateClinicalImpression(s)).toBe(
      [
        'Behaviour and motivation (Orbitofrontal and medial frontal circuits): 2/11 positive',
        'Motor signs (Primary motor, premotor and supplementary motor areas): 3/10 positive',
      ].join('\n'),
    );
  });
});

describe('FAB helpers', () => {
  it('shows an en dash until scored, then the sum', () => {
    expect(formatFabTotal({})).toBe('– / 18');
    expect(formatFabTotal({ 1: 0 })).toBe('0 / 18');
    expect(formatFabTotal({ 1: 2, 2: 3 })).toBe('5 / 18');
    expect(fabAssessedCount({ 1: 2, 2: 3 })).toBe(2);
    expect(fabTotal({ 1: 3, 2: 3, 3: 3, 4: 3, 5: 3, 6: 3 })).toBe(18);
  });

  it('ignores out-of-range scores', () => {
    expect(fabAssessedCount({ 1: 7, 2: -1 })).toBe(0);
  });

  it('builds no FAB block when nothing is scored', () => {
    expect(buildFabReportLines({})).toEqual([]);
    expect(buildReportWithFab(new Set(), '', {})).toBe(buildChecklistReport(new Set(), ''));
  });

  it('appends the FAB block with test labels and a total over 18', () => {
    expect(buildReportWithFab(sel('Apathy'), '', { 1: 2, 2: 3, 3: 1, 4: 0, 5: 2, 6: 3 })).toBe(
      [
        'Practical Bedside Frontal Lobe Examination Checklist',
        'Behaviour and motivation: Apathy',
        'Total/score: 1 positive finding',
        'Frontal Assessment Battery (FAB)',
        'Similarities: 2',
        'Lexical fluency: 3',
        'Luria fist-edge-palm sequence: 1',
        'Conflicting instructions: 0',
        'Go/No-Go test: 2',
        'Prehension behaviour: 3',
        'Total/score: 11/18',
      ].join('\n'),
    );
  });

  it('reports a partial FAB with only scored items and the running sum', () => {
    expect(buildFabReportLines({ 5: 1 })).toEqual([
      'Frontal Assessment Battery (FAB)',
      'Go/No-Go test: 1',
      'Total/score: 1/18',
    ]);
  });
});
