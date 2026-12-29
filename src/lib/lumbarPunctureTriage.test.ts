import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { LUMBAR_PUNCTURE_TRIAGE } from '@/data/lumbarPunctureTriage';
import {
  emptyAnswers,
  evaluateLumbarPunctureTriage,
  formatLumbarPunctureTriageCopy,
} from '@/lib/lumbarPunctureTriage';

const TIER_A = LUMBAR_PUNCTURE_TRIAGE.tiers.tier_a.criteria[0];
const TIER_B = LUMBAR_PUNCTURE_TRIAGE.tiers.tier_b.criteria[0];
const TIER_C = LUMBAR_PUNCTURE_TRIAGE.tiers.tier_c.criteria[0].clinical_scenario;
const IMMUNE = LUMBAR_PUNCTURE_TRIAGE.tiers.tier_b.immune_clues_in_blood_examples[0];

describe('lumbar puncture triage JSON source', () => {
  it('loads the checked-in algorithm with A to D evaluation order', () => {
    const raw = JSON.parse(
      readFileSync(path.resolve(__dirname, '../data/lumbarPunctureTriage.json'), 'utf8'),
    );
    expect(raw).toEqual(LUMBAR_PUNCTURE_TRIAGE);
    expect(LUMBAR_PUNCTURE_TRIAGE.evaluation_order).toEqual(['tier_a', 'tier_b', 'tier_c', 'tier_d']);
    expect(LUMBAR_PUNCTURE_TRIAGE.tiers.tier_a.criteria).toHaveLength(10);
    expect(LUMBAR_PUNCTURE_TRIAGE.tiers.tier_b.criteria).toHaveLength(5);
    expect(LUMBAR_PUNCTURE_TRIAGE.tiers.tier_c.criteria).toHaveLength(2);
  });
});

describe('lumbar puncture triage image', () => {
  it('keeps the supplied flowchart bytes, hash, size and dimensions', () => {
    const file = path.resolve(__dirname, '../assets/lumbar-puncture-triage.jpg');
    const bytes = readFileSync(file);
    expect(bytes.byteLength).toBe(320381);
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(
      '375a6b401c6a8b5556dbc9045957c0592f8de5745d58d8807cab49b3a5b630eb',
    );
    expect(bytes[0]).toBe(0xff);
    expect(bytes[1]).toBe(0xd8);
  });
});

describe('tier transitions', () => {
  it('returns Tier A when any red flag is checked', () => {
    const result = evaluateLumbarPunctureTriage({ ...emptyAnswers(), tierA: [TIER_A] });
    expect(result.disposition).toBe('Tier A — Timing-sensitive lumbar puncture');
    expect(result.detail).toBe('As soon as possible or within a week');
  });

  it('returns Tier B when Tier A is clear and any Tier B criterion is checked', () => {
    const result = evaluateLumbarPunctureTriage({ ...emptyAnswers(), tierB: [TIER_B] });
    expect(result.disposition).toBe('Tier B — Conditional lumbar puncture');
    expect(result.detail).toBe('Within weeks');
  });

  it('treats a checked immune clue as a Tier B criterion', () => {
    const result = evaluateLumbarPunctureTriage({ ...emptyAnswers(), immuneClues: [IMMUNE] });
    expect(result.tierBYes).toBe(true);
    expect(result.disposition).toBe('Tier B — Conditional lumbar puncture');
  });

  it('returns Tier C when Tiers A and B are clear and a CSF question is checked', () => {
    const result = evaluateLumbarPunctureTriage({ ...emptyAnswers(), tierC: [TIER_C] });
    expect(result.disposition).toBe('Tier C — Selective lumbar puncture');
    expect(result.detail).toBe('Answer the specific clinical question');
  });

  it('returns Tier D when Tiers A to C are clear and the course is typical', () => {
    const result = evaluateLumbarPunctureTriage({ ...emptyAnswers(), tierD: 'yes' });
    expect(result.disposition).toBe('Tier D — Lumbar puncture not routinely indicated');
  });

  it('returns atypical or uncertain course when Tier D is No', () => {
    const result = evaluateLumbarPunctureTriage({ ...emptyAnswers(), tierD: 'no' });
    expect(result.disposition).toBe('Atypical or uncertain course');
    expect(result.nextSteps).toEqual([
      'Reassess tier B',
      'Reassess tier C',
      'Seek specialist multidisciplinary team review',
    ]);
  });

  it('lets the first Yes win when several tiers are checked', () => {
    const allLater = {
      ...emptyAnswers(),
      tierA: [TIER_A],
      tierB: [TIER_B],
      tierC: [TIER_C],
      tierD: 'yes' as const,
    };
    expect(evaluateLumbarPunctureTriage(allLater).disposition).toBe(
      'Tier A — Timing-sensitive lumbar puncture',
    );
    expect(
      evaluateLumbarPunctureTriage({ ...allLater, tierA: [] }).disposition,
    ).toBe('Tier B — Conditional lumbar puncture');
    expect(
      evaluateLumbarPunctureTriage({ ...allLater, tierA: [], tierB: [] }).disposition,
    ).toBe('Tier C — Selective lumbar puncture');
  });

  it('stays incomplete until a tier yields a disposition', () => {
    expect(evaluateLumbarPunctureTriage(emptyAnswers()).complete).toBe(false);
  });
});

describe('plain-text copy format', () => {
  it('copies only answered fields and the disposition, with no blank lines or markup', () => {
    const text = formatLumbarPunctureTriageCopy({
      ...emptyAnswers(),
      presentations: ['acute', 'severe'],
      tierA: ['Catatonia or new motor symptoms'],
      tierB: [TIER_B],
    });
    expect(text).toBe(
      [
        'Lumbar Puncture Triage in Psychiatric Syndromes',
        'Presentation: Acute, Severe',
        'Catatonia or new motor symptoms: Yes',
        `${TIER_B}: Yes`,
        'Interpretation: Tier A — Timing-sensitive lumbar puncture',
      ].join('\n'),
    );
    expect(text).not.toMatch(/[*_#`]/);
    expect(text).not.toMatch(/disclaimer|cognito|https?:|generated|timestamp/i);
    expect(text).not.toMatch(/\n\n/);
    expect(text).not.toMatch(/N\/A/i);
    expect(text.split('\n').at(-1)).toBe('Interpretation: Tier A — Timing-sensitive lumbar puncture');
  });

  it('includes Tier D No next steps and omits unanswered fields', () => {
    const text = formatLumbarPunctureTriageCopy({ ...emptyAnswers(), tierD: 'no' });
    expect(text).toBe(
      [
        'Lumbar Puncture Triage in Psychiatric Syndromes',
        'A typical primary psychiatric course?: No',
        'Reassess tier B: Yes',
        'Reassess tier C: Yes',
        'Seek specialist multidisciplinary team review: Yes',
        'Interpretation: Atypical or uncertain course',
      ].join('\n'),
    );
  });
});
