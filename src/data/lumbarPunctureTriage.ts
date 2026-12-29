import algorithmJson from './lumbarPunctureTriage.json';

export const LUMBAR_PUNCTURE_TRIAGE_ID = 'lumbar-puncture-triage';
export const LUMBAR_PUNCTURE_TRIAGE_ROUTE = `/assessment/${LUMBAR_PUNCTURE_TRIAGE_ID}`;
export const LUMBAR_PUNCTURE_TRIAGE_ANCHOR = 'lumbar-puncture-triage';

export interface LumbarPunctureTriageAlgorithm {
  title: string;
  source: string;
  entry_condition: {
    psychiatric_syndrome: boolean;
    presentations: string[];
  };
  evaluation_order: Array<'tier_a' | 'tier_b' | 'tier_c' | 'tier_d'>;
  decision_rule: string;
  tiers: {
    tier_a: {
      question: string;
      operator: 'any';
      criteria: string[];
      yes: { disposition: string; timing: string };
      no: 'tier_b';
    };
    tier_b: {
      question: string;
      operator: 'any';
      criteria: string[];
      immune_clues_in_blood_examples: string[];
      additional_instructions_from_figure: string[];
      yes: { disposition: string; timing: string };
      no: 'tier_c';
    };
    tier_c: {
      question: string;
      operator: 'any';
      criteria: Array<{ clinical_scenario: string; targeted_testing: string }>;
      yes: { disposition: string; purpose: string };
      no: 'tier_d';
    };
    tier_d: {
      question: string;
      criteria: string[];
      yes: { disposition: string };
      no: { disposition: string; next_steps: string[] };
    };
  };
}

/** Source of truth: the checked-in JSON transcribed from the supplied flowchart. */
export const LUMBAR_PUNCTURE_TRIAGE = algorithmJson as LumbarPunctureTriageAlgorithm;

export const IMMUNE_CLUES_CRITERION = 'Immune clues in blood';

export const COPY_TITLE = 'Lumbar Puncture Triage in Psychiatric Syndromes';

export const DISPOSITION_LABELS = {
  tier_a: 'Tier A — Timing-sensitive lumbar puncture',
  tier_b: 'Tier B — Conditional lumbar puncture',
  tier_c: 'Tier C — Selective lumbar puncture',
  tier_d: 'Tier D — Lumbar puncture not routinely indicated',
  atypical: 'Atypical or uncertain course',
} as const;
