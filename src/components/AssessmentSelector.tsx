import { useState, useMemo, useEffect, lazy, Suspense } from 'react';
import { ResultSummaryProvider } from '@/components/results/ResultSummaryContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
const Daphne6Assessment = lazy(() => import('@/components/Daphne6Assessment').then((m) => ({ default: m.Daphne6Assessment })));
const HoehnYahrAssessment = lazy(() => import('@/components/HoehnYahrAssessment').then((m) => ({ default: m.HoehnYahrAssessment })));
const EpworthAssessment = lazy(() => import('@/components/EpworthAssessment').then((m) => ({ default: m.EpworthAssessment })));
const StopBangAssessment = lazy(() => import('@/components/StopBangAssessment').then((m) => ({ default: m.StopBangAssessment })));
const AimsAssessment = lazy(() => import('@/components/AimsAssessment').then((m) => ({ default: m.AimsAssessment })));
const SchoolerKaneAssessment = lazy(() => import('@/components/SchoolerKaneAssessment').then((m) => ({ default: m.SchoolerKaneAssessment })));
const TwstrsAssessment = lazy(() => import('@/components/TwstrsAssessment').then((m) => ({ default: m.TwstrsAssessment })));
const MdsUpdrsAssessment = lazy(() => import('@/components/MdsUpdrsAssessment').then((m) => ({ default: m.MdsUpdrsAssessment })));
const CdrAssessment = lazy(() => import('@/components/CdrAssessment').then((m) => ({ default: m.CdrAssessment })));
const FastAssessment = lazy(() => import('@/components/FastAssessment').then((m) => ({ default: m.FastAssessment })));
const HareAssessment = lazy(() => import('@/components/HareAssessment').then((m) => ({ default: m.HareAssessment })));
const AdhdAssessment = lazy(() => import('@/components/AdhdAssessment').then((m) => ({ default: m.AdhdAssessment })));
const TuliaAssessment = lazy(() => import('@/components/TuliaAssessment').then((m) => ({ default: m.TuliaAssessment })));
const MsiBpdAssessment = lazy(() => import('@/components/MsiBpdAssessment').then((m) => ({ default: m.MsiBpdAssessment })));
const HamdAssessment = lazy(() => import('@/components/HamdAssessment').then((m) => ({ default: m.HamdAssessment })));
const HamaAssessment = lazy(() => import('@/components/HamaAssessment').then((m) => ({ default: m.HamaAssessment })));
const FibromyalgiaAssessment = lazy(() => import('@/components/FibromyalgiaAssessment').then((m) => ({ default: m.FibromyalgiaAssessment })));
const DelusionsAssessment = lazy(() => import('@/components/DelusionsAssessment').then((m) => ({ default: m.DelusionsAssessment })));
const FabAssessment = lazy(() => import('@/components/FabAssessment').then((m) => ({ default: m.FabAssessment })));
const DpdrLanding = lazy(() => import('@/components/DpdrLanding').then((m) => ({ default: m.DpdrLanding })));
const MiniCogAssessment = lazy(() => import('@/components/MiniCogAssessment').then((m) => ({ default: m.MiniCogAssessment })));
const IqcodeAssessment = lazy(() => import('@/components/IqcodeAssessment').then((m) => ({ default: m.IqcodeAssessment })));
const Pcl5Assessment = lazy(() => import('@/components/Pcl5Assessment').then((m) => ({ default: m.Pcl5Assessment })));
const PssAssessment = lazy(() => import('@/components/PssAssessment').then((m) => ({ default: m.PssAssessment })));
const SmartsAssessment = lazy(() => import('@/components/SmartsAssessment').then((m) => ({ default: m.SmartsAssessment })));
const DementiaAssessment = lazy(() => import('@/components/DementiaAssessment').then((m) => ({ default: m.DementiaAssessment })));
const CatatoniaAssessment = lazy(() => import('@/components/CatatoniaAssessment').then((m) => ({ default: m.CatatoniaAssessment })));
const StressScreeningAssessment = lazy(() => import('@/components/StressScreeningAssessment').then((m) => ({ default: m.StressScreeningAssessment })));
const FallRiskAssessment = lazy(() => import('@/components/FallRiskAssessment').then((m) => ({ default: m.FallRiskAssessment })));
const MiniAceAssessment = lazy(() => import('@/components/MiniAceAssessment').then((m) => ({ default: m.MiniAceAssessment })));
const NmsAssessment = lazy(() => import('@/components/NmsAssessment').then((m) => ({ default: m.NmsAssessment })));
const MmpiAssessment = lazy(() => import('@/components/MmpiAssessment').then((m) => ({ default: m.MmpiAssessment })));
const AdamAssessment = lazy(() => import('@/components/AdamAssessment').then((m) => ({ default: m.AdamAssessment })));
const HunterAssessment = lazy(() => import('@/components/HunterAssessment').then((m) => ({ default: m.HunterAssessment })));
const AdverseEffectsAssessment = lazy(() => import('@/components/AdverseEffectsAssessment').then((m) => ({ default: m.AdverseEffectsAssessment })));
const LobarFunctionsAssessment = lazy(() => import('@/components/LobarFunctionsAssessment'));
const ChsAssessment = lazy(() => import('@/components/ChsAssessment').then((m) => ({ default: m.ChsAssessment })));
const SomaticDelusionsAssessment = lazy(() => import('@/components/SomaticDelusionsAssessment').then((m) => ({ default: m.SomaticDelusionsAssessment })));
const CognitiveSyndromesAssessment = lazy(() => import('@/components/CognitiveSyndromesAssessment').then((m) => ({ default: m.CognitiveSyndromesAssessment })));
const CallosalAssessment = lazy(() => import('@/components/CallosalAssessment').then((m) => ({ default: m.CallosalAssessment })));
const MseAssessment = lazy(() => import('@/components/MseAssessment').then((m) => ({ default: m.MseAssessment })));
const CcsaAssessment = lazy(() => import('@/components/CcsaAssessment').then((m) => ({ default: m.CcsaAssessment })));
const ConsciousnessAssessment = lazy(() => import('@/components/ConsciousnessAssessment').then((m) => ({ default: m.ConsciousnessAssessment })));
const SubstanceAssessment = lazy(() => import('@/components/SubstanceAssessment').then((m) => ({ default: m.SubstanceAssessment })));
const PsychosisScaleAssessment = lazy(() => import('@/components/PsychosisScaleAssessment').then((m) => ({ default: m.PsychosisScaleAssessment })));
const BdiAssessment = lazy(() => import('@/components/BdiAssessment').then((m) => ({ default: m.BdiAssessment })));
const YbocsAssessment = lazy(() => import('@/components/YbocsAssessment').then((m) => ({ default: m.YbocsAssessment })));
const IpdeAssessment = lazy(() => import('@/components/IpdeAssessment').then((m) => ({ default: m.IpdeAssessment })));
const Pid5UnifiedAssessment = lazy(() => import('@/components/Pid5UnifiedAssessment').then((m) => ({ default: m.Pid5UnifiedAssessment })));
const CageAssessment = lazy(() => import('@/components/CageAssessment').then((m) => ({ default: m.CageAssessment })));
const CowsAssessment = lazy(() => import('@/components/CowsAssessment').then((m) => ({ default: m.CowsAssessment })));
const SimpsonAngusAssessment = lazy(() => import('@/components/SimpsonAngusAssessment').then((m) => ({ default: m.SimpsonAngusAssessment })));
const EprsAssessment = lazy(() => import('@/components/EprsAssessment').then((m) => ({ default: m.EprsAssessment })));
const PanssAssessment = lazy(() => import('@/components/PanssAssessment').then((m) => ({ default: m.PanssAssessment })));
const IlaeSeizureClassificationAssessment = lazy(() => import('@/components/IlaeSeizureClassificationAssessment').then((m) => ({ default: m.IlaeSeizureClassificationAssessment })));
const LaepAssessment = lazy(() => import('@/components/LaepAssessment').then((m) => ({ default: m.LaepAssessment })));
const EsgsAssessment = lazy(() => import('@/components/EsgsAssessment').then((m) => ({ default: m.EsgsAssessment })));
const CasesToolAssessment = lazy(() => import('@/components/CasesToolAssessment').then((m) => ({ default: m.CasesToolAssessment })));
const EngelScaleAssessment = lazy(() => import('@/components/EngelScaleAssessment').then((m) => ({ default: m.EngelScaleAssessment })));
const FiveTwoOneCriteriaAssessment = lazy(() => import('@/components/FiveTwoOneCriteriaAssessment').then((m) => ({ default: m.FiveTwoOneCriteriaAssessment })));
const AnagePdAssessment = lazy(() => import('@/components/AnagePdAssessment').then((m) => ({ default: m.AnagePdAssessment })));
const DDatsAssessment = lazy(() => import('@/components/DDatsAssessment').then((m) => ({ default: m.DDatsAssessment })));
const StimulusDbsAssessment = lazy(() => import('@/components/StimulusDbsAssessment').then((m) => ({ default: m.StimulusDbsAssessment })));
const Sudep7InventoryAssessment = lazy(() => import('@/components/Sudep7InventoryAssessment').then((m) => ({ default: m.Sudep7InventoryAssessment })));
const SudepSafetyChecklistAssessment = lazy(() => import('@/components/SudepSafetyChecklistAssessment').then((m) => ({ default: m.SudepSafetyChecklistAssessment })));
const IsiAssessment = lazy(() => import('@/components/IsiAssessment').then((m) => ({ default: m.IsiAssessment })));
const BerlinAssessment = lazy(() => import('@/components/BerlinAssessment').then((m) => ({ default: m.BerlinAssessment })));
const PsqiAssessment = lazy(() => import('@/components/PsqiAssessment').then((m) => ({ default: m.PsqiAssessment })));
const FosqAssessment = lazy(() => import('@/components/FosqAssessment').then((m) => ({ default: m.FosqAssessment })));
const IrlsAssessment = lazy(() => import('@/components/IrlsAssessment').then((m) => ({ default: m.IrlsAssessment })));
const AsrsAssessment = lazy(() => import('@/components/AsrsAssessment').then((m) => ({ default: m.AsrsAssessment })));
const CataplexyAssessment = lazy(() => import('@/components/CataplexyAssessment').then((m) => ({ default: m.CataplexyAssessment })));
const SdqAssessment = lazy(() => import('@/components/SdqAssessment').then((m) => ({ default: m.SdqAssessment })));
const AuditAssessment = lazy(() => import('@/components/AuditAssessment').then((m) => ({ default: m.AuditAssessment })));
const AuditCAssessment = lazy(() => import('@/components/AuditCAssessment').then((m) => ({ default: m.AuditCAssessment })));
const AlcoholSymptomChecklist = lazy(() => import('@/components/AlcoholSymptomChecklist').then((m) => ({ default: m.AlcoholSymptomChecklist })));
const AlcoholUseScreeningApproach = lazy(() => import('@/components/AlcoholUseScreeningApproach').then((m) => ({ default: m.AlcoholUseScreeningApproach })));
const AcbAssessment = lazy(() => import('@/components/AcbAssessment').then((m) => ({ default: m.AcbAssessment })));
const AlcoholUnitsCalculator = lazy(() => import('@/components/AlcoholUnitsCalculator').then((m) => ({ default: m.AlcoholUnitsCalculator })));
const BrainFogAssessment = lazy(() => import('@/components/BrainFogAssessment').then((m) => ({ default: m.BrainFogAssessment })));
const LateOnsetPsychosisAssessment = lazy(() => import('@/components/LateOnsetPsychosisAssessment').then((m) => ({ default: m.LateOnsetPsychosisAssessment })));
const SmdsSfAssessment = lazy(() => import('@/components/SmdsSfAssessment').then((m) => ({ default: m.SmdsSfAssessment })));
const TobaccoNicotineDependence = lazy(() => import('@/components/TobaccoNicotineDependence').then((m) => ({ default: m.TobaccoNicotineDependence })));
const AntipsychoticMetabolicAssessment = lazy(() => import('@/components/AntipsychoticMetabolicAssessment').then((m) => ({ default: m.AntipsychoticMetabolicAssessment })));
const SsriAdverseEventsAssessment = lazy(() => import('@/components/SsriAdverseEventsAssessment').then((m) => ({ default: m.SsriAdverseEventsAssessment })));
const OpdPsychEvalAssessment = lazy(() => import('@/components/OpdPsychEvalAssessment').then((m) => ({ default: m.OpdPsychEvalAssessment })));
const AdhdOutpatientFlowAssessment = lazy(() => import('@/components/AdhdOutpatientFlowAssessment').then((m) => ({ default: m.AdhdOutpatientFlowAssessment })));
const PsychiatricTriageAssessment = lazy(() => import('@/components/PsychiatricTriageAssessment').then((m) => ({ default: m.PsychiatricTriageAssessment })));
const CombinedCognitiveAssessment = lazy(() => import('@/components/CombinedCognitiveAssessment').then((m) => ({ default: m.CombinedCognitiveAssessment })));
import { PSYCHOSIS_SCALES } from '@/data/psychosisScales';
import { ADHD_SCREENERS } from '@/data/adhdScreenerScales';
import { ASSESSMENT_REFERENCES } from '@/data/assessmentReferences';
import { AdhdScreenerLanding } from '@/components/AdhdScreenerLanding';
import { cognitiveSyndromes, frontalLobeTests } from '@/data/cognitiveSyndromesData';
import {
  Brain, Home, AlertTriangle, Focus, Hand, Heart, Frown, Eye, Zap,
  Shield, Gauge, Activity, Stethoscope, Pause, Footprints, ClipboardCheck,
  ThermometerSun, ClipboardList, Search, BookOpen, ArrowRight, FlaskConical, Pill,
  Sparkles, MessageCircle, Lightbulb, Ear, HelpCircle, TrendingUp, CheckCircle,
  Cloud, Clock, ShieldAlert, Map, Cigarette, Lock,
} from 'lucide-react';
import { MiniAppSearch, GlossaryDialog, ModeToggle } from './ThemeExtras';
import { OfflineFallback } from './OfflineFallback';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { usePatientInfo } from '@/contexts/PatientInfoContext';
import { useSubscription } from '@/contexts/SubscriptionContext';
import { canOpenAssessment } from '@/config/trialScope';
import { isProSource } from '@/services/subscriptionService';
import { Crown } from 'lucide-react';
import { useDayCounter } from '@/hooks/useDayCounter';
import { AdBanner } from './AdBanner';



