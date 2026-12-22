export const FRONTAL_LOBE_SYNDROMES_ID = 'frontal-lobe-syndromes';
export const FRONTAL_LOBE_FUNCTION_TESTS_ID = 'frontal-lobe-function-tests';
export const FRONTAL_BEDSIDE_CHECKLIST_ID = 'frontal-bedside-checklist';
export const FRONTAL_FAB_ID = 'frontal-fab';

export const FRONTAL_ANCHOR_IDS = [
  FRONTAL_LOBE_SYNDROMES_ID,
  FRONTAL_LOBE_FUNCTION_TESTS_ID,
  FRONTAL_BEDSIDE_CHECKLIST_ID,
  FRONTAL_FAB_ID,
] as const;

export const FRONTAL_LOBE_ROUTE = '/assessment/frontalLobe';

/** Returns the frontal anchor id matching a URL hash (e.g. "#frontal-fab"), if any. */
export function frontalAnchorFromHash(hash: string): (typeof FRONTAL_ANCHOR_IDS)[number] | undefined {
  return FRONTAL_ANCHOR_IDS.find((id) => hash === `#${id}`);
}
