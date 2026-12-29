import {
  COPY_TITLE,
  DISPOSITION_LABELS,
  IMMUNE_CLUES_CRITERION,
  LUMBAR_PUNCTURE_TRIAGE,
  type LumbarPunctureTriageAlgorithm,
} from '@/data/lumbarPunctureTriage';

export type TierDAnswer = 'yes' | 'no' | null;

export interface LumbarPunctureTriageAnswers {
  presentations: string[];
  tierA: string[];
  tierB: string[];
  immuneClues: string[];
  tierC: string[];
  tierD: TierDAnswer;
}

export type DispositionKey = keyof typeof DISPOSITION_LABELS;

export interface LumbarPunctureTriageResult {
  complete: boolean;
  tierAYes: boolean;
  tierBYes: boolean;
  tierCYes: boolean;
  dispositionKey: DispositionKey | null;
  disposition: string | null;
  detail: string | null;
  nextSteps: string[];
}

const ALGORITHM: LumbarPunctureTriageAlgorithm = LUMBAR_PUNCTURE_TRIAGE;

export function emptyAnswers(): LumbarPunctureTriageAnswers {
  return {
    presentations: [],
    tierA: [],
    tierB: [],
    immuneClues: [],
    tierC: [],
    tierD: null,
  };
}

function uniquePreserveOrder(values: string[], allowed: readonly string[]): string[] {
  const allowedSet = new Set(allowed);
  const seen = new Set<string>();
  const out: string[] = [];
  for (const value of values) {
    if (!allowedSet.has(value) || seen.has(value)) continue;
    seen.add(value);
    out.push(value);
  }
  return out;
}

export function normalizeAnswers(answers: LumbarPunctureTriageAnswers): LumbarPunctureTriageAnswers {
  const presentations = uniquePreserveOrder(answers.presentations, ALGORITHM.entry_condition.presentations);
  const tierA = uniquePreserveOrder(answers.tierA, ALGORITHM.tiers.tier_a.criteria);
  const immuneClues = uniquePreserveOrder(
    answers.immuneClues,
    ALGORITHM.tiers.tier_b.immune_clues_in_blood_examples,
  );
  const tierBRaw = uniquePreserveOrder(answers.tierB, ALGORITHM.tiers.tier_b.criteria);
  const tierB =
    immuneClues.length > 0 && !tierBRaw.includes(IMMUNE_CLUES_CRITERION)
      ? uniquePreserveOrder([...tierBRaw, IMMUNE_CLUES_CRITERION], ALGORITHM.tiers.tier_b.criteria)
      : tierBRaw;
  const tierC = uniquePreserveOrder(
    answers.tierC,
    ALGORITHM.tiers.tier_c.criteria.map((c) => c.clinical_scenario),
  );
  const tierD = answers.tierD === 'yes' || answers.tierD === 'no' ? answers.tierD : null;
  return { presentations, tierA, tierB, immuneClues, tierC, tierD };
}

export function evaluateLumbarPunctureTriage(
  raw: LumbarPunctureTriageAnswers,
): LumbarPunctureTriageResult {
  const answers = normalizeAnswers(raw);
  const tierAYes = answers.tierA.length > 0;
  const tierBYes = answers.tierB.length > 0;
  const tierCYes = answers.tierC.length > 0;

  if (tierAYes) {
    return {
      complete: true,
      tierAYes,
      tierBYes,
      tierCYes,
      dispositionKey: 'tier_a',
      disposition: DISPOSITION_LABELS.tier_a,
      detail: ALGORITHM.tiers.tier_a.yes.timing,
      nextSteps: [],
    };
  }
  if (tierBYes) {
    return {
      complete: true,
      tierAYes,
      tierBYes,
      tierCYes,
      dispositionKey: 'tier_b',
      disposition: DISPOSITION_LABELS.tier_b,
      detail: ALGORITHM.tiers.tier_b.yes.timing,
      nextSteps: [],
    };
  }
  if (tierCYes) {
    return {
      complete: true,
      tierAYes,
      tierBYes,
      tierCYes,
      dispositionKey: 'tier_c',
      disposition: DISPOSITION_LABELS.tier_c,
      detail: ALGORITHM.tiers.tier_c.yes.purpose,
      nextSteps: [],
    };
  }
  if (answers.tierD === 'yes') {
    return {
      complete: true,
      tierAYes,
      tierBYes,
      tierCYes,
      dispositionKey: 'tier_d',
      disposition: DISPOSITION_LABELS.tier_d,
      detail: ALGORITHM.tiers.tier_d.criteria[0] ?? null,
      nextSteps: [],
    };
  }
  if (answers.tierD === 'no') {
    return {
      complete: true,
      tierAYes,
      tierBYes,
      tierCYes,
      dispositionKey: 'atypical',
      disposition: DISPOSITION_LABELS.atypical,
      detail: ALGORITHM.tiers.tier_d.no.next_steps.join('; '),
      nextSteps: [...ALGORITHM.tiers.tier_d.no.next_steps],
    };
  }
  return {
    complete: false,
    tierAYes,
    tierBYes,
    tierCYes,
    dispositionKey: null,
    disposition: null,
    detail: null,
    nextSteps: [],
  };
}