import { LanguageToggle } from './LanguageToggle';
import { MobileBottomNav } from './MobileBottomNav';
import { SectionTabs } from './SectionTabs';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';

import { ResultsView } from './ResultsView';
import { SettingsView } from './SettingsView';
import cognitoHero from '@/assets/cognito-hero.png';
import catCognitive from '@/assets/categories/cognitive.jpg';
import catMood from '@/assets/categories/mood.jpg';
import catPersonality from '@/assets/categories/personality.jpg';
import catSubstance from '@/assets/categories/substance.jpg';
import catMovement from '@/assets/categories/movement.jpg';
import catEpilepsy from '@/assets/categories/epilepsy.jpg';
import catSleep from '@/assets/categories/sleep.jpg';
import catAdverse from '@/assets/categories/adverse.jpg';
import catPsychosis from '@/assets/categories/psychosis.jpg';
import catFibromyalgia from '@/assets/categories/fibromyalgia.jpg';
import catBrainfog from '@/assets/categories/brainfog.jpg';


export type AssessmentKey =
  | 'daphne6' | 'minicog' | 'hare' | 'adhd' | 'tulia' | 'msibpd' | 'triage'
  | 'hamd' | 'hama' | 'delusions' | 'fab' | 'dpdr' | 'pcl5' | 'pss'
  | 'dementia' | 'catatonia' | 'stressScreening' | 'fallRisk' | 'miniace'
  | 'nms' | 'mmpi' | 'adam' | 'hunter' | 'smarts' | 'adverseEffects' | 'lobarFunctions' | 'occipitalTesting' | 'foodNoiseScale' | 'cognitiveSyndromes' | 'callosal' | 'mse' | 'moca' | 'consciousness' | 'substance' | 'iqcode' | 'acb'
  | 'bprs' | 'sapsSans' | 'crdpss' | 'sops' | 'psyrats' | 'vagus'
  | 'asrs6' | 'asrs18' | 'vanderbilt' | 'adhdScreener'
  | 'bdi' | 'ybocs' | 'ipde' | 'cage' | 'cows' | 'simpsonAngus' | 'eprs' | 'panss'
  | 'mds-updrs' | 'hoehn-yahr' | 'aims' | 'schooler-kane' | 'twstrs' | 'epworth' | 'stop-bang'
  | 'ilae-seizure-classification' | 'laep' | 'esgs' | 'cases' | 'engel'
  | 'five-two-one' | 'anage-pd' | 'd-dats' | 'stimulus-dbs'
  | 'sudep-7' | 'sudep-safety'
  | 'isi' | 'berlin' | 'psqi' | 'fosq' | 'irls' | 'asrs-sleep' | 'cataplexy' | 'sdq'
  | 'adhd-outpatient' | 'opd-psych-eval' | 'fast' | 'cdr'
  | 'late-onset-psychosis' | 'pid5-unified' | 'audit' | 'alcohol-units'
  | 'ciwa-ar' | 'sds' | 'smds-sf' | 'antipsychotic-metabolic' | 'ssri-adverse'
  | 'audit-c' | 'alcohol-symptom-checklist' | 'alcohol-screening-approach'
  | 'chs' | 'fibromyalgia' | 'brain-fog' | 'somaticDelusions'
  | 'combined-cognitive'
  | 'ftnd' | 'nicotine-scales';

export type Category =
  | 'all' | 'cognitive' | 'psychosis' | 'mood' | 'personality' | 'substance'
  | 'movement' | 'epilepsy' | 'sleep' | 'adverse' | 'fibromyalgia' | 'brainfog';

interface AssessmentInfo {
  key: AssessmentKey;
  name: string;
  subtitle: string;
  icon: React.ElementType;
  gradient: string;
  category: Category[];
  description: string;
}

