import {
  FRONTAL_BEDSIDE_CHECKLIST,
  FRONTAL_FAB,
  type FrontalChecklistDomain,
} from '@/data/frontalBedsideChecklist';

/**
 * Pure logic for the Practical Bedside Frontal Lobe Examination Checklist and
 * the inline FAB card. Nothing here touches React, the network or the clipboard.
 */

export type SelectedFindings = ReadonlySet<string>;
/** FAB item number (1-6) -> score (0-3). Unscored items are absent. */
export type FabScores = Readonly<Record<number, number>>;

export interface DomainGroup {
  domain: FrontalChecklistDomain;
  findings: FrontalChecklistDomain['findings'];
}

export const FRONTAL_DOMAINS = FRONTAL_BEDSIDE_CHECKLIST.domains;

export const TOTAL_FINDINGS = FRONTAL_DOMAINS.reduce((n, d) => n + d.findings.length, 0);

/** Number of selected findings that exist in the checklist. */
export function countSelected(selected: SelectedFindings): number {
  return FRONTAL_DOMAINS.reduce((n, d) => n + countSelectedInDomain(d, selected), 0);
}

export function countSelectedInDomain(domain: FrontalChecklistDomain, selected: SelectedFindings): number {
  return domain.findings.filter((f) => selected.has(f.id)).length;
}

/** Selected findings grouped by domain, in domain order then list order. Domains with none are omitted. */
export function groupSelectedByDomain(selected: SelectedFindings): DomainGroup[] {
  return FRONTAL_DOMAINS.map((domain) => ({
    domain,
    findings: domain.findings.filter((f) => selected.has(f.id)),
  })).filter((g) => g.findings.length > 0);
}

/** Observations as a single trimmed line (line breaks would otherwise add lines to the copied report). */
function normaliseObservations(observations: string): string {
  return observations.trim().replace(/\s*[\r\n]+\s*/g, ' ');
}

/**
 * Plain-text checklist report:
 *   Practical Bedside Frontal Lobe Examination Checklist
 *   <Domain name>: <finding>, <finding>
 *   Total/score: <n> positive findings
 *   Additional observations: <text>      (only when non-empty)
 */
export function buildChecklistReport(selected: SelectedFindings, observations = ''): string {
  const lines: string[] = [FRONTAL_BEDSIDE_CHECKLIST.title];
  for (const { domain, findings } of groupSelectedByDomain(selected)) {
    lines.push(`${domain.name}: ${findings.map((f) => f.name).join(', ')}`);
  }
  const n = countSelected(selected);
  lines.push(`Total/score: ${n} positive ${n === 1 ? 'finding' : 'findings'}`);
  const obs = normaliseObservations(observations);
  if (obs) lines.push(`Additional observations: ${obs}`);
  return lines.join('\n');
}

/**
 * Deterministic, local "Generate clinical impression" text. No AI, no network
 * and no localisation statements: for every domain with at least one positive
 * finding it emits exactly one line
 *   <Domain name> (<Domain subtitle>): <n>/<total> positive
 * using the author's domain names and anatomical-network lines verbatim.
 * Returns '' when nothing is selected.
 */
export function generateClinicalImpression(selected: SelectedFindings): string {
  return groupSelectedByDomain(selected)
    .map(({ domain, findings }) => `${domain.name} (${domain.subtitle}): ${findings.length}/${domain.findings.length} positive`)
    .join('\n');
}

/** Number of FAB items with a valid score. */
export function fabAssessedCount(scores: FabScores): number {
  return FRONTAL_FAB.items.filter((item) => isFabScore(scores[item.number])).length;
}

export function fabTotal(scores: FabScores): number {
  return FRONTAL_FAB.items.reduce((sum, item) => {
    const s = scores[item.number];
    return sum + (isFabScore(s) ? s : 0);
  }, 0);
}

/** "– / 18" until any item is scored, then "<sum> / 18". */
export function formatFabTotal(scores: FabScores): string {
  const max = FRONTAL_FAB.maxScore;
  return fabAssessedCount(scores) === 0 ? `– / ${max}` : `${fabTotal(scores)} / ${max}`;
}

/** FAB block for the report; empty when no item is scored. */
export function buildFabReportLines(scores: FabScores): string[] {
  if (fabAssessedCount(scores) === 0) return [];
  const lines: string[] = [FRONTAL_FAB.title];
  for (const item of FRONTAL_FAB.items) {
    const s = scores[item.number];
    if (isFabScore(s)) lines.push(`${item.test}: ${s}`);
  }
  lines.push(`Total/score: ${fabTotal(scores)}/${FRONTAL_FAB.maxScore}`);
  return lines;
}

/** Full checklist report followed by the FAB block (omitted when no FAB item is scored). */
export function buildReportWithFab(selected: SelectedFindings, observations: string, scores: FabScores): string {
  return [buildChecklistReport(selected, observations), ...buildFabReportLines(scores)].join('\n');
}

function isFabScore(value: unknown): value is number {
  return typeof value === 'number' && (FRONTAL_FAB.scoreOptions as readonly number[]).includes(value);
}