function titleCasePresentation(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/** Plain-text copy: title, answered fields only, interpretation category. */
export function formatLumbarPunctureTriageCopy(raw: LumbarPunctureTriageAnswers): string {
  const answers = normalizeAnswers(raw);
  const result = evaluateLumbarPunctureTriage(answers);
  const lines: string[] = [COPY_TITLE];

  if (answers.presentations.length > 0) {
    lines.push(`Presentation: ${answers.presentations.map(titleCasePresentation).join(', ')}`);
  }
  for (const criterion of answers.tierA) {
    lines.push(`${criterion}: Yes`);
  }
  for (const criterion of answers.tierB) {
    lines.push(`${criterion}: Yes`);
  }
  for (const clue of answers.immuneClues) {
    lines.push(`${clue}: Yes`);
  }
  for (const scenario of answers.tierC) {
    const match = ALGORITHM.tiers.tier_c.criteria.find((c) => c.clinical_scenario === scenario);
    lines.push(`${scenario}: Yes`);
    if (match) lines.push(`Targeted testing: ${match.targeted_testing}`);
  }
  if (!result.tierAYes && !result.tierBYes && !result.tierCYes && answers.tierD) {
    lines.push(`${ALGORITHM.tiers.tier_d.question}: ${answers.tierD === 'yes' ? 'Yes' : 'No'}`);
    if (answers.tierD === 'yes') {
      lines.push(`${ALGORITHM.tiers.tier_d.criteria[0]}: Yes`);
    }
    if (answers.tierD === 'no') {
      for (const step of ALGORITHM.tiers.tier_d.no.next_steps) {
        lines.push(`${step}: Yes`);
      }
    }
  }
  if (result.disposition) {
    lines.push(`Interpretation: ${result.disposition}`);
  }
  return lines.join('\n');
}

export const FLOWCHART_TRANSCRIPTION = [
  'Psychiatric syndrome (acute, subacute, severe, chronic, or treatment-resistant).',
  'Tier A. At least one red flag? Criteria: Catatonia or new motor symptoms; New-onset seizures or status epilepticus; Altered consciousness or delirium; Autonomic instability; Rapid or progressive cognitive decline; Focal neurological signs; Febrile prodrome close to onset; Tumour or paraneoplastic context; Visual hallucinations; Other red flags.',
  'If yes: Tier A Timing-sensitive lumbar puncture (as soon as possible or within a week). If no: proceed to Tier B.',
  'Tier B. Any tier B criterion? Criteria: Abnormal or borderline MRI, EEG, or brain FDG-PET; Clinically relevant serum neural antibodies (neural autoantibodies); Immune clues in blood (anti-nuclear antibody, extractable nuclear antigen, anti-phospholipid antibody, anti-TPO, anti-TG or anti-TSH, or anti-neutrophil cytoplasmic antibody); High-risk context (tumour, recent viral encephalitis, immune-checkpoint inhibitors); Neurological features during the course of neuroimmune psychiatric syndrome.',
  'Figure notes: Consider brain FDG-PET if MRI or EEG does not reveal abnormal findings. For specified exceptions, follow tier A.',
  'If yes: Tier B Conditional lumbar puncture (within weeks). If no: proceed to Tier C.',
  'Tier C. Specific CSF question? Progressive cognitive syndrome: targeted neurodegeneration panel. Suspected CNS autoimmune, infectious, neoplastic, or neurodegenerative disease: targeted diagnostic panel (including Borrelia burgdorferi or syphilis if suspected).',
  'If yes: Tier C Selective lumbar puncture (answer specific clinical question). If no: proceed to Tier D.',
  'Tier D. A typical primary psychiatric course? Stable course plus good treatment response and remission of symptoms.',
  'If yes: Tier D Lumbar puncture not routinely indicated. If no: Atypical or uncertain course: reassess tier B or tier C or seek specialist multidisciplinary team review.',
].join(' ');