export const assessments: AssessmentInfo[] = [
  // ─── Triage & Core Flows ───
  { key: 'triage', name: 'Psychiatric Triage', subtitle: 'Clinical Routing', icon: Shield, gradient: 'from-blue-600 to-indigo-700', category: ['all'], description: 'Psychiatric Triage Mini App — Step-by-step clinical decision support for safety, psychosis, mood, anxiety, ADHD, and substance use routing.' },
  { key: 'adhd-outpatient', name: 'ADHD Outpatient Flow', subtitle: 'Treatment Algorithm', icon: Activity, gradient: 'from-blue-600 to-indigo-700', category: ['all', 'cognitive'], description: 'Adolescent and adult ADHD outpatient treatment algorithm — capturing patient profile, symptoms, comorbidities, prior treatments, and risks to generate recommended pharmacologic and non-pharmacologic plans.' },
  { key: 'adhd', name: 'ADHD (DSM-5)', subtitle: 'Diagnostic Criteria', icon: Focus, gradient: 'from-amber-500 to-orange-600', category: ['all', 'cognitive'], description: 'DSM-5-TR ADHD diagnostic criteria checklist for inattention and hyperactivity-impulsivity domains.' },
  { key: 'adhdScreener', name: 'ADHD Screeners', subtitle: 'ASRS & Vanderbilt', icon: ClipboardCheck, gradient: 'from-emerald-500 to-teal-600', category: ['all', 'cognitive'], description: 'Access the ASRS-v1.1 (6 & 18 items) for adults and the NICHQ Vanderbilt Parent Scale for children.' },
  { key: 'opd-psych-eval', name: 'OPD Psych Evaluation', subtitle: 'Pediatric / SLD Workup', icon: ClipboardList, gradient: 'from-emerald-500 to-teal-600', category: ['all', 'cognitive'], description: 'Comprehensive OPD psychiatric evaluation framework for pediatric and adult assessments, including SLD workup, history taking, and clinical formulation.' },
  { key: 'cdr', name: 'CDR', subtitle: 'Clinical Dementia Rating', icon: Gauge, gradient: 'from-blue-600 to-indigo-700', category: ['cognitive'], description: 'Clinical Dementia Rating (CDR) Scale — specialized 6-domain assessment for dementia staging (Memory, Orientation, Judgment, Community, Home, Personal Care).' },
  { key: 'fast', name: 'FAST', subtitle: 'Functional Staging', icon: Clock, gradient: 'from-teal-500 to-blue-600', category: ['cognitive'], description: 'Functional Assessment Staging (FAST) — 7-stage scale for monitoring functional decline in Alzheimer\'s and related dementias.' },
  { key: 'dementia', name: 'Dementia Screen', subtitle: 'BEHAV5+ & Signs', icon: Stethoscope, gradient: 'from-violet-600 to-purple-600', category: ['cognitive'], description: 'BEHAV5+ behavioural screen plus localising neurological signs in dementia.' },
  { key: 'daphne6', name: 'DAPHNE-6', subtitle: 'bvFTD Quick Screen', icon: Gauge, gradient: 'from-fuchsia-500 to-purple-600', category: ['all', 'cognitive'], description: 'DAPHNE-6 — six-domain caregiver screening for behavioural variant FTD. Binary per-domain scoring (0-6); >= 4/6 is a positive screen (sensitivity 92%).' },
  { key: 'moca', name: 'CCSA', subtitle: 'Comprehensive Cognitive Screening', icon: ClipboardCheck, gradient: 'from-fuchsia-500 to-purple-600', category: ['cognitive'], description: 'CCSA — original 30-point multidomain cognitive screen (orientation, memory, attention, executive, language, visuospatial, recall). Prototype tool; not clinically validated.' },
  { key: 'miniace', name: 'Mini-ACE', subtitle: "Addenbrooke's", icon: ClipboardList, gradient: 'from-emerald-500 to-green-600', category: ['cognitive'], description: "Mini-ACE — Mini Addenbrooke's Cognitive Examination; brief multidomain cognitive screen (attention, memory, fluency, visuospatial)." },
  { key: 'minicog', name: 'Mini-Cog™', subtitle: 'Brief Screening', icon: Gauge, gradient: 'from-blue-500 to-cyan-600', category: ['cognitive'], description: 'Mini-Cog — 3-item recall plus clock-drawing; rapid bedside dementia screen (~3 min).' },
  { key: 'fab', name: 'FAB', subtitle: 'Frontal Battery', icon: Zap, gradient: 'from-amber-500 to-yellow-600', category: ['cognitive'], description: 'FAB — Frontal Assessment Battery; 6 subtests for executive/frontal lobe dysfunction.' },
  { key: 'mse', name: 'MSE', subtitle: 'Mental Status Exam', icon: BookOpen, gradient: 'from-slate-500 to-zinc-600', category: ['cognitive'], description: 'Comprehensive Mental Status Examination — consciousness, orientation, attention, memory, language, frontal-lobe, parietal, occipital and temporal-lobe bedside testing.' },
  { key: 'cognitiveSyndromes', name: 'Cog Syndromes', subtitle: 'Frontal & Neuro', icon: BookOpen, gradient: 'from-sky-500 to-indigo-600', category: ['cognitive'], description: 'Reference library of 30+ neuropsychiatric syndromes and 11 frontal-lobe bedside tests.' },
  { key: 'iqcode', name: 'Short IQCODE', subtitle: 'Informant — Cognitive Decline', icon: MessageCircle, gradient: 'from-blue-600 to-indigo-700', category: ['cognitive'], description: 'Short IQCODE (Jorm) — 16-item informant questionnaire comparing the person now vs. ~10 years ago across memory, learning, and everyday function. Cutoff ≥3.31 suggests cognitive decline.' },
  { key: 'adam', name: 'ADAM', subtitle: 'Apathy, Depression & Anhedonia', icon: Activity, gradient: 'from-blue-500 to-indigo-600', category: ['cognitive'], description: 'ADAM — Apathy, Depression and Anhedonia Measure (Lille Apathy Rating Scale-style). Screens behavioural, social and emotional apathy, anhedonia and depression.' },
  { key: 'tulia', name: 'TULIA', subtitle: 'Apraxia Screen', icon: Hand, gradient: 'from-teal-500 to-cyan-600', category: ['cognitive'], description: 'TULIA — Test of Upper Limb Apraxia; 48-item gesture battery covering meaningless, intransitive and transitive movements.' },
  { key: 'callosal', name: 'CDS', subtitle: 'Callosal Disconnection', icon: Brain, gradient: 'from-indigo-500 to-purple-600', category: ['cognitive'], description: 'CDS — Callosal Disconnection Syndrome ("split-brain") bedside tests: left-hand tactile anomia, agraphia, apraxia, alien-hand sign and left-visual-field anomia.' },
  { key: 'consciousness', name: 'Coma & Consciousness', subtitle: 'GCS · FOUR · RASS · ABS', icon: Activity, gradient: 'from-slate-600 to-zinc-700', category: ['cognitive'], description: 'Bedside scales of consciousness, sedation and agitation: Glasgow Coma Scale (GCS), FOUR Score for intubated patients, Richmond Agitation–Sedation Scale (RASS), and Agitated Behavior Scale (ABS) for traumatic brain injury.' },
  // ─── Combined cognitive battery ───
  { key: 'combined-cognitive', name: 'Combined Cognitive', subtitle: 'MMSE · MoCA · Mini-ACE · FAB', icon: Brain, gradient: 'from-teal-500 to-emerald-600', category: ['cognitive'], description: 'Combined Cognitive Score Form — one shared domain grid scores MMSE, MoCA, Mini-ACE and FAB separately in a single entry pass (30/30/30-point and 18/18 frontal battery), with MoCA education adjustment.' },
  // ─── Psychosis ───
  { key: 'delusions', name: 'Delusions', subtitle: 'Delusional Themes', icon: Eye, gradient: 'from-rose-500 to-red-600', category: ['psychosis'], description: 'Checklist of common delusional themes (persecutory, grandiose, somatic, etc.) to aid clinical characterisation.' },
  { key: 'late-onset-psychosis', name: 'Late-Onset Psychosis', subtitle: 'Classification & Workup', icon: Brain, gradient: 'from-indigo-500 to-purple-600', category: ['psychosis'], description: 'Decision-support tool for new-onset psychosis in later life — classifies delirium, dementia-related, secondary/organic, substance-induced, mood-related and late-onset schizophrenia spectrum presentations, with a full history, laboratory, targeted, neuroimaging and risk-management workup checklist.' },
  { key: 'bprs', name: 'BPRS', subtitle: 'Brief Psychiatric', icon: ClipboardList, gradient: 'from-indigo-500 to-violet-600', category: ['psychosis'], description: 'Add a copyable TXT report generator for SAPS, CRDPSS, and PSYRATS. Have a back button to the Previous test OR Next test on each page' },
  { key: 'sapsSans', name: 'SAPS / SANS', subtitle: 'Pos & Neg Symptoms', icon: Sparkles, gradient: 'from-purple-500 to-fuchsia-600', category: ['psychosis'], description: 'Add a copyable TXT report generator for SAPS, CRDPSS, and PSYRATS. Have a back button to the Previous test OR Next test on each page' },
  { key: 'crdpss', name: 'CRDPSS', subtitle: 'DSM-5 Dimensions', icon: Gauge, gradient: 'from-sky-500 to-indigo-600', category: ['psychosis'], description: 'Add a copyable TXT report generator for SAPS, CRDPSS, and PSYRATS. Have a back button to the Previous test OR Next test on each page' },
  { key: 'sops', name: 'SOPS', subtitle: 'Prodromal (SIPS)', icon: Lightbulb, gradient: 'from-amber-500 to-orange-600', category: ['psychosis'], description: 'Add a copyable TXT report generator for SAPS, CRDPSS, and PSYRATS. Have a back button to the Previous test OR Next test on each page' },
  { key: 'psyrats', name: 'PSYRATS', subtitle: 'AH & Delusions', icon: Ear, gradient: 'from-rose-500 to-red-600', category: ['psychosis'], description: 'Add a copyable TXT report generator for SAPS, CRDPSS, and PSYRATS. Have a back button to the Previous test OR Next test on each page' },
  { key: 'vagus', name: 'VAGUS-SR', subtitle: 'Insight Self-Report', icon: HelpCircle, gradient: 'from-teal-500 to-emerald-600', category: ['psychosis'], description: 'Add a copyable TXT report generator for SAPS, CRDPSS, and PSYRATS. Have a back button to the Previous test OR Next test on each page' },
  { key: 'panss', name: 'PANSS', subtitle: 'Pos & Neg Syndrome', icon: Sparkles, gradient: 'from-purple-500 to-fuchsia-600', category: ['psychosis'], description: 'PANSS — 30-item Positive and Negative Syndrome Scale (1–7); subscales for positive, negative and general psychopathology with composite (P−N) score.' },

  // ─── Mood & Anxiety ───
  { key: 'hamd', name: 'HAM-D', subtitle: 'Hamilton Depression', icon: Frown, gradient: 'from-rose-500 to-red-600', category: ['mood'], description: 'HAM-D — 17-item Hamilton Depression Rating Scale; gold-standard clinician-rated measure of depression severity.' },
  { key: 'hama', name: 'HAM-A', subtitle: 'Hamilton Anxiety', icon: Frown, gradient: 'from-amber-500 to-orange-600', category: ['mood'], description: 'HAM-A — 14-item Hamilton Anxiety Rating Scale; measures severity of both psychic and somatic anxiety.' },
  { key: 'bdi', name: 'BDI', subtitle: 'Beck Depression Inventory', icon: Frown, gradient: 'from-rose-500 to-red-600', category: ['mood'], description: 'BDI — 21-item self-report measure of depression symptom severity.' },
  { key: 'ybocs', name: 'Y-BOCS', subtitle: 'Obsessive-Compulsive', icon: ClipboardCheck, gradient: 'from-indigo-500 to-purple-600', category: ['mood'], description: 'Y-BOCS — 10-item clinician-rated scale for obsessive-compulsive disorder severity.' },
  { key: 'pss', name: 'PSS', subtitle: 'Perceived Stress', icon: Frown, gradient: 'from-orange-500 to-red-600', category: ['mood'], description: 'PSS — Perceived Stress Scale; 10-item measure of perceived life stress.' },
  { key: 'stressScreening', name: 'Stress Screening', subtitle: 'Screening Assessment', icon: Frown, gradient: 'from-amber-500 to-orange-600', category: ['mood'], description: 'Brief stress screening questionnaire.' },
  { key: 'dpdr', name: 'DPDR', subtitle: 'Depersonalization-Derealization', icon: Eye, gradient: 'from-indigo-500 to-blue-600', category: ['mood'], description: 'DPDR screen for depersonalization and derealization symptoms.' },
  { key: 'pcl5', name: 'PCL-5', subtitle: 'PTSD Checklist', icon: Frown, gradient: 'from-rose-600 to-pink-700', category: ['mood'], description: '20-item PTSD Checklist for DSM-5 (PCL-5) with copyable clinical report' },

  // ─── Personality ───
  { key: 'ipde', name: 'IPDE', subtitle: 'Personality Disorder', icon: Heart, gradient: 'from-pink-500 to-rose-600', category: ['personality'], description: 'IPDE — International Personality Disorder Examination; clinical interview screen for DSM-IV personality disorders.' },
  { key: 'msibpd', name: 'MSI-BPD', subtitle: 'Borderline', icon: Heart, gradient: 'from-pink-500 to-rose-600', category: ['personality'], description: 'MSI-BPD — McLean Screening Instrument for Borderline Personality Disorder.' },
  { key: 'pid5-unified', name: 'PID-5 Unified', subtitle: 'Trait Screener', icon: Heart, gradient: 'from-pink-500 to-rose-600', category: ['personality'], description: 'Unified PID-5 Trait and Personality Pattern Screener — weighted scoring for maladaptive personality domains.' },
  { key: 'hare', name: 'Hare PCL-R', subtitle: 'Psychopathy', icon: Heart, gradient: 'from-pink-500 to-rose-600', category: ['personality'], description: 'Hare Psychopathy Checklist-Revised — clinical standard for assessing psychopathic personality traits.' },
  { key: 'mmpi', name: 'MMPI', subtitle: 'Personality Screener', icon: ClipboardList, gradient: 'from-amber-500 to-orange-600', category: ['personality'], description: 'MMPI 10-item T/F screener with risk levels and somatization flags.' },

  // ─── Substance Abuse & PUI ───
  { key: 'cage', name: 'CAGE', subtitle: 'Alcohol Screen', icon: FlaskConical, gradient: 'from-amber-500 to-orange-600', category: ['substance'], description: 'CAGE — 4-item alcohol use screen (Cut-down, Annoyed, Guilty, Eye-opener). Score ≥ 2 = clinically significant.' },
  { key: 'audit', name: 'AUDIT', subtitle: 'Alcohol Use Disorders', icon: ClipboardCheck, gradient: 'from-amber-600 to-red-600', category: ['substance'], description: 'AUDIT — Alcohol Use Disorders Identification Test (WHO); 10-item screen for hazardous drinking, harmful use, and alcohol dependence. Score 0-40 with zone-based intervention guidance.' },
  { key: 'audit-c', name: 'AUDIT-C', subtitle: 'Alcohol Consumption Screen', icon: ClipboardCheck, gradient: 'from-amber-500 to-orange-600', category: ['substance'], description: 'AUDIT-C — 3-item consumption screen for unhealthy alcohol use and heavy drinking. Sex-specific cut-offs: ≥4 for men, ≥3 for women. Score 0-12.' },
  { key: 'alcohol-symptom-checklist', name: 'Alcohol Symptom Checklist', subtitle: 'DSM-5 AUD Criteria', icon: ClipboardList, gradient: 'from-amber-600 to-red-600', category: ['substance'], description: 'Alcohol Symptom Checklist — screens the 11 DSM-5 criteria for Alcohol Use Disorder over the past 12 months. Severity: 2-3 Mild, 4-5 Moderate, 6+ Severe.' },
  { key: 'alcohol-screening-approach', name: 'Approach to Alcohol Screening', subtitle: 'USPSTF Algorithm', icon: Map, gradient: 'from-teal-600 to-emerald-700', category: ['substance'], description: 'USPSTF approach to alcohol use screening — AUDIT-C or NIAAA single question, result interpretation, safe-consumption advice, and AUD assessment/treatment pathway (Am J Med 2021).' },
  { key: 'alcohol-units', name: 'Alcohol Units Calculator', subtitle: 'UK Units & Weekly Risk', icon: Gauge, gradient: 'from-amber-500 to-orange-600', category: ['substance'], description: 'Calculate UK alcohol units from drink volume and ABV. Estimates weekly intake against the 14-unit low-risk guideline with quick presets for common drinks.' },
  { key: 'cows', name: 'COWS', subtitle: 'Opiate Withdrawal', icon: Pill, gradient: 'from-orange-500 to-amber-600', category: ['substance'], description: 'COWS — Clinical Opiate Withdrawal Scale; 11-item clinician rating (0–48). Used to grade withdrawal severity and time buprenorphine induction.' },
  { key: 'ciwa-ar', name: 'CIWA-Ar', subtitle: 'Alcohol Withdrawal', icon: FlaskConical, gradient: 'from-amber-500 to-orange-600', category: ['substance'], description: 'CIWA-Ar quantifies severity of alcohol withdrawal (10 items, 0–67).' },
  { key: 'sds', name: 'SDS', subtitle: 'Dependence Scale', icon: FlaskConical, gradient: 'from-amber-500 to-orange-600', category: ['substance'], description: 'SDS — Severity of Dependence Scale, 5 items measuring psychological dependence and compulsive use.' },
  { key: 'ftnd', name: 'FTND', subtitle: 'Nicotine Dependence', icon: Cigarette, gradient: 'from-amber-500 to-orange-600', category: ['substance'], description: 'FTND — Fagerström Test for Nicotine Dependence; 6 items, total 0–10, for cigarette smoking. Includes time to first cigarette and cigarettes per day. Scores ≥6 indicate high dependence.' },
  { key: 'nicotine-scales', name: 'Tobacco & Nicotine Scales', subtitle: 'FTND · HSI · FTND-ST · PS-ECDI · HONC', icon: Cigarette, gradient: 'from-amber-600 to-red-600', category: ['substance'], description: 'Product-specific tobacco/nicotine dependence scales: FTND and HSI (cigarettes), FTND-ST (smokeless/chewing tobacco), PS-ECDI (vaping), and HONC (early loss of autonomy in young people). Record the product first, then use the best-matched scale.' },
  { key: 'substance', name: 'Substance Use Screener', subtitle: 'Global Screening', icon: Shield, gradient: 'from-blue-600 to-indigo-700', category: ['substance'], description: 'Unified substance use screening tool for various substances.' },
  { key: 'smds-sf', name: 'SMDS-SF', subtitle: 'Social Media Disorder — PUI', icon: MessageCircle, gradient: 'from-fuchsia-500 to-pink-600', category: ['substance'], description: 'Social Media Disorder Scale — Short Form (van den Eijnden 2016). Nine yes/no items across DSM-5 IGD-analogous domains (preoccupation, tolerance, withdrawal, persistence, displacement, escape, problems, deception, conflict). ≥5 "yes" flags probable disordered social media use.' },

  // ─── Movement Disorders ───
  { key: 'mds-updrs', name: 'MDS-UPDRS', subtitle: 'Parkinson\'s Assessment', icon: Activity, gradient: 'from-blue-500 to-cyan-600', category: ['movement'], description: 'MDS-UPDRS — Gold-standard comprehensive assessment for motor and non-motor symptoms in Parkinson\'s disease. 27 items across three parts.' },
  { key: 'hoehn-yahr', name: 'Hoehn & Yahr', subtitle: 'Parkinson\'s Staging', icon: Gauge, gradient: 'from-indigo-500 to-purple-600', category: ['movement'], description: 'Hoehn and Yahr Scale — Stages Parkinson\'s disease severity from 0 (no signs) to 5 (confined to bed/wheelchair).' },
  { key: 'aims', name: 'AIMS', subtitle: 'Dyskinesia Assessment', icon: Activity, gradient: 'from-orange-500 to-red-600', category: ['movement'], description: 'AIMS — Abnormal Involuntary Movement Scale; evaluates dyskinesia severity and involuntary movements across body regions.' },
  { key: 'schooler-kane', name: 'Schooler-Kane TD Criteria', subtitle: 'Tardive Dyskinesia', icon: ClipboardCheck, gradient: 'from-amber-500 to-orange-600', category: ['movement'], description: 'Schooler-Kane Criteria for Tardive Dyskinesia (TD) — research diagnostic checklist with embedded AIMS, exclusion of other causes and TD subclassification.' },
  { key: 'twstrs', name: 'TWSTRS', subtitle: 'Cervical Dystonia', icon: Activity, gradient: 'from-rose-500 to-pink-600', category: ['movement'], description: 'TWSTRS — Toronto Western Spasmodic Torticollis Rating Scale; assesses cervical dystonia severity and disability.' },
  { key: 'simpsonAngus', name: 'Simpson-Angus', subtitle: 'EPS — Parkinsonism', icon: Activity, gradient: 'from-cyan-500 to-blue-600', category: ['movement'], description: 'Simpson-Angus Scale (SAS) — 10-item clinician rating of antipsychotic-induced parkinsonism. Mean ≥ 0.3 = clinically significant.' },
  { key: 'eprs', name: 'EPRS', subtitle: 'Extrapyramidal Symptoms', icon: Zap, gradient: 'from-yellow-500 to-amber-600', category: ['movement'], description: 'EPRS — Extrapyramidal Symptom Rating Scale (Chouinard); brief CGI form across the four EPS dimensions: parkinsonism, akathisia, dystonia, dyskinesia.' },
  { key: 'catatonia', name: 'Catatonia', subtitle: 'BFCRS + DSM-5', icon: Pause, gradient: 'from-cyan-500 to-teal-600', category: ['movement'], description: 'BFCRS — Bush-Francis Catatonia Rating Scale plus DSM-5 catatonia criteria.' },
  { key: 'five-two-one', name: '5-2-1 Criteria', subtitle: 'Advanced PD Identification', icon: AlertTriangle, gradient: 'from-purple-500 to-pink-500', category: ['movement'], description: '5-2-1 Criteria — Rule of thumb for identifying advanced PD: ≥5 levodopa doses, ≥2h off-time, or ≥1h dyskinesia daily.' },
  { key: 'anage-pd', name: 'ANAGE-PD', subtitle: 'Advanced PD Management', icon: Stethoscope, gradient: 'from-cyan-500 to-blue-600', category: ['movement'], description: 'ANAGE-PD — Clinician-based tool for timely identification and treatment of advanced PD with suboptimal symptom control.' },
  { key: 'd-dats', name: 'D-DATS', subtitle: 'DAT Eligibility Screening', icon: Gauge, gradient: 'from-emerald-500 to-green-600', category: ['movement'], description: 'D-DATS — Dutch DAT Screening Tool; identifies PD patients eligible for Device-Aided Therapy (DBS, LCIG, CSAI, LECIG).' },
  { key: 'stimulus-dbs', name: 'Stimulus DBS', subtitle: 'DBS Appropriateness', icon: Brain, gradient: 'from-amber-500 to-orange-600', category: ['movement'], description: 'Checklist for favourable and unfavourable factors in DBS candidate selection with copyable TXT report.' },

  // ─── Epilepsy & Seizures ───
  { key: 'ilae-seizure-classification', name: 'ILAE Seizure Classification', subtitle: '2025 Updated Guidelines', icon: Zap, gradient: 'from-fuchsia-500 to-cyan-500', category: ['epilepsy'], description: 'ILAE 2025 — Interactive guide to the updated classification of epileptic seizures with full taxonomic hierarchy, clinical descriptors, and diagnostic guidelines.' },
  { key: 'laep', name: 'LAEP', subtitle: 'Medication Side Effects', icon: Pill, gradient: 'from-cyan-500 to-blue-600', category: ['epilepsy'], description: 'LAEP — Likelihood of Adverse Effects Profile; self-report tool measuring side effects of antiseizure medications.' },
  { key: 'esgs', name: 'ESGS', subtitle: 'Surgery Outcome Prediction', icon: TrendingUp, gradient: 'from-emerald-500 to-teal-600', category: ['epilepsy'], description: 'ESGS — Epilepsy Surgery Grading Scale; predicts likelihood of seizure freedom after resective surgery for drug-resistant focal epilepsy.' },
  { key: 'cases', name: 'CASES Tool', subtitle: 'Surgery Appropriateness', icon: Search, gradient: 'from-purple-500 to-pink-600', category: ['epilepsy'], description: 'CASES — Clinical Appropriateness Scores; screening instrument to identify patients for specialized epilepsy surgery evaluation.' },
  { key: 'engel', name: 'Engel Scale', subtitle: 'Post-Surgical Outcome', icon: Activity, gradient: 'from-amber-500 to-orange-600', category: ['epilepsy'], description: 'Engel Scale — Standard classification for assessing seizure outcomes after epilepsy surgery.' },
  { key: 'sudep-7', name: 'SUDEP-7 Inventory', subtitle: 'SUDEP Risk Assessment', icon: AlertTriangle, gradient: 'from-red-500 to-orange-600', category: ['epilepsy'], description: 'SUDEP-7 Inventory — Risk stratification tool for Sudden Unexpected Death in Epilepsy based on 7 evidence-based factors.' },
  { key: 'sudep-safety', name: 'SUDEP Safety Checklist', subtitle: 'Risk Reduction Measures', icon: CheckCircle, gradient: 'from-orange-500 to-amber-600', category: ['epilepsy'], description: 'SUDEP Safety Checklist — Comprehensive implementation guide for evidence-based SUDEP risk reduction across 6 clinical domains.' },

  // ─── Sleep Disorders ───
  { key: 'epworth', name: 'Epworth Scale', subtitle: 'Daytime Sleepiness', icon: Pause, gradient: 'from-indigo-500 to-blue-600', category: ['sleep'], description: 'ESS — Epworth Sleepiness Scale; 8-item self-report of daytime sleepiness likelihood in various situations.' },
  { key: 'stop-bang', name: 'STOP-BANG', subtitle: 'Sleep Apnea Screening', icon: AlertTriangle, gradient: 'from-amber-500 to-orange-600', category: ['sleep'], description: 'STOP-BANG — Obstructive sleep apnea risk screening tool; 8 yes/no questions for rapid OSA risk assessment.' },
  { key: 'isi', name: 'ISI', subtitle: 'Insomnia Severity Index', icon: Pause, gradient: 'from-violet-500 to-purple-600', category: ['sleep'], description: 'ISI — Insomnia Severity Index; 7-item self-report measuring severity of insomnia symptoms, sleep dissatisfaction, and daytime interference.' },
  { key: 'berlin', name: 'Berlin', subtitle: 'Sleep Apnea Questionnaire', icon: AlertTriangle, gradient: 'from-rose-500 to-red-600', category: ['sleep'], description: 'Berlin Questionnaire — 11-item OSA screening across snoring, daytime sleepiness, and hypertension/BMI categories. High/low risk stratification.' },
  { key: 'psqi', name: 'PSQI', subtitle: 'Pittsburgh Sleep Quality Index', icon: Pause, gradient: 'from-sky-500 to-indigo-600', category: ['sleep'], description: 'PSQI — Pittsburgh Sleep Quality Index; 19-item self-report across 7 components assessing sleep quality over the past month. PSQI > 5 = poor sleep quality.' },
  { key: 'fosq', name: 'FOSQ', subtitle: 'Functional Outcomes of Sleep', icon: Activity, gradient: 'from-emerald-500 to-teal-600', category: ['sleep'], description: 'FOSQ — Functional Outcomes of Sleep Questionnaire; 30 items across 5 subscales measuring the impact of sleepiness on daily functioning.' },
  { key: 'irls', name: 'IRLS', subtitle: 'Restless Legs Scale', icon: Footprints, gradient: 'from-purple-500 to-violet-600', category: ['sleep'], description: 'IRLS — International Restless Legs Scale; 10-item clinician-rated scale assessing RLS symptom severity, frequency, and impact on sleep and mood.' },
  { key: 'asrs-sleep', name: 'ASRS', subtitle: 'Augmentation Severity', icon: TrendingUp, gradient: 'from-red-500 to-rose-600', category: ['sleep'], description: 'ASRS — Augmentation Severity Rating Scale for RLS patients on dopaminergic therapy. Assesses earlier onset, intensity increase, and symptom spread.' },
  { key: 'cataplexy', name: 'Cataplexy', subtitle: 'Narcolepsy Screening', icon: Zap, gradient: 'from-indigo-500 to-purple-600', category: ['sleep'], description: 'Cataplexy Questionnaire — 12-item screening for cataplexy in narcolepsy evaluation: emotional triggers, episode characteristics, and associated features.' },
  { key: 'sdq', name: 'SDQ', subtitle: 'Sleep Disorders Questionnaire', icon: ClipboardList, gradient: 'from-teal-500 to-cyan-600', category: ['sleep'], description: 'SDQ — Sleep Disorders Questionnaire; 30-item comprehensive screen across 5 domains: sleep apnea, insomnia, narcolepsy, parasomnias, and RLS/PLMD.' },

  // ─── Adverse Reactions ───
  { key: 'nms', name: 'NMS', subtitle: 'Malignant Syndrome', icon: ThermometerSun, gradient: 'from-red-600 to-rose-700', category: ['adverse'], description: 'NMS — Neuroleptic Malignant Syndrome assessment (rigidity, hyperthermia, autonomic instability, altered mental state).' },
  { key: 'lobarFunctions', name: 'Lobar Functions', subtitle: 'Cortical Localization', icon: Brain, gradient: 'from-indigo-500 to-violet-600', category: ['cognitive'], description: 'Bedside testing and localization of cerebral lobar functions: frontal, parietal, temporal, and occipital lobes.' },
  { key: 'acb', name: 'ACB Scale', subtitle: 'Anticholinergic Burden', icon: Pill, gradient: 'from-violet-500 to-indigo-600', category: ['cognitive'], description: 'Anticholinergic Burden calculator — add regular medicines (generic or brand) to total their anticholinergic scores (0–3 each). A total of 3 or more is linked to higher risk of cognitive impairment, falls and mortality in older adults.' },
  { key: 'hunter', name: 'Hunter Criteria', subtitle: 'Serotonin Syndrome', icon: FlaskConical, gradient: 'from-rose-500 to-pink-600', category: ['adverse'], description: 'Hunter Serotonin Toxicity Criteria — diagnostic decision rule for serotonin syndrome.' },
  { key: 'smarts', name: 'SMARTS', subtitle: 'Treatment Side Effects', icon: ClipboardList, gradient: 'from-orange-500 to-amber-500', category: ['adverse'], description: 'SMARTS — Systematic Monitoring of Adverse events Related to TreatmentS; patient-reported side-effect checklist.' },
  { key: 'adverseEffects', name: 'Adverse Effects', subtitle: 'Drug-Class Checklist', icon: Pill, gradient: 'from-fuchsia-500 to-purple-600', category: ['adverse'], description: 'Drug-class adverse-effect checklist for psychotropic medications.' },
  { key: 'antipsychotic-metabolic', name: 'Antipsychotic Metabolic', subtitle: 'BMI · WHtR · Risk Triage', icon: Pill, gradient: 'from-blue-500 to-indigo-600', category: ['adverse'], description: 'Antipsychotic metabolic syndrome tracker — BMI, waist-to-height ratio, drug-specific metabolic/cardiac/QTc risk, monitoring schedule, and adverse-event flags.' },
  { key: 'ssri-adverse', name: 'SSRI Adverse Events', subtitle: 'Metabolic · Sexual · Bleeding', icon: Pill, gradient: 'from-cyan-500 to-blue-600', category: ['adverse'], description: 'SSRI adverse events tracker — screen metabolic, sexual, bleeding, sleep, and discontinuation effects for common SSRIs with monitoring schedule and suggested actions.' },
  { key: 'fallRisk', name: 'Fall Risk', subtitle: 'STEADI, Morse & FRAT', icon: Footprints, gradient: 'from-orange-500 to-red-600', category: ['adverse'], description: 'Fall risk assessment combining CDC STEADI, Morse Fall Scale and FRAT (Falls Risk Assessment Tool).' },
  { key: 'chs', name: 'CHS', subtitle: 'Cannabinoid Hyperemesis', icon: ShieldAlert, gradient: 'from-emerald-500 to-teal-600', category: ['adverse'], description: 'CHS — Cannabinoid Hyperemesis Syndrome reference: pathophysiology, clinical phases, Rome IV criteria, and acute + long-term management.' },
  { key: 'somaticDelusions', name: 'Somatic Delusions', subtitle: 'Taxonomy & Decision Aid', icon: Brain, gradient: 'from-purple-500 to-fuchsia-600', category: ['psychosis'], description: 'Somatic delusions taxonomy — content themes (infestation, disease, organ decay, odor, Cotard, foreign body, functional), bizarreness, clinical context, and differential vs illness anxiety/SSD, somatic hallucinations, and BDD.' },

  // ─── Specialty / Misc ───
  { key: 'fibromyalgia', name: 'Fibromyalgia', subtitle: 'ACR 2010 (WPI + SSS)', icon: Activity, gradient: 'from-rose-500 to-pink-600', category: ['fibromyalgia'], description: 'ACR 2010 preliminary diagnostic criteria for fibromyalgia. Widespread Pain Index (WPI, 0–19) plus Symptom Severity Scale (SSS, 0–12) covering fatigue, waking unrefreshed, cognitive symptoms, and somatic symptom burden.' },
  { key: 'brain-fog', name: 'Brain Fog', subtitle: 'Clinical Algorithm', icon: Cloud, gradient: 'from-slate-500 to-indigo-600', category: ['brainfog'], description: 'Structured 8-step diagnostic algorithm for brain fog — confirm symptom, screen red flags, characterize history, categorize cause, order investigations, and generate an exportable clinical note.' },
];

