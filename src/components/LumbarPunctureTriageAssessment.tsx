import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { CopyTextButton } from '@/components/CopyTextButton';
import { LumbarPunctureTriageImage } from '@/components/LumbarPunctureTriageImage';
import {
  IMMUNE_CLUES_CRITERION,
  LUMBAR_PUNCTURE_TRIAGE,
  LUMBAR_PUNCTURE_TRIAGE_ANCHOR,
} from '@/data/lumbarPunctureTriage';
import {
  emptyAnswers,
  evaluateLumbarPunctureTriage,
  formatLumbarPunctureTriageCopy,
  type LumbarPunctureTriageAnswers,
  type TierDAnswer,
} from '@/lib/lumbarPunctureTriage';
import { cn } from '@/lib/utils';

interface Props {
  onBack?: () => void;
}

const ALGORITHM = LUMBAR_PUNCTURE_TRIAGE;

function toggleValue(list: string[], value: string, checked: boolean): string[] {
  if (checked) return list.includes(value) ? list : [...list, value];
  return list.filter((item) => item !== value);
}

function CriterionRow({
  id,
  label,
  checked,
  onCheckedChange,
}: {
  id: string;
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}) {
  return (
    <div className="flex items-start gap-3 py-1.5">
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={(value) => onCheckedChange(value === true)}
        className="mt-0.5"
      />
      <Label htmlFor={id} className="text-sm font-normal leading-snug cursor-pointer">
        {label}
      </Label>
    </div>
  );
}

