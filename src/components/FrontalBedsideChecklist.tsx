import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { copyResultsToClipboard } from '@/lib/copyResults';
import { cn } from '@/lib/utils';
import { FRONTAL_BEDSIDE_CHECKLIST as CHECKLIST, FRONTAL_FAB as FAB } from '@/data/frontalBedsideChecklist';
import {
  buildChecklistReport,
  buildReportWithFab,
  countSelected,
  countSelectedInDomain,
  fabAssessedCount,
  formatFabTotal,
  generateClinicalImpression,
  groupSelectedByDomain,
  type FabScores,
} from '@/lib/frontalBedsideChecklist';

export const FRONTAL_BEDSIDE_CHECKLIST_ID = 'frontal-bedside-checklist';
export const FRONTAL_FAB_ID = 'frontal-fab';

type CopiedTarget = 'clinical' | 'fab' | null;

/**
 * Frontal tab content: Dr Boby Varkey's Practical Bedside Frontal Lobe
 * Examination Checklist plus a quick-entry Frontal Assessment Battery card.
 * State is local; both cards share it so "Copy report with FAB" can include
 * the checklist report.
 */
export function FrontalBedsideChecklist() {
  const [selected, setSelected] = useState<ReadonlySet<string>>(() => new Set());
  const [observations, setObservations] = useState('');
  const [showExplanations, setShowExplanations] = useState(true);
  const [fabScores, setFabScores] = useState<FabScores>({});
  const [copied, setCopied] = useState<CopiedTarget>(null);
  const copiedTimer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(copiedTimer.current), []);

  const total = countSelected(selected);
  const grouped = useMemo(() => groupSelectedByDomain(selected), [selected]);

  const toggleFinding = (id: string, checked: boolean) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });

  const setFabScore = (item: number, score: number) =>
    setFabScores((prev) => {
      const next = { ...prev };
      if (prev[item] === score) delete next[item];
      else next[item] = score;
      return next;
    });

  const copy = async (target: Exclude<CopiedTarget, null>, text: string) => {
    try {
      await copyResultsToClipboard(text);
      setCopied(target);
      clearTimeout(copiedTimer.current);
      copiedTimer.current = setTimeout(() => setCopied(null), 2000);
    } catch {
      // Clipboard unavailable: leave the button unchanged.
    }
  };

  const generateImpression = () => {
    // Local and deterministic; does nothing when no finding is selected.
    const impression = generateClinicalImpression(selected);
    if (impression) setObservations(impression);
  };

  // Reset clears findings and observations; the explanations toggle is kept.
  const reset = () => {
    setSelected(new Set());
    setObservations('');
  };

  const copyIcon = (target: Exclude<CopiedTarget, null>) =>
    copied === target ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />;

  return (
    <div className="space-y-6">
      <section
        id={FRONTAL_BEDSIDE_CHECKLIST_ID}
        aria-labelledby={`${FRONTAL_BEDSIDE_CHECKLIST_ID}-title`}
        className="scroll-mt-20 rounded-lg border bg-card text-card-foreground"
      >
        <div className="space-y-2 border-b p-4">
          <h3 id={`${FRONTAL_BEDSIDE_CHECKLIST_ID}-title`} className="text-xl font-semibold break-words">
            {CHECKLIST.title}
          </h3>
          <p className="text-sm text-muted-foreground">{CHECKLIST.intro}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4">
          <div>
            <p className="text-sm font-medium">{CHECKLIST.assessmentLabel}</p>
            <div className="mt-1 flex items-baseline gap-2">
              <span
                data-testid="frontal-positive-count"
                aria-live="polite"
                className="text-4xl font-semibold tabular-nums"
              >
                {total}
              </span>
              <span className="text-sm text-muted-foreground">{CHECKLIST.counterLabel}</span>
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            className="min-h-[44px]"
            onClick={() => setShowExplanations((v) => !v)}
          >
            {showExplanations ? CHECKLIST.hideExplanationsLabel : CHECKLIST.showExplanationsLabel}
          </Button>
        </div>

        <div className="divide-y">
          {CHECKLIST.domains.map((domain) => {
            const headingId = `${FRONTAL_BEDSIDE_CHECKLIST_ID}-${domain.id}`;
            return (
              <div key={domain.id} role="group" aria-labelledby={headingId} className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h4 id={headingId} className="font-semibold break-words">
                      {domain.number}. {domain.name}
                    </h4>
                    <p className="text-sm text-muted-foreground break-words">{domain.subtitle}</p>
                  </div>
                  <span className="shrink-0 text-sm tabular-nums text-muted-foreground">
                    {countSelectedInDomain(domain, selected)}/{domain.findings.length}
                  </span>
                </div>
                <ul className="mt-2">
                  {domain.findings.map((finding) => {
                    const checked = selected.has(finding.id);
                    const checkboxId = `${FRONTAL_BEDSIDE_CHECKLIST_ID}-cb-${finding.id}`;
                    return (
                      <li key={finding.id}>
                        <label
                          htmlFor={checkboxId}
                          className={cn(
                            'flex min-h-[44px] cursor-pointer items-start gap-3 rounded-md px-2 py-2.5 hover:bg-muted/60',
                            checked && 'bg-muted/60',
                          )}
                        >
                          <Checkbox
                            id={checkboxId}
                            checked={checked}
                            onCheckedChange={(value) => toggleFinding(finding.id, value === true)}
                            aria-labelledby={`${checkboxId}-name`}
                            aria-describedby={showExplanations ? `${checkboxId}-desc` : undefined}
                            className="mt-0.5 h-5 w-5"
                          />
                          <span className="min-w-0">
                            <span id={`${checkboxId}-name`} className="block text-sm font-medium break-words">
                              {finding.name}
                            </span>
                            {showExplanations && (
                              <span id={`${checkboxId}-desc`} className="block text-sm text-muted-foreground break-words">
                                {finding.description}
                              </span>
                            )}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="space-y-2 border-t p-4">
          <Label htmlFor={`${FRONTAL_BEDSIDE_CHECKLIST_ID}-observations`}>{CHECKLIST.observationsLabel}</Label>
          <Textarea
            id={`${FRONTAL_BEDSIDE_CHECKLIST_ID}-observations`}
            value={observations}
            onChange={(e) => setObservations(e.target.value)}
            className="min-h-[96px] text-base sm:text-sm"
          />
        </div>

        <div className="space-y-3 border-t p-4">
          <section aria-labelledby={`${FRONTAL_BEDSIDE_CHECKLIST_ID}-summary`}>
            <h4 id={`${FRONTAL_BEDSIDE_CHECKLIST_ID}-summary`} className="font-semibold">
              {CHECKLIST.summaryHeading}
            </h4>
            {grouped.length === 0 ? (
              <p className="mt-2 text-sm text-muted-foreground">{CHECKLIST.emptySummary}</p>
            ) : (
              <div className="mt-2 space-y-3">
                {grouped.map(({ domain, findings }) => (
                  <div key={domain.id}>
                    <p className="text-sm font-medium break-words">{domain.name}</p>
                    <ul className="list-disc pl-5 text-sm text-muted-foreground">
                      {findings.map((f) => (
                        <li key={f.id} className="break-words">{f.name}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </section>

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              className="min-h-[44px] gap-2"
              onClick={() => copy('clinical', buildChecklistReport(selected, observations))}
            >
              {copyIcon('clinical')}
              {copied === 'clinical' ? 'Copied' : CHECKLIST.copyLabel}
            </Button>
            <Button type="button" variant="outline" className="min-h-[44px]" onClick={generateImpression}>
              {CHECKLIST.generateLabel}
            </Button>
            <Button type="button" variant="ghost" className="min-h-[44px]" onClick={reset}>
              {CHECKLIST.resetLabel}
            </Button>
          </div>
        </div>
      </section>

      <section
        id={FRONTAL_FAB_ID}
        aria-labelledby={`${FRONTAL_FAB_ID}-title`}
        className="scroll-mt-20 rounded-lg border bg-card text-card-foreground"
      >
        <div className="space-y-2 border-b p-4">
          <h3 id={`${FRONTAL_FAB_ID}-title`} className="text-xl font-semibold break-words">
            {FAB.title}
          </h3>
          <p className="text-sm text-muted-foreground">{FAB.subtitle}</p>
        </div>

        <div className="border-b p-4">
          <p className="text-sm font-medium">{FAB.totalLabel}</p>
          <p data-testid="frontal-fab-total" aria-live="polite" className="text-3xl font-semibold tabular-nums">
            {formatFabTotal(fabScores)}
          </p>
          <p className="text-sm text-muted-foreground">{fabAssessedCount(fabScores)}/{FAB.items.length} assessed</p>
        </div>

        <div className="divide-y">
          {FAB.items.map((item) => {
            const titleId = `${FRONTAL_FAB_ID}-item-${item.number}`;
            return (
              <div key={item.number} className="p-4">
                <h4 id={titleId} className="font-semibold break-words">
                  {item.number}. {item.domain}
                </h4>
                <p className="text-sm text-muted-foreground break-words">{item.test}</p>
                <div role="radiogroup" aria-labelledby={titleId} className="mt-3 grid grid-cols-4 gap-2">
                  {FAB.scoreOptions.map((score) => {
                    const active = fabScores[item.number] === score;
                    return (
                      <Button
                        key={score}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        variant={active ? 'default' : 'outline'}
                        className="min-h-[44px] min-w-0 tabular-nums"
                        onClick={() => setFabScore(item.number, score)}
                      >
                        {score}
                      </Button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-2 border-t p-4">
          <Button
            type="button"
            variant="outline"
            className="min-h-[44px] gap-2"
            onClick={() => copy('fab', buildReportWithFab(selected, observations, fabScores))}
          >
            {copyIcon('fab')}
            {copied === 'fab' ? 'Copied' : FAB.copyLabel}
          </Button>
          <Button type="button" variant="ghost" className="min-h-[44px]" onClick={() => setFabScores({})}>
            {FAB.resetLabel}
          </Button>
        </div>
      </section>
    </div>
  );
}

export default FrontalBedsideChecklist;