const referenceKeyByAssessment: Partial<Record<AssessmentKey, string>> = {
  'mds-updrs': 'mdsUpdrs',
  'hoehn-yahr': 'hoehnYahr',
  'stop-bang': 'stopBang',
  'ilae-seizure-classification': 'ilaeSeizureClassification',
  'sudep-7': 'sudep7',
  'sudep-safety': 'sudepSafety',
  'five-two-one': 'fiveTwoOne',
  'anage-pd': 'anagePd',
  'd-dats': 'dDats',
  'stimulus-dbs': 'stimulusDbs',
  isi: 'isi',
  berlin: 'berlin',
  psqi: 'psqi',
  fosq: 'fosq',
  irls: 'irls',
  'asrs-sleep': 'asrsSleep',
  cataplexy: 'cataplexy',
  sdq: 'sdq',
  audit: 'audit',
  'audit-c': 'auditC',
  'alcohol-symptom-checklist': 'alcoholSymptomChecklist',
  'ciwa-ar': 'ciwaAr',
  sds: 'sds',
  ftnd: 'ftnd',
  'nicotine-scales': 'nicotineScales',
};

const getAssessmentReference = (key: AssessmentKey) =>
  ASSESSMENT_REFERENCES[referenceKeyByAssessment[key] ?? key];

