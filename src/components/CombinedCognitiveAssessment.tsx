import React, { useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { PatientInfoForm } from '@/components/PatientInfoForm';
import { ExportButtons } from './ExportButtons';
import { FabReferenceText } from './FabReferenceText';
import type { ReportData } from '@/utils/reportGenerator';
import {
  Grid3x3, Calculator, AlertTriangle, Info, ExternalLink, Printer,
} from 'lucide-react';

type TestId = 'mmse' | 'moca' | 'miniace' | 'fab';

interface ItemSpec {
  label: string;
  max: number;
}

interface DomainSpec {
  name: string;
  items: Partial<Record<TestId, ItemSpec[]>>;
}

interface TestMeta {
  id: TestId;
  label: string;
  max: number;
  cutoff: string;
  cutoffNote: string;
  cutoffRef: { label: string; url: string };
  scoringRef: { label: string; url: string };
}

/**
 * Shared domain grid ported from the Combined MMSE/MoCA/Mini-ACE/FAB score
 * entry form. Each instrument keeps its own item scores, but items sit in one
 * row per cognitive domain so a single administration pass fills all four
 * totals at once. A blank entry (null) means the corresponding total is
 * incomplete — it is never treated as zero.
 */
const DOMAINS: DomainSpec[] = [
  { name: 'Orientation', items: { mmse: [{ label: 'Time', max: 5 }, { label: 'Place', max: 5 }], moca: [{ label: 'Orientation', max: 6 }], miniace: [{ label: 'Orientation', max: 4 }] } },
  { name: 'Learning', items: { mmse: [{ label: 'Registration', max: 3 }], miniace: [{ label: 'Name/address learning', max: 7 }] } },
  { name: 'Attention', items: { mmse: [{ label: 'Attention/calculation', max: 5 }], moca: [{ label: 'Attention', max: 6 }] } },
  { name: 'Delayed recall', items: { mmse: [{ label: 'Recall', max: 3 }], moca: [{ label: 'Delayed recall', max: 5 }], miniace: [{ label: 'Name/address recall', max: 7 }] } },
  { name: 'Visuospatial', items: { mmse: [{ label: 'Drawing', max: 1 }], moca: [{ label: 'Visuospatial/executive', max: 5 }], miniace: [{ label: 'Clock drawing', max: 5 }] } },
  { name: 'Language', items: { mmse: [{ label: 'Naming', max: 2 }, { label: 'Repetition', max: 1 }, { label: 'Comprehension', max: 3 }, { label: 'Reading', max: 1 }, { label: 'Writing', max: 1 }], moca: [{ label: 'Naming', max: 3 }, { label: 'Language', max: 3 }] } },
  { name: 'Reasoning', items: { moca: [{ label: 'Abstraction', max: 2 }], fab: [{ label: 'Similarities', max: 3 }] } },
  { name: 'Fluency', items: { miniace: [{ label: 'Fluency', max: 7 }], fab: [{ label: 'Lexical fluency', max: 3 }] } },
  { name: 'Motor / control', items: { fab: [{ label: 'Motor series', max: 3 }, { label: 'Conflicting instructions', max: 3 }, { label: 'Go/no-go', max: 3 }, { label: 'Prehension behaviour', max: 3 }] } },
];

const TESTS: TestMeta[] = [
  {
    id: 'mmse', label: 'MMSE', max: 30,
    cutoff: '≤23 /30', cutoffNote: 'Traditional threshold suggesting cognitive impairment.',
    cutoffRef: { label: 'MMSE — Folstein validation', url: 'https://pubmed.ncbi.nlm.nih.gov/8790257/' },
    scoringRef: { label: 'MMSE scoring structure (PAR)', url: 'https://www.parinc.com/products/MMSE' },
  },
  {
    id: 'moca', label: 'MoCA', max: 30,
    cutoff: '<26 /30', cutoffNote: 'Conventional screening threshold; use the adjusted score when the education point applies.',
    cutoffRef: { label: 'MoCA FAQ & scoring', url: 'https://www.mocacognition.com/faq' },
    scoringRef: { label: 'Official MoCA site (licensing)', url: 'https://www.mocacognition.com/faq' },
  },
  {
    id: 'miniace', label: 'Mini-ACE', max: 30,
    cutoff: '≤25 · ≤21 /30', cutoffNote: '≤25 is the more sensitive dementia screening cutoff; ≤21 is more specific in the original validation.',
    cutoffRef: { label: 'Mini-ACE validation', url: 'https://pubmed.ncbi.nlm.nih.gov/25227877/' },
    scoringRef: { label: 'Mini-ACE tools (NZ Dementia Foundation)', url: 'https://www.nzdementia.org/Tools-and-Guidance/Mini-ACE/' },
  },
  {
    id: 'fab', label: 'FAB', max: 18,
    cutoff: '≤12 /18', cutoffNote: 'Reported for differentiating frontal dysexecutive dementia from Alzheimer-type dementia. No universal cutoff for executive impairment.',
    cutoffRef: { label: 'FAB comparison study', url: 'https://pubmed.ncbi.nlm.nih.gov/15262742/' },
    scoringRef: { label: 'FAB original paper', url: 'https://pubmed.ncbi.nlm.nih.gov/11113214/' },
  },
];

// Flat, per-test item index in grid order — drives scoring and the report.
type FlatItem = { domain: string; label: string; max: number };
const ITEM_INDEX: Record<TestId, FlatItem[]> = (() => {
  const flat: Record<TestId, FlatItem[]> = { mmse: [], moca: [], miniace: [], fab: [] };
  for (const domain of DOMAINS) {
    for (const meta of TESTS) {
      const items = domain.items[meta.id];
      if (items) {
        for (const item of items) {
          flat[meta.id].push({ domain: domain.name, label: item.label, max: item.max });
        }
      }
    }
  }
  return flat;
})();

const EMPTY_SCORES: Record<TestId, (number | null)[]> = {
  mmse: ITEM_INDEX.mmse.map(() => null),
  moca: ITEM_INDEX.moca.map(() => null),
  miniace: ITEM_INDEX.miniace.map(() => null),
  fab: ITEM_INDEX.fab.map(() => null),
};

const toneFor = (belowCutoff: boolean) =>
  belowCutoff
    ? 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30'
    : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30';

interface ScoreSummary {
  entered: number;
  total: number;
  raw: number;
  final: number;
  complete: boolean;
}

export const CombinedCognitiveAssessment: React.FC<{ onBack?: () => void }> = () => {
  const [scores, setScores] = useState<Record<TestId, (number | null)[]>>(EMPTY_SCORES);
  const [versions, setVersions] = useState<Record<TestId, string>>({ mmse: '', moca: '', miniace: '', fab: '' });
  const [educationYears, setEducationYears] = useState('');
  const [educationPoint, setEducationPoint] = useState(false);

  const years: number | null = educationYears === '' ? null : Number(educationYears);
  const educationAllowed = !educationPoint || (years !== null && years >= 0 && years <= 12);
  const educationError = educationAllowed
    ? ''
    : years === null
      ? 'Enter years of education to apply the MoCA education point.'
      : 'MoCA education point requires 12 years or fewer under this rule. Check the version used.';

  const summaries = useMemo((): Record<TestId, ScoreSummary> => {
    const out = {} as Record<TestId, ScoreSummary>;
    for (const meta of TESTS) {
      const values = scores[meta.id];
      const entered = values.filter((v) => v !== null).length;
      const raw = values.reduce<number>((sum, v) => sum + (v ?? 0), 0);
      const complete =
        entered === values.length && (meta.id !== 'moca' || educationAllowed);
      const final =
        meta.id === 'moca'
          ? Math.min(30, raw + (educationPoint && educationAllowed ? 1 : 0))
          : raw;
      out[meta.id] = { entered, total: values.length, raw, final, complete };
    }
    return out;
  }, [scores, educationPoint, educationAllowed]);

  const interpretations = useMemo((): Record<TestId, string> => {
    const out = {} as Record<TestId, string>;
    for (const meta of TESTS) {
      out[meta.id] = interpret(meta.id, summaries[meta.id].final);
    }
    return out;
  }, [summaries]);

  const anyComplete = TESTS.some((t) => summaries[t.id].complete);

  const setScore = (test: TestId, flatIdx: number, value: number | null) => {
    setScores((prev) => {
      const next = [...prev[test]];
      next[flatIdx] = value;
      return { ...prev, [test]: next };
    });
  };

  const handleReset = () => {
    setScores(EMPTY_SCORES);
    setVersions({ mmse: '', moca: '', miniace: '', fab: '' });
    setEducationYears('');
    setEducationPoint(false);
  };

  const reportData = useMemo((): ReportData => {
    const totalLine = TESTS.map((t) => {
      const s = summaries[t.id];
      return `${t.label} ${s.complete ? `${s.final}/${t.max}` : `incomplete (${s.entered}/${s.total} scored, subtotal ${s.raw})`}`;
    }).join(' · ');

    const sections: ReportData['sections'] = [
      {
        title: 'Exam metadata',
        items: [
          ...TESTS.map((t) => `${t.label} version/language: ${versions[t.id] || 'not recorded'}`),
          `Years of education: ${years === null ? 'not recorded' : years}`,
          `MoCA education point: ${educationPoint ? (educationAllowed ? 'applied (+1)' : 'requested but not allowed') : 'not applied'}`,
        ],
        type: 'info',
      },
      {
        title: 'Item scores',
        items: TESTS.flatMap((t) => {
          const s = summaries[t.id];
          if (s.entered === 0) return [`${t.label}: not administered in this session`];
          return ITEM_INDEX[t.id].map((item, idx) => {
            const v = scores[t.id][idx];
            return `${t.label} — ${item.domain} · ${item.label}: ${v === null ? 'not scored' : `${v}/${item.max}`}`;
          });
        }),
        type: 'info',
      },
      {
        title: 'Interpretation (complete scales only)',
        items: TESTS.filter((t) => summaries[t.id].complete).map(
          (t) => `${t.label} ${summaries[t.id].final}/${t.max} — ${interpretations[t.id]} (reference cutoff ${t.cutoff})`
        ),
        type: 'info',
      },
      {
        title: 'Reference cutoffs',
        items: TESTS.map((t) => `${t.label}: ${t.cutoff} — ${t.cutoffNote}`),
        type: 'info',
      },
    ];

    return {
      assessmentName: 'Combined Cognitive Score Form — MMSE · MoCA · Mini-ACE · FAB',
      date: new Date().toLocaleString(),
      totalScore: totalLine,
      totalLabel: 'Scale totals',
      interpretation: anyComplete
        ? 'See per-scale interpretation above; interpret against the administered version, age, education, language, sensory/motor limitations and clinical findings.'
        : 'No scale fully scored yet — totals become available when every item of a scale is entered.',
      sections,
      disclaimer:
        'Each instrument must be administered with its official version and scoring guide. Reference thresholds are screening aids; a score alone does not establish a diagnosis.',
    };
  }, [scores, summaries, versions, years, educationPoint, educationAllowed, interpretations, anyComplete]);

  return (
    <div className="w-full p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Combined Cognitive Score Form</h1>
        <p className="text-muted-foreground">
          One shared domain grid scores MMSE, MoCA, Mini-ACE and FAB separately as item
          scores are recorded — 30/30/30-point and 18-point instruments in a single entry pass.
        </p>
      </div>

      <div className="p-4 bg-muted rounded-lg text-sm space-y-1">
        <p>
          <strong>Purpose:</strong> bedside cognitive battery covering general screening (MMSE),
          MCI sensitivity (MoCA), dementia quantification (Mini-ACE) and frontal-executive
          function (FAB) from one administration.
        </p>
        <p>
          <strong>How to use:</strong> administer each instrument with its official version and
          scoring guide, then enter each test's own item scores in the shared grid. A blank entry
          keeps the corresponding total incomplete — it is never counted as zero.
        </p>
      </div>

      <PatientInfoForm />

      {/* Live totals */}
      <Card className="shadow-md border-0">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Calculator className="h-4 w-4 text-primary" /> Scale totals
          </CardTitle>
          <CardDescription>
            Each score box is entered once; its value updates the total of the test named above its column.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {TESTS.map((t) => {
              const s = summaries[t.id];
              return (
                <div key={t.id} className="rounded-lg border bg-accent/30 p-3">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">{t.label}</p>
                  <p className="text-2xl font-bold tabular-nums mt-1" aria-live="polite">
                    {s.complete ? `${s.final}/${t.max}` : 'Incomplete'}
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-1">
                    {s.complete
                      ? t.id === 'moca'
                        ? `Raw ${s.raw}/30 · education ${educationPoint ? '+1' : '+0'}`
                        : 'All score fields entered'
                      : `${s.entered}/${s.total} entered · subtotal ${s.raw}`}
                  </p>
                  {s.complete && (
                    <div className={`mt-2 rounded-md border px-2 py-1 text-[11px] font-medium ${toneFor(
                      t.id === 'moca'
                        ? s.final < 26
                        : t.id === 'mmse'
                          ? s.final <= 23
                          : t.id === 'miniace'
                            ? s.final <= 25
                            : s.final <= 12
                    )}`}
                    >
                      {interpretations[t.id]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Versions & education */}
      <Card className="shadow-md border-0">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Info className="h-4 w-4 text-primary" /> Versions & education
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TESTS.map((t) => (
              <div key={t.id}>
                <Label htmlFor={`${t.id}-version`} className="text-xs text-muted-foreground">
                  {t.label} version / language
                </Label>
                <Input
                  id={`${t.id}-version`}
                  value={versions[t.id]}
                  onChange={(e) => setVersions((prev) => ({ ...prev, [t.id]: e.target.value.slice(0, 80) }))}
                  className="h-9 text-sm mt-1"
                  maxLength={80}
                  placeholder="e.g. English, 7.1"
                />
              </div>
            ))}
          </div>
          <div>
            <Label htmlFor="education-years" className="text-xs text-muted-foreground">
              Years of education (MoCA adjustment)
            </Label>
            <Input
              id="education-years"
              type="number"
              min={0}
              max={50}
              value={educationYears}
              onChange={(e) => setEducationYears(e.target.value)}
              className="h-9 text-sm mt-1 w-32"
            />
          </div>
          <div className="flex items-start gap-2 rounded-md border bg-accent/30 p-3">
            <Checkbox
              id="education-point"
              checked={educationPoint}
              onCheckedChange={(checked) => setEducationPoint(checked === true)}
              className="mt-0.5"
            />
            <Label htmlFor="education-point" className="text-sm font-normal leading-relaxed cursor-pointer">
              Apply MoCA +1 for education if allowed by the selected version and the patient has
              ≤12 years of education. The adjusted score is capped at 30.
            </Label>
          </div>
          {educationError && (
            <p className="text-sm font-medium text-destructive flex items-center gap-1.5" aria-live="polite">
              <AlertTriangle className="h-4 w-4 shrink-0" /> {educationError}
            </p>
          )}
        </CardContent>
      </Card>

      {/* Shared grid */}
      <Card className="shadow-md border-0 print:break-inside-avoid">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Grid3x3 className="h-4 w-4 text-primary" /> Shared domain grid
          </CardTitle>
          <CardDescription>
            Rows are cognitive domains; columns are the four instruments. Enter only the cells of
            the scales being administered.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto -mx-2 px-2">
            <table className="w-full min-w-[760px] text-sm border-collapse">
              <thead>
                <tr className="bg-accent text-left">
                  <th className="p-2 border border-border font-semibold w-[130px]">Domain</th>
                  <th className="p-2 border border-border font-semibold">MMSE /30</th>
                  <th className="p-2 border border-border font-semibold">MoCA /30</th>
                  <th className="p-2 border border-border font-semibold">Mini-ACE /30</th>
                  <th className="p-2 border border-border font-semibold">FAB /18</th>
                </tr>
              </thead>
              <tbody>
                {DOMAINS.map((domain, domainIdx) => {
                  return (
                    <tr key={domain.name} className="align-top">
                      <th scope="row" className={`p-2 border border-border font-semibold ${domainIdx % 2 ? 'bg-accent/40' : ''}`}>
                        {domain.name}
                      </th>
                      {TESTS.map((t) => {
                        const items = domain.items[t.id];
                        return (
                          <td key={t.id} className={`p-1.5 border border-border ${domainIdx % 2 ? 'bg-accent/40' : ''}`}>
                            {!items || items.length === 0 ? (
                              <span className="text-muted-foreground">—</span>
                            ) : (
                              <div className="space-y-1.5">
                                {items.map((item) => {
                                  const flat = ITEM_INDEX[t.id].findIndex(
                                    (it) => it.domain === domain.name && it.label === item.label
                                  );
                                  const value = scores[t.id][flat];
                                  return (
                                    <div key={item.label} className="flex items-center justify-between gap-2">
                                      <Label
                                        htmlFor={`${t.id}-${flat}`}
                                        className="text-xs font-normal leading-tight"
                                      >
                                        {item.label} <span className="text-muted-foreground">/{item.max}</span>
                                      </Label>
                                      <select
                                        id={`${t.id}-${flat}`}
                                        aria-label={`${t.label} ${item.label}, score 0 to ${item.max}`}
                                        value={value === null ? '' : String(value)}
                                        onChange={(e) =>
                                          setScore(t.id, flat, e.target.value === '' ? null : Number(e.target.value))
                                        }
                                        className="h-7 w-14 shrink-0 rounded-md border border-input bg-background px-1 text-xs font-semibold"
                                      >
                                        <option value="">—</option>
                                        {Array.from({ length: item.max + 1 }, (_, i) => (
                                          <option key={i} value={String(i)}>{i}</option>
                                        ))}
                                      </select>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap gap-2 mt-4 print:hidden">
            <Button onClick={handleReset} variant="outline" size="sm">Clear grid</Button>
          </div>
        </CardContent>
      </Card>

      {/* Cutoffs */}
      <Card className="shadow-md border-0">
        <CardHeader>
          <CardTitle className="text-lg">Cutoff scores for interpretation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {TESTS.map((t) => (
              <div key={t.id} className="flex items-center justify-between gap-3 rounded-md border px-3 py-2">
                <span className="font-mono text-sm">{t.label} {t.cutoff}</span>
                <span className="text-xs font-medium text-right">{t.cutoffNote}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Reference thresholds are screening aids. Interpret against the administered version, age,
            education, language, sensory or motor limitations and clinical findings. A score alone
            does not establish a diagnosis.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            {TESTS.flatMap((t) => [t.cutoffRef, t.scoringRef]).map((l) => (
              <a
                key={l.url + l.label}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 rounded-md border border-border p-2 hover:bg-muted/40 transition-colors text-xs"
              >
                <ExternalLink className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" />
                <span className="text-foreground">{l.label}</span>
              </a>
            ))}
          </div>
        </CardContent>
      </Card>

      <FabReferenceText />

      {/* Printable paper form */}
      <Card className="shadow-md border-0">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Printer className="h-4 w-4 text-primary" /> Printable paper form
          </CardTitle>
          <CardDescription>
            Blank print-and-fill version of this grid — one page with the shared domain table,
            write-in totals with the MoCA education correction, and reference cutoffs. Print it
            for bedside use, then transcribe into the digital grid.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex flex-wrap gap-2 print:hidden">
            <Button variant="outline" size="sm" asChild>
              <a href="/combined-cognitive-scoring-form.pdf" target="_blank" rel="noopener noreferrer">
                <Printer className="h-4 w-4 mr-1" /> Open &amp; print PDF
              </a>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a href="/combined-cognitive-scoring-form.pdf" download="combined-cognitive-scoring-form.pdf">
                <Info className="h-4 w-4 mr-1" /> Download
              </a>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            The form ships with the app and stays available offline (service-worker precache);
            printing requires no network.
          </p>
        </CardContent>
      </Card>

      <ExportButtons data={reportData} />

      <Badge variant="secondary" className="text-[10px]">
        Scoring structures: MMSE (PAR) · MoCA (mocacognition.com) · Mini-ACE (NZ Dementia Foundation) · FAB (Dubois et al.)
      </Badge>
    </div>
  );
};

function interpret(test: TestId, final: number): string {
  switch (test) {
    case 'mmse':
      return final <= 23
        ? 'At or below the traditional ≤23 threshold suggesting cognitive impairment.'
        : 'Above the traditional ≤23 impairment threshold.';
    case 'moca':
      return final < 26
        ? 'Below the conventional screening cutoff for cognitive impairment.'
        : 'At or above the conventional screening cutoff.';
    case 'miniace':
      if (final <= 21) return 'At or below 21 — highly suggestive of dementia on the more specific cutoff.';
      if (final <= 25) return 'At or below 25 — positive screen on the more sensitive dementia cutoff.';
      return 'Above both the sensitive (≤25) and specific (≤21) cutoffs.';
    case 'fab':
      return final <= 12
        ? 'At or below the ≤12 comparison cutoff reported for frontal dysexecutive vs Alzheimer-type dementia.'
        : 'Above the ≤12 comparison cutoff; no universal executive-impairment cutoff exists.';
  }
}