export function LumbarPunctureTriageAssessment(_props: Props) {
  const { hash } = useLocation();
  const [answers, setAnswers] = useState<LumbarPunctureTriageAnswers>(emptyAnswers);
  const [immuneOpen, setImmuneOpen] = useState(false);

  useEffect(() => {
    if (hash === `#${LUMBAR_PUNCTURE_TRIAGE_ANCHOR}`) {
      document.getElementById(LUMBAR_PUNCTURE_TRIAGE_ANCHOR)?.scrollIntoView?.();
    }
  }, [hash]);

  const result = useMemo(() => evaluateLumbarPunctureTriage(answers), [answers]);
  const copyText = useMemo(() => formatLumbarPunctureTriageCopy(answers), [answers]);
  const earlierTiersClear = !result.tierAYes && !result.tierBYes && !result.tierCYes;

  const setPresentations = (value: string, checked: boolean) =>
    setAnswers((prev) => ({ ...prev, presentations: toggleValue(prev.presentations, value, checked) }));

  const setTierA = (value: string, checked: boolean) =>
    setAnswers((prev) => ({ ...prev, tierA: toggleValue(prev.tierA, value, checked) }));

  const setTierB = (value: string, checked: boolean) =>
    setAnswers((prev) => {
      const tierB = toggleValue(prev.tierB, value, checked);
      const immuneClues =
        value === IMMUNE_CLUES_CRITERION && !checked ? [] : prev.immuneClues;
      return { ...prev, tierB, immuneClues };
    });

  const setImmuneClue = (value: string, checked: boolean) =>
    setAnswers((prev) => {
      const immuneClues = toggleValue(prev.immuneClues, value, checked);
      const tierB =
        immuneClues.length > 0
          ? toggleValue(prev.tierB, IMMUNE_CLUES_CRITERION, true)
          : prev.tierB;
      return { ...prev, immuneClues, tierB };
    });

  const setTierC = (value: string, checked: boolean) =>
    setAnswers((prev) => ({ ...prev, tierC: toggleValue(prev.tierC, value, checked) }));

  const setTierD = (value: TierDAnswer) =>
    setAnswers((prev) => ({ ...prev, tierD: prev.tierD === value ? null : value }));

  return (
    <TooltipProvider>
    <div
      id={LUMBAR_PUNCTURE_TRIAGE_ANCHOR}
      className="min-h-screen bg-background text-foreground p-4 pt-16 md:p-6 md:pt-16 scroll-mt-20"
    >
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="flex items-center justify-end gap-3">
          <Button variant="ghost" size="sm" onClick={() => setAnswers(emptyAnswers())}>
            Reset
          </Button>
        </div>

        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Lumbar Puncture Triage in Psychiatric Syndromes
        </h1>

        <LumbarPunctureTriageImage />

        <section aria-labelledby="lp-presentation" className="space-y-3">
          <h2 id="lp-presentation" className="text-base font-medium">
            Presentation
          </h2>
          <div className="flex flex-wrap gap-2">
            {ALGORITHM.entry_condition.presentations.map((presentation) => {
              const checked = answers.presentations.includes(presentation);
              return (
                <button
                  key={presentation}
                  type="button"
                  aria-pressed={checked}
                  onClick={() => setPresentations(presentation, !checked)}
                  className={cn(
                    'rounded-full border px-3 py-1 text-sm capitalize',
                    checked ? 'bg-foreground text-background border-foreground' : 'bg-background',
                  )}
                >
                  {presentation}
                </button>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="lp-tier-a" className="space-y-2">
          <h2 id="lp-tier-a" className="text-base font-medium">
            Tier A
          </h2>
          <p className="text-sm text-muted-foreground">{ALGORITHM.tiers.tier_a.question}</p>
          <div>
            {ALGORITHM.tiers.tier_a.criteria.map((criterion, index) => (
              <CriterionRow
                key={criterion}
                id={`tier-a-${index}`}
                label={criterion}
                checked={answers.tierA.includes(criterion)}
                onCheckedChange={(checked) => setTierA(criterion, checked)}
              />
            ))}
          </div>
        </section>

        <section aria-labelledby="lp-tier-b" className="space-y-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <h2 id="lp-tier-b" className="text-base font-medium w-fit">
                Tier B
              </h2>
            </TooltipTrigger>
            <TooltipContent className="max-w-xs space-y-1">
              {ALGORITHM.tiers.tier_b.additional_instructions_from_figure.map((note) => (
                <p key={note}>{note}</p>
              ))}
            </TooltipContent>
          </Tooltip>
          <p className="text-sm text-muted-foreground">{ALGORITHM.tiers.tier_b.question}</p>
          <div>
            {ALGORITHM.tiers.tier_b.criteria.map((criterion, index) => {
              if (criterion !== IMMUNE_CLUES_CRITERION) {
                return (
                  <CriterionRow
                    key={criterion}
                    id={`tier-b-${index}`}
                    label={criterion}
                    checked={answers.tierB.includes(criterion)}
                    onCheckedChange={(checked) => setTierB(criterion, checked)}
                  />
                );
              }
              return (
                <div key={criterion}>
                  <div className="flex items-start gap-3 py-1.5">
                    <Checkbox
                      id={`tier-b-${index}`}
                      checked={answers.tierB.includes(criterion)}
                      onCheckedChange={(value) => setTierB(criterion, value === true)}
                      className="mt-0.5"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <Label htmlFor={`tier-b-${index}`} className="text-sm font-normal leading-snug cursor-pointer">
                          {criterion}
                        </Label>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button
                              type="button"
                              className="text-xs text-muted-foreground underline-offset-2 hover:underline"
                              aria-label="Immune clues in blood examples"
                            >
                              Examples
                            </button>
                          </TooltipTrigger>
                          <TooltipContent className="max-w-xs">
                            <ul className="list-disc pl-4 space-y-0.5">
                              {ALGORITHM.tiers.tier_b.immune_clues_in_blood_examples.map((example) => (
                                <li key={example}>{example}</li>
                              ))}
                            </ul>
                          </TooltipContent>
                        </Tooltip>
                      </div>
                      <Collapsible open={immuneOpen} onOpenChange={setImmuneOpen}>
                        <CollapsibleTrigger asChild>
                          <button
                            type="button"
                            className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground"
                          >
                            <ChevronDown className={cn('h-3 w-3 transition-transform', immuneOpen && 'rotate-180')} />
                            Examples
                          </button>
                        </CollapsibleTrigger>
                        <CollapsibleContent className="pt-1">
                          {ALGORITHM.tiers.tier_b.immune_clues_in_blood_examples.map((example, exampleIndex) => (
                            <CriterionRow
                              key={example}
                              id={`immune-${exampleIndex}`}
                              label={example}
                              checked={answers.immuneClues.includes(example)}
                              onCheckedChange={(checked) => setImmuneClue(example, checked)}
                            />
                          ))}
                        </CollapsibleContent>
                      </Collapsible>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="lp-tier-c" className="space-y-2">
          <h2 id="lp-tier-c" className="text-base font-medium">
            Tier C
          </h2>
          <p className="text-sm text-muted-foreground">{ALGORITHM.tiers.tier_c.question}</p>
          <div>
            {ALGORITHM.tiers.tier_c.criteria.map((criterion, index) => (
              <div key={criterion.clinical_scenario} className="py-1.5">
                <CriterionRow
                  id={`tier-c-${index}`}
                  label={criterion.clinical_scenario}
                  checked={answers.tierC.includes(criterion.clinical_scenario)}
                  onCheckedChange={(checked) => setTierC(criterion.clinical_scenario, checked)}
                />
                <p className="ml-7 text-sm text-muted-foreground">{criterion.targeted_testing}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="lp-tier-d" className="space-y-2">
          <h2 id="lp-tier-d" className="text-base font-medium">
            Tier D
          </h2>
          <p className="text-sm text-muted-foreground">{ALGORITHM.tiers.tier_d.question}</p>
          <p className="text-sm">{ALGORITHM.tiers.tier_d.criteria[0]}</p>
          {earlierTiersClear ? (
            <div className="flex gap-2 pt-1">
              <Button
                type="button"
                variant={answers.tierD === 'yes' ? 'default' : 'outline'}
                size="sm"
                aria-pressed={answers.tierD === 'yes'}
                onClick={() => setTierD('yes')}
              >
                Yes
              </Button>
              <Button
                type="button"
                variant={answers.tierD === 'no' ? 'default' : 'outline'}
                size="sm"
                aria-pressed={answers.tierD === 'no'}
                onClick={() => setTierD('no')}
              >
                No
              </Button>
            </div>
          ) : null}
        </section>

        {result.complete && result.disposition ? (
          <section aria-live="polite" className="space-y-2 border-t pt-4">
            <p className="text-base font-medium">{result.disposition}</p>
            {result.nextSteps.length > 0 ? (
              <ul className="text-sm text-muted-foreground list-disc pl-5">
                {result.nextSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            ) : result.detail ? (
              <p className="text-sm text-muted-foreground">{result.detail}</p>
            ) : null}
            <CopyTextButton text={copyText} />
          </section>
        ) : null}

        <p className="text-xs text-muted-foreground">
          Decision support only. This triage does not replace clinical judgement.
        </p>
      </div>
    </div>
    </TooltipProvider>
  );
}

export default LumbarPunctureTriageAssessment;