const categoryLabels: Record<Category, { en: string; ml: string; icon: React.ElementType }> = {
  all: { en: 'All', ml: 'എല്ലാം', icon: ClipboardList },
  cognitive: { en: 'Cognitive', ml: 'കോഗ്നിറ്റീവ്', icon: Brain },
  mood: { en: 'Mood', ml: 'മൂഡ്', icon: Frown },
  personality: { en: 'Personality', ml: 'വ്യക്തിത്വം', icon: Heart },
  psychosis: { en: 'Psychosis', ml: 'സൈക്കോസിസ്', icon: Sparkles },
  adverse: { en: 'Adverse effects', ml: 'പ്രതികൂലം', icon: Pill },
  movement: { en: 'Movement', ml: 'ചലനം', icon: Activity },
  epilepsy: { en: 'Epilepsy', ml: 'എപിലപ്സി', icon: Zap },
  substance: { en: 'Substance & Internet Abuse', ml: 'ലഹരി & ഇന്റർനെറ്റ് ദുരുപയോഗം', icon: FlaskConical },
  sleep: { en: 'Sleep', ml: 'ഉറക്കം', icon: Pause },
  fibromyalgia: { en: 'Fibromyalgia', ml: 'ഫൈബ്രോമിയൽജിയ', icon: Heart },
  brainfog: { en: 'Brain Fog', ml: 'ബ്രെയിൻ ഫോഗ്', icon: Cloud },
};

const categoryOrder: Exclude<Category, 'all'>[] = ['cognitive', 'psychosis', 'mood', 'personality', 'substance', 'movement', 'epilepsy', 'sleep', 'adverse', 'fibromyalgia', 'brainfog'];

const categoryAccent: Record<Exclude<Category, 'all'>, string> = {
  cognitive: 'from-sky-400/10 to-indigo-400/5',
  mood: 'from-rose-300/10 to-amber-300/5',
  personality: 'from-pink-300/10 to-violet-300/5',
  adverse: 'from-rose-300/10 to-amber-300/5',
  movement: 'from-cyan-300/10 to-blue-300/5',
  epilepsy: 'from-fuchsia-300/10 to-cyan-300/5',
  substance: 'from-amber-300/10 to-orange-300/5',
  sleep: 'from-indigo-300/10 to-blue-300/5',
  psychosis: 'from-amber-300/10 to-fuchsia-300/5',
  fibromyalgia: 'from-rose-300/10 to-pink-300/5',
  brainfog: 'from-slate-300/10 to-indigo-300/5',
};

type Section = 'assessments' | 'results' | 'settings';

export const AssessmentSelector = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, language, setLanguage } = useLanguage();
  const { clearPatientInfo } = usePatientInfo();
  const { subscription, setShowPaywall, premiumSource, tier, demoTrialActive } = useSubscription();
  const dayCount = useDayCounter();
  const [selectedAssessment, setSelectedAssessment] = useState<AssessmentKey | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [deepLinkQuery, setDeepLinkQuery] = useState('');
  const [section, setSection] = useState<Section>('assessments');
  const [prevSection, setPrevSection] = useState<Section>('assessments');
  const [cdrScores, setCdrScores] = useState<Record<string, number>>({});
  const [fastStage, setFastStage] = useState<number | null>(null);

  // Switch to a section/tab, remembering the previous one so a "back" control
  // can return the user to the tab they came from.
  const goToSection = (next: Section, opts?: { replace?: boolean }) => {
    setSection((current) => {
      if (current !== next) setPrevSection(current);
      return next;
    });
    if (next === 'results') navigate('/history', { replace: opts?.replace ?? true });
    else if (next === 'settings') navigate('/settings', { replace: opts?.replace ?? true });
    else navigate('/', { replace: opts?.replace ?? true });
    window.scrollTo(0, 0);
  };

  // Back to the tab the user was on before the current one.
  const goBackToPrevTab = () => {
    goToSection(prevSection);
  };

  // Handle routing for deep links
  useEffect(() => {
    const path = location.pathname;
    const parts = path.split('/');
    
    if (path === '/history') setSection('results');
    else if (path === '/settings') setSection('settings');
    else if (path === '/glossary') {
      // Logic for glossary if needed
    }
    else if (path.startsWith('/assessment/')) {
      const id = parts[2] as AssessmentKey;
      if (id && id !== selectedAssessment) {
        setSelectedAssessment(id);
      }
    } else if (path === '/') {
      setSelectedAssessment(null);
      setSection('assessments');
    }
  }, [location.pathname]);

  // Sync section based on current selection for deep linked assessments
  useEffect(() => {
    if (selectedAssessment) {
      setSection('assessments');
    }
  }, [selectedAssessment]);

  // Spec §10: access is `isProSource(premiumSource)` or a trial that is still
  // running. Every route the app already honours passes through untouched, and
  // only the trial is scoped.
  //
  // `tier` alone is not enough to decide this. It is derived from the
  // `entitlements` table, which is empty for a paid web buyer, a store purchase
  // and the device-local demo — so all three read `tier: 'none'`. Keying the
  // lock on it would refuse exactly the people who had already paid, while
  // `AuthGuard` waved them in.
  const hasUnscopedAccess = isProSource(premiumSource) || demoTrialActive;
  const canOpen = (key: AssessmentKey) => hasUnscopedAccess || canOpenAssessment(key, tier);

  // Each questionnaire should default to English; user can toggle per-assessment.
  const openAssessment = (key: AssessmentKey) => {
    if (!canOpen(key)) {
      setShowPaywall(true);
      return;
    }
    setLanguage('en');
    setSelectedAssessment(key);
    navigate(`/assessment/${key}`, { replace: false });
    window.scrollTo(0, 0);
  };

  const handleBackToMenu = () => {
    clearPatientInfo();
    setLanguage('en');
    setSelectedAssessment(null);
    setDeepLinkQuery('');
    navigate('/', { replace: true });
    window.scrollTo(0, 0);
  };

  const filteredAssessments = useMemo(() => {
    let filtered = assessments;


    if (activeCategory !== 'all') {
      filtered = filtered.filter(a => a.category.includes(activeCategory));
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(a =>
        a.name.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q)
      );
    }
    return filtered;
  }, [activeCategory, searchQuery, subscription?.priceId]);

  // Substance category has 11 tools — use 6 columns so they fit in 2 lines (6+5).
  const gridClass = activeCategory === 'substance'
    ? 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4'
    : 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4';

  // Search the cognitive syndromes & frontal-lobe-tests reference library
  const syndromeMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const syn = cognitiveSyndromes
      .filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        (s.etymology?.toLowerCase().includes(q) ?? false) ||
        (s.clinicalNote?.toLowerCase().includes(q) ?? false)
      )
      .slice(0, 8)
      .map(s => ({ kind: 'syndrome' as const, id: s.id, name: s.name, hint: s.category, description: s.description }));
    const tests = frontalLobeTests
      .filter(t =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.domain.toLowerCase().includes(q)
      )
      .slice(0, 4)
      .map(t => ({ kind: 'test' as const, id: t.id, name: t.name, hint: t.domain, description: t.description }));
    return [...syn, ...tests];
  }, [searchQuery]);

  const openSyndromeReference = (term: string) => {
    setLanguage('en');
    setDeepLinkQuery(term);
    setSelectedAssessment('cognitiveSyndromes');
  };

  // Render selected assessment
  const selectedLocked = !!selectedAssessment && !canOpen(selectedAssessment);

  if (selectedLocked) {
    // A deep link sets `selectedAssessment` directly, so the click path never
    // runs. Without this, typing an assessment's URL opens it for anyone.
    return (
      <div className="fixed inset-0 z-50 bg-background flex items-center justify-center p-4">
        <div className="max-w-sm text-center space-y-4">
          <Lock className="h-8 w-8 mx-auto text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            This assessment is part of Cognito Pro.
          </p>
          <Button className="min-h-[44px] w-full" onClick={() => setShowPaywall(true)}>
            See plans
          </Button>
          <Button variant="outline" className="min-h-[44px] w-full" onClick={handleBackToMenu}>
            {t('backToMenu')}
          </Button>
        </div>
      </div>
    );
  }

  if (selectedAssessment) {
    const wrapWithBack = (component: React.ReactNode) => (
      <motion.div
        key={selectedAssessment}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        // NOTE: horizontal slide-in (`initial/exit x: 100%`) and swipe-to-dismiss were removed because
        // they made every assessment page slide side-to-side and captured taps on Next/Previous
        // buttons as drag gestures (buttons "didn't work"). Fade transition only.
        className="fixed inset-0 z-50 bg-background overflow-y-auto"
      >
        <div className="fixed left-3 z-30 print:hidden flex items-center gap-2 top-[max(0.75rem,env(safe-area-inset-top))]">
          <Button
            variant="outline"
            onClick={handleBackToMenu}
            className="flex items-center gap-2 bg-background/80 backdrop-blur-sm shadow-md"
            size="sm"
          >
            <Home className="h-4 w-4" />
            <span className="hidden sm:inline">{t('backToMenu')}</span>
          </Button>
        </div>
        <div className="flex flex-col items-center w-full">
          <div className="max-w-4xl mx-auto w-full px-4">
            <ResultSummaryProvider key={selectedAssessment}>
              <Suspense fallback={<div role="status" aria-live="polite" className="py-16 text-center text-muted-foreground">Loading…</div>}>
                {component}
              </Suspense>
            </ResultSummaryProvider>
          </div>
        </div>
      </motion.div>
    );

    const psychosisKeys: Record<string, keyof typeof PSYCHOSIS_SCALES> = {
      bprs: 'bprs',
      sapsSans: 'sapsSans',
      crdpss: 'crdpss',
      sops: 'sops',
      psyrats: 'psyrats',
      vagus: 'vagus',
    };
    if (selectedAssessment in psychosisKeys) {
      const allKeys = Object.keys(psychosisKeys) as AssessmentKey[];
      const currentIndex = allKeys.indexOf(selectedAssessment);
      const onPrevious = currentIndex > 0 ? () => openAssessment(allKeys[currentIndex - 1]) : undefined;
      const onNext = currentIndex < allKeys.length - 1 ? () => openAssessment(allKeys[currentIndex + 1]) : undefined;

      return wrapWithBack(
        <PsychosisScaleAssessment
          scale={PSYCHOSIS_SCALES[psychosisKeys[selectedAssessment]]}
          onBack={handleBackToMenu}
          onPrevious={onPrevious}
          onNext={onNext}
        />
      );
    }

    if (selectedAssessment === 'adhdScreener') {
      return wrapWithBack(
        <AdhdScreenerLanding onBack={handleBackToMenu} />
      );
    }

    if (selectedAssessment === 'dpdr') {
      return wrapWithBack(
        <DpdrLanding onBack={handleBackToMenu} />
      );
    }

    if (selectedAssessment === 'asrs6' || selectedAssessment === 'asrs18' || selectedAssessment === 'vanderbilt') {
      return wrapWithBack(
        <PsychosisScaleAssessment
          scale={ADHD_SCREENERS[selectedAssessment]}
          onBack={handleBackToMenu}
        />
      );
    }

    const withOnBack: Record<string, boolean> = {
      adhd: true, msibpd: true, hamd: true, hama: true, pss: true,
      dementia: true, catatonia: true, stressScreening: true,
      fallRisk: true, miniace: true, nms: true, mmpi: true, adam: true,
      hunter: true, smarts: true, adverseEffects: true, lobarFunctions: true, occipitalTesting: true, foodNoiseScale: true, cognitiveSyndromes: true,
      callosal: true,
      mse: true,
      moca: true,
      consciousness: true,
      substance: true,
      iqcode: true,
      acb: true,
      bdi: true, ybocs: true, ipde: true, cage: true, cows: true,
      simpsonAngus: true, eprs: true, panss: true,
      'mds-updrs': true, 'hoehn-yahr': true, aims: true, 'schooler-kane': true, twstrs: true,
      epworth: true, 'stop-bang': true,
      'ilae-seizure-classification': true, laep: true, esgs: true, cases: true, engel: true,
      'five-two-one': true, 'anage-pd': true, 'd-dats': true, 'stimulus-dbs': true,
      'sudep-7': true, 'sudep-safety': true,
      isi: true, berlin: true, psqi: true, fosq: true, irls: true, 'asrs-sleep': true, cataplexy: true, sdq: true,
      audit: true,
      'audit-c': true,
      'alcohol-symptom-checklist': true,
      'alcohol-screening-approach': true,
      'alcohol-units': true,
      'smds-sf': true,
      ftnd: true,
      'nicotine-scales': true,
      'antipsychotic-metabolic': true,
      'ssri-adverse': true,
      'chs': true,
      somaticDelusions: true,
      'combined-cognitive': true,
      'brain-fog': true,
      'late-onset-psychosis': true,
      fibromyalgia: true,
      'opd-psych-eval': true,
      'adhd-outpatient': true,
      'pid5-unified': true,
      triage: true,
      cdr: true,
      fast: true,
      'ciwa-ar': true,
      daphne6: true, minicog: true, hare: true, tulia: true,
      fab: true, pcl5: true, delusions: true,
      sds: true,
    };

    if (withOnBack[selectedAssessment]) {
      if (selectedAssessment === 'cognitiveSyndromes') {
        return wrapWithBack(
          <CognitiveSyndromesAssessment onBack={handleBackToMenu} initialSearchQuery={deepLinkQuery} />
        );
      }
      const ComponentMap: Record<string, React.ComponentType<any>> = {
        adhd: AdhdAssessment,
        msibpd: MsiBpdAssessment,
        hamd: HamdAssessment,
        hama: HamaAssessment,
        pss: PssAssessment,
        dementia: DementiaAssessment,
        catatonia: CatatoniaAssessment,
        stressScreening: StressScreeningAssessment,
        fallRisk: FallRiskAssessment,
        miniace: MiniAceAssessment,
        nms: NmsAssessment,
        mmpi: MmpiAssessment,
        adam: AdamAssessment,
        hunter: HunterAssessment,
        lobarFunctions: LobarFunctionsAssessment,
        smarts: SmartsAssessment,
        adverseEffects: AdverseEffectsAssessment,
        callosal: CallosalAssessment,
        mse: MseAssessment,
        moca: CcsaAssessment,
        consciousness: ConsciousnessAssessment,
        substance: SubstanceAssessment,
        iqcode: IqcodeAssessment,
        acb: AcbAssessment,
        bdi: BdiAssessment,
        ybocs: YbocsAssessment,
        ipde: IpdeAssessment,
        'pid5-unified': Pid5UnifiedAssessment,
        cage: CageAssessment,
        cows: CowsAssessment,
        simpsonAngus: SimpsonAngusAssessment,
        eprs: EprsAssessment,
        panss: PanssAssessment,
        'mds-updrs': MdsUpdrsAssessment,
        'hoehn-yahr': HoehnYahrAssessment,
        aims: AimsAssessment,
        'schooler-kane': SchoolerKaneAssessment,
        twstrs: TwstrsAssessment,
        epworth: EpworthAssessment,
        'stop-bang': StopBangAssessment,
        'ilae-seizure-classification': IlaeSeizureClassificationAssessment,
        laep: LaepAssessment,
        esgs: EsgsAssessment,
        cases: CasesToolAssessment,
        engel: EngelScaleAssessment,
        'five-two-one': FiveTwoOneCriteriaAssessment,
        'anage-pd': AnagePdAssessment,
        'd-dats': DDatsAssessment,
        'stimulus-dbs': StimulusDbsAssessment,
        'sudep-7': Sudep7InventoryAssessment,
        'sudep-safety': SudepSafetyChecklistAssessment,
        isi: IsiAssessment,
        berlin: BerlinAssessment,
        psqi: PsqiAssessment,
        fosq: FosqAssessment,
        irls: IrlsAssessment,
        'asrs-sleep': AsrsAssessment,
        cataplexy: CataplexyAssessment,
        sdq: SdqAssessment,
        audit: AuditAssessment,
        'audit-c': AuditCAssessment,
        'alcohol-symptom-checklist': AlcoholSymptomChecklist,
        'alcohol-screening-approach': AlcoholUseScreeningApproach,
        'alcohol-units': AlcoholUnitsCalculator,
        'smds-sf': SmdsSfAssessment,
        ftnd: (props: any) => <TobaccoNicotineDependence {...props} initialTab="ftnd" />,
        'nicotine-scales': (props: any) => <TobaccoNicotineDependence {...props} />,
        'antipsychotic-metabolic': AntipsychoticMetabolicAssessment,
        'ssri-adverse': SsriAdverseEventsAssessment,
        chs: ChsAssessment,
        somaticDelusions: SomaticDelusionsAssessment,
        'combined-cognitive': CombinedCognitiveAssessment,
        'brain-fog': BrainFogAssessment,
        'late-onset-psychosis': LateOnsetPsychosisAssessment,
        fibromyalgia: FibromyalgiaAssessment,
        'opd-psych-eval': OpdPsychEvalAssessment,
        'adhd-outpatient': AdhdOutpatientFlowAssessment,
        triage: PsychiatricTriageAssessment,
        'ciwa-ar': (props: any) => <SubstanceAssessment {...props} initialTab="ciwa" />,
        sds: (props: any) => <SubstanceAssessment {...props} initialTab="sds" />,
        cdr: (props: any) => (
          <CdrAssessment
            {...props}
            scores={cdrScores}
            fastStage={fastStage}
            onScoresChange={setCdrScores}
          />
        ),
        fast: (props: any) => (
          <FastAssessment 
            {...props} 
            cdrScores={cdrScores} 
            stage={fastStage}
            onStageChange={setFastStage} 
          />
        ),
        daphne6: (props: any) => <Daphne6Assessment {...props} />,
      };

      const wrapMap: Record<string, React.ReactNode> = {
        minicog: <MiniCogAssessment />,
        hare: <HareAssessment />,
        tulia: <TuliaAssessment onBack={handleBackToMenu} />,
        fab: <FabAssessment />,
        pcl5: <Pcl5Assessment />,
        delusions: <DelusionsAssessment />,
      };

      const Comp = ComponentMap[selectedAssessment];
      if (Comp) {
        return wrapWithBack(
          <Comp onBack={handleBackToMenu} />
        );
      }

      return wrapWithBack(
        wrapMap[selectedAssessment]
      );
    }
  }

  // Main shell — sticky header + three top-level sections (Assessments / Results / Settings)
  const sectionTitles: Record<Section, { en: string; ml: string }> = {
    assessments: { en: 'Assessments', ml: 'വിലയിരുത്തലുകൾ' },
    results: { en: 'Results', ml: 'ഫലങ്ങൾ' },
    settings: { en: 'Settings', ml: 'ക്രമീകരണങ്ങൾ' },
  };

  return (
    <>
      <AnimatePresence mode="popLayout">
        <motion.div
          key={selectedAssessment ? 'assessment-active' : 'home'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="min-h-screen flex w-full bg-gradient-to-br from-background to-secondary dark:from-background dark:to-background overflow-x-hidden"
        >
        <LanguageToggle />

        <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
          {/* Sticky header */}
          <header className="sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-border px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 w-full">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-2 mb-3">
                <Brain className="h-6 w-6 text-primary shrink-0" />
                <h1 className="text-lg sm:text-2xl font-bold text-foreground truncate">
                  {language === 'en' ? sectionTitles[section].en : sectionTitles[section].ml}
                </h1>
                {section === 'assessments' && (
                  <span className="ml-auto text-xs text-muted-foreground hidden lg:inline">
                    {language === 'en' ? categoryLabels[activeCategory].en : categoryLabels[activeCategory].ml}
                  </span>
                )}
                {section === 'assessments' && (
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary border border-primary/20"
                  >
                    <ClipboardCheck className="h-3.5 w-3.5" />
                    {language === 'en'
                      ? `${assessments.length} tests`
                      : `${assessments.length} പരീക്ഷണങ്ങൾ`}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setShowPaywall(true)}
                  aria-label="Open subscription plans"
                  className={`${section === 'assessments' ? '' : 'ml-auto '}inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-primary px-3 text-xs font-bold text-primary-foreground shadow-sm transition hover:opacity-90 active:scale-95`}
                >
                  <Crown className="h-3.5 w-3.5" />
                  {isProSource(premiumSource) ? 'Pro' : 'Upgrade'}
                </button>
              </div>

              {/* Tab bar — switch between sections, with a back-to-previous-tab button */}
              <div className="mb-3">
                <SectionTabs
                  section={section}
                  onSectionChange={goToSection}
                  showBack
                  onBack={goBackToPrevTab}
                  tests={assessments.map((a) => ({
                    key: a.key,
                    name: a.name,
                    subtitle: a.subtitle,
                    group: (() => {
                      const primary = (a.category as Category[]).find((c) => c !== 'all') ?? 'cognitive';
                      return categoryLabels[primary] ? { en: categoryLabels[primary].en, ml: categoryLabels[primary].ml } : undefined;
                    })(),
                  }))}
                  onTestSelect={(key) => openAssessment(key as AssessmentKey)}
                />
              </div>

              {/* Quick search — jump straight to an assessment or cognitive syndrome */}
              {section === 'assessments' && (
                <div className="flex flex-col sm:flex-row gap-3 items-center">
                  <MiniAppSearch onSearch={(q) => { setSearchQuery(q); }} />
                  <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                    <ModeToggle />
                    <GlossaryDialog />
                  </div>
                </div>
              )}
            </div>
          </header>

            <main
            className="flex-1 w-full mx-auto px-4 py-4 space-y-4 pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:pb-8 flex flex-col items-center"
          >

            {section === 'results' && (
              <div className="w-full max-w-4xl">
                <ResultsView onOpenAssessment={(k) => openAssessment(k as AssessmentKey)} />
              </div>
            )}
            {section === 'settings' && (
              <div className="w-full max-w-4xl">
                <SettingsView />
              </div>
            )}

            {section === 'assessments' && (
              <div className="w-full max-w-4xl space-y-4">
                {/* Ad Banner for free users */}
                <AdBanner />

                {/* Hero banner — only when no search/filter */}
                {!searchQuery.trim() && activeCategory === 'all' && (
                  <div className="relative overflow-hidden rounded-2xl border border-border shadow-lg dark:border-primary/20 bg-card">
                    <img
                      src={cognitoHero}
                      alt={language === 'en' ? 'Clinician using Cognito on a tablet' : 'ടാബ്‌ലെറ്റിൽ Cognito ഉപയോഗിക്കുന്ന ക്ലിനിക്‌ഷ്യൻ'}
                      className="w-full h-auto block opacity-95"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-start pt-8 bg-gradient-to-b from-black/60 via-black/20 to-transparent rounded-2xl gap-4">
                      <h2 className="text-3xl sm:text-4xl font-extrabold text-white text-center px-4 leading-tight max-w-sm whitespace-pre-line drop-shadow-2xl">
                        {language === 'en'
                          ? 'Neuropsychiatric\nEvaluation Companion'
                          : 'വിരിയറ്റ ഗ്രൂപ്പിനും\nവിലയിരുത്തലും'}
                      </h2>
                      <div className="flex items-center gap-3 px-4">
                        <span className="text-2xl font-bold text-white drop-shadow">Cognito</span>
                      </div>
                      <Button
                        onClick={() => openAssessment('triage')}
                        className="bg-primary hover:bg-primary/90 text-white font-bold rounded-full px-8 py-6 h-auto shadow-2xl transition-transform active:scale-95 flex items-center gap-2 group border-2 border-white/20"
                      >
                        <Shield className="h-5 w-5" />
                        <span>{language === 'en' ? 'Try Psychiatric Triage' : 'സൈക്യാട്രിക് ട്രയേജ് പരീക്ഷിക്കുക'}</span>
                        <ArrowRight className="h-5 w-5 ml-1 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </div>
                    <div className="sr-only">
                      {language === 'en'
                        ? 'Understand the brain and track progress. Scientifically validated neuropsychiatric assessments — confidential, multilingual, and clinician-ready.'
                        : 'മസ്തിഷ്കം മനസ്സിലാക്കുക, പുരോഗതി രേഖപ്പെടുത്തുക. ശാസ്ത്രീയമായി സാധൂകരിച്ച ന്യൂറോസൈക്യാട്രിക് വിലയിരുത്തലുകൾ — രഹസ്യാത്മകവും ബഹുഭാഷയും ക്ലിനിക്കൽ-റെഡിയും.'}
                    </div>
                  </div>
                )}

                {/* Featured: Psychiatric Triage Mini-App */}
                {!searchQuery.trim() && activeCategory === 'all' && (
                  <div className="relative group overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-blue-600/10 to-indigo-700/10 p-1 transition-all duration-300 hover:border-primary/40 hover:shadow-lg">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-indigo-700/5 to-transparent animate-pulse pointer-events-none" />
                    <button
                      onClick={() => openAssessment('triage')}
                      className="relative w-full flex flex-col sm:flex-row items-center gap-4 bg-card rounded-xl p-4 sm:p-5 transition-transform duration-200 active:scale-[0.99]"
                    >
                      <div className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 shadow-lg shadow-blue-500/20">
                        <Shield className="h-7 w-7 sm:h-8 sm:w-8 text-foreground" />
                      </div>
                      <div className="flex-1 text-center sm:text-left">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-1">
                          <h3 className="text-xl font-bold text-foreground leading-tight">
                            {language === 'en' ? 'Psychiatric Triage' : 'സൈക്യാട്രിക് ട്രയേജ്'}
                          </h3>
                          <span className="inline-flex w-fit mx-auto sm:mx-0 items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary/10 text-primary border border-primary/20 uppercase tracking-wider">
                            {language === 'en' ? 'Featured' : 'ഫീച്ചർ ചെയ്തത്'}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                          {language === 'en' 
                            ? 'Comprehensive clinical decision support for safety, psychosis, mood, anxiety, ADHD, and substance use routing.' 
                            : 'സുരക്ഷ, സൈക്കോസിസ്, മൂഡ്, ഉത്കണ്ഠ, ADHD, മയക്കുമരുന്ന് ഉപയോഗം എന്നിവയ്ക്കായുള്ള സമഗ്രമായ ക്ലിനിക്കൽ തീരുമാന പിന്തുണ.'}
                        </p>
                      </div>
                      <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted/50 text-muted-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <ArrowRight className="h-5 w-5" />
                      </div>
                    </button>
                  </div>
                )}

                {/* Reference library matches */}
                {searchQuery.trim() && syndromeMatches.length > 0 && (
                  <div className="rounded-2xl border border-primary/20 bg-primary/5 p-3">
                    <div className="flex items-center gap-2 mb-2 px-1">
                      <BookOpen className="h-4 w-4 text-primary" />
                      <span className="text-xs font-semibold text-primary uppercase tracking-wide">
                        {language === 'en' ? 'Found in reference library' : 'റഫറൻസ് ലൈബ്രറിയിൽ കണ്ടെത്തി'}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {syndromeMatches.map((m) => (
                        <button
                          key={`${m.kind}-${m.id}`}
                          onClick={() => openSyndromeReference(m.name)}
                          className="group flex items-start gap-2 text-left p-3 rounded-xl bg-card border border-border hover:border-primary/40 hover:shadow-sm transition-all"
                        >
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-sm font-semibold text-foreground">{m.name}</span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-secondary text-muted-foreground">
                                {m.hint}
                              </span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                              {m.description}
                            </p>
                          </div>
                          <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0 mt-0.5 transition-colors" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Assessment grid — grouped by category when browsing All; banner + grid when filtered */}
                <TooltipProvider delayDuration={200}>
                  {(() => {
                    const neonColorPalette = [
                      { glow: 'glow-neon-magenta', bg: 'from-fuchsia-600 to-black', icon: 'rgba(255,0,255,0.8)' }, // Magenta
                      { glow: 'glow-neon-blue', bg: 'from-cyan-600 to-black', icon: 'rgba(0,255,255,0.8)' }, // Cyan
                      { glow: 'glow-neon-pink', bg: 'from-rose-600 to-black', icon: 'rgba(255,0,110,0.8)' }, // Pink
                      { glow: '', bg: 'from-lime-600 to-black', icon: 'rgba(0,255,0,0.8)', customGlow: 'box-shadow: 0_0_10px_rgba(0,255,0,0.5), 0_0_20px_rgba(0,255,0,0.3)' }, // Lime Green
                      { glow: '', bg: 'from-orange-600 to-black', icon: 'rgba(255,165,0,0.8)', customGlow: 'box-shadow: 0_0_10px_rgba(255,165,0,0.5), 0_0_20px_rgba(255,165,0,0.3)' }, // Orange
                      { glow: '', bg: 'from-violet-600 to-black', icon: 'rgba(139,92,246,0.8)', customGlow: 'box-shadow: 0_0_10px_rgba(139,92,246,0.5), 0_0_20px_rgba(139,92,246,0.3)' }, // Violet
                      { glow: '', bg: 'from-red-600 to-black', icon: 'rgba(255,0,0,0.8)', customGlow: 'box-shadow: 0_0_10px_rgba(255,0,0,0.5), 0_0_20px_rgba(255,0,0,0.3)' }, // Red
                      { glow: '', bg: 'from-yellow-500 to-black', icon: 'rgba(255,255,0,0.8)', customGlow: 'box-shadow: 0_0_10px_rgba(255,255,0,0.5), 0_0_20px_rgba(255,255,0,0.3)' }, // Yellow
                    ];

                    const renderTile = (a: AssessmentInfo, index: number) => {
                      const Icon = a.icon;
                      const color = neonColorPalette[index % neonColorPalette.length];
                      const reference = getAssessmentReference(a.key);
                      const locked = !canOpen(a.key);

                      return (
                        <Tooltip key={a.key}>
                          <TooltipTrigger asChild>
                            <button
                              onClick={() => openAssessment(a.key)}
                              className="group w-full flex flex-col items-center justify-center text-center p-4 rounded-2xl transition-all border bg-card hover:bg-accent/40 active:scale-[0.98] h-full"
                            >
                              <div
                                className={`shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br ${color.bg} flex items-center justify-center border mb-3`}
                                style={{ borderColor: color.icon }}
                              >
                                <Icon className="h-8 w-8 text-foreground" style={{ filter: `drop-shadow(0 0 8px ${color.icon})` }} />
                              </div>
                              <div className="w-full">
                                <h4 className="text-sm sm:text-base font-bold text-foreground leading-snug line-clamp-2 mb-1">
                                  {a.name}
                                </h4>
                                <p className="text-[10px] sm:text-xs text-muted-foreground leading-snug truncate">
                                  {a.subtitle}
                                </p>
                                {locked && (
                                  <span className="mt-2 inline-flex items-center gap-1 rounded-md bg-muted px-1.5 py-0.5 text-[9px] font-semibold text-muted-foreground">
                                    <Lock className="h-2.5 w-2.5" />
                                    Pro
                                  </span>
                                )}
                                {reference && (
                                  <div className="mt-2 flex justify-center">
                                    <span className="inline-flex items-center gap-1 rounded-md bg-primary/15 px-1.5 py-0.5 text-[9px] font-semibold text-primary">
                                      <BookOpen className="h-2.5 w-2.5" />
                                      Ref
                                    </span>
                                  </div>
                                )}
                              </div>
                            </button>
                          </TooltipTrigger>
                          <TooltipContent side="top" className="max-w-xs text-xs leading-relaxed">
                            <div className="space-y-2">
                              <p>{a.description}</p>
                              {locked && (
                                <p className="text-xs font-medium text-foreground">
                                  Part of Cognito Pro.
                                </p>
                              )}
                              {reference && (
                                <p className="border-t border-border pt-2 text-muted-foreground">
                                  <span className="font-semibold text-foreground">Citation: </span>
                                  {reference.citation}
                                </p>
                              )}
                            </div>
                          </TooltipContent>
                        </Tooltip>
                      );
                    };


                    const categoryBannerImage: Partial<Record<Exclude<Category, 'all'>, string>> = {
                      cognitive: catCognitive,
                      mood: catMood,
                      personality: catPersonality,
                      substance: catSubstance,
                      movement: catMovement,
                      epilepsy: catEpilepsy,
                      sleep: catSleep,
                      adverse: catAdverse,
                      psychosis: catPsychosis,
                      fibromyalgia: catFibromyalgia,
                      brainfog: catBrainfog,
                    };

                    const renderCategoryBanner = (cat: Exclude<Category, 'all'>, count: number) => {
                      const CatIcon = categoryLabels[cat].icon;
                      const bannerImg = categoryBannerImage[cat];
                      return (
                        <div className={`relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br ${categoryAccent[cat]} mb-5 h-40 sm:h-48 dark:shadow-inner dark:shadow-primary/5`}>
                          {bannerImg && (
                            <img
                              src={bannerImg}
                              alt=""
                              aria-hidden
                              className="absolute inset-0 w-full h-full object-cover"
                              loading="lazy"
                            />
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />
                          <div className="relative h-full flex flex-col justify-end p-6 sm:p-8">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 mb-2">
                              <CatIcon className="h-6 w-6 text-white shrink-0" />
                              <h3 className="min-w-0 flex-1 basis-[min(100%,12rem)] text-xl sm:text-3xl font-bold text-white drop-shadow">
                                {language === 'en' ? categoryLabels[cat].en : categoryLabels[cat].ml}
                              </h3>
                              <span className="shrink-0 text-sm font-semibold px-3 py-1 rounded-full bg-primary/90 text-white tabular-nums whitespace-nowrap">
                                {count} assessments
                              </span>
                            </div>
                            <p className="text-sm sm:text-base text-white/90 max-w-2xl drop-shadow">
                              {language === 'en'
                                ? (({
                                    cognitive: 'Memory, attention, executive function and dementia screens.',
                                    mood: 'Depression, anxiety, stress, trauma and related affective scales.',
                                    personality: 'Personality structure and disorder screening tools.',
                                    adverse: 'Adverse drug reactions, side-effect monitoring and safety risk tools.',
                                    movement: 'Parkinsonism, dyskinesia, dystonia and catatonia movement assessments.',
                                    epilepsy: 'Seizure classification, epilepsy surgery, medication effects and SUDEP tools.',
                                    substance: 'Alcohol, opioid, withdrawal, dependence and problematic internet/social media use screens.',
                                    sleep: 'Daytime sleepiness and obstructive sleep apnea screening.',
                                    psychosis: 'Positive, negative and prodromal symptom assessments.',
                                    fibromyalgia: 'Chronic pain and fibromyalgia diagnostic criteria.',
                                    brainfog: 'Clinical framework for evaluating cognitive fog and post-viral syndromes.',
                                  } as Record<string, string>)[cat] || '')
                                : ''}
                            </p>
                          </div>
                        </div>
                      );
                    };

                    // Filtered or searching → flat grid (with optional single banner)
                    if (searchQuery.trim() || activeCategory !== 'all') {
                      if (filteredAssessments.length === 0) {
                        return (
                          <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in slide-in-from-top-4">
                            <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
                              <Search className="h-8 w-8 text-muted-foreground" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">No matching tools found</h3>
                            <p className="text-muted-foreground max-w-sm">
                              We couldn't find any assessments matching "{searchQuery}". Try adjusting your keywords or category.
                            </p>
                            <Button 
                              variant="link" 
                              onClick={() => setSearchQuery('')}
                              className="mt-4 text-primary"
                            >
                              Clear search query
                            </Button>
                          </div>
                        );
                      }
                      return (
                        <>
                          {activeCategory !== 'all' && !searchQuery.trim() &&
                            renderCategoryBanner(
                              activeCategory as Exclude<Category, 'all'>,
                              filteredAssessments.length,
                            )}
                          <div className={gridClass}>
                            {filteredAssessments.map((a, idx) => renderTile(a, idx))}
                          </div>
                        </>
                      );
                    }

                    // Browsing all → grouped by category, each in a collapsible accordion
                    // (collapsed by default — assessments only appear when the heading is clicked)
                    return (
                      <Accordion type="multiple" className="space-y-4">
                        {categoryOrder.map((cat) => {
                          const items = assessments.filter((a) => a.category.includes(cat));
                          if (items.length === 0) return null;
                          return (
                            <AccordionItem
                              key={cat}
                              value={cat}
                              className="rounded-2xl border border-border bg-card overflow-hidden"
                            >
                              <AccordionTrigger className="px-0 hover:no-underline">
                                {renderCategoryBanner(cat, items.length)}
                              </AccordionTrigger>
                              <AccordionContent className="px-4 pb-4">
                                <div className={cat === 'substance'
                                  ? 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4'
                                  : 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4'}>
                                  {items.map((a, idx) => renderTile(a, idx))}
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          );
                        })}
                      </Accordion>
                    );
                  })()}
                </TooltipProvider>


                {filteredAssessments.length === 0 && syndromeMatches.length === 0 && (
                  <div className="text-center py-16 text-muted-foreground">
                    <Search className="h-10 w-10 mx-auto mb-3 opacity-40" />
                    <p className="text-sm">
                      {language === 'en' ? 'No matches found' : 'പൊരുത്തങ്ങളൊന്നും കണ്ടെത്തിയില്ല'}
                    </p>
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
        </motion.div>
      </AnimatePresence>

      <MobileBottomNav
        section={section}
        onSectionChange={goToSection}
        tests={assessments.map((a) => ({
          key: a.key,
          name: a.name,
          subtitle: a.subtitle,
          group: (() => {
            const primary = (a.category as Category[]).find((c) => c !== 'all') ?? 'cognitive';
            return categoryLabels[primary] ? { en: categoryLabels[primary].en, ml: categoryLabels[primary].ml } : undefined;
          })(),
        }))}
        onTestSelect={(key) => openAssessment(key as AssessmentKey)}
      />


      
      {!navigator.onLine && (
        <div className="fixed inset-0 z-[100] bg-background">
          <OfflineFallback />
        </div>
      )}
    </>
  );
};
