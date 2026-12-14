/**
 * Practical Bedside Frontal Lobe Examination Checklist and the inline
 * Frontal Assessment Battery (FAB) quick-entry card shown in the Frontal tab
 * of the Lobar Functions assessment.
 *
 * All wording is the author's (Dr Boby Varkey) verbatim text. Do not add
 * descriptions, cut-offs or interpretations that are not in the source.
 */

export interface FrontalFinding {
  id: string;
  name: string;
  /** Brief definition / bedside examination method, shown unless explanations are hidden. */
  description: string;
}

export interface FrontalChecklistDomain {
  id: string;
  number: number;
  name: string;
  /** Anatomical network line. */
  subtitle: string;
  findings: FrontalFinding[];
}

export interface FrontalFabItem {
  number: number;
  domain: string;
  test: string;
}

export const FRONTAL_BEDSIDE_CHECKLIST = {
  title: 'Practical Bedside Frontal Lobe Examination Checklist',
  intro: 'Select the positive clinical findings. Brief definitions and bedside examination methods are included for clinical reference.',
  assessmentLabel: 'Frontal lobe clinical assessment',
  counterLabel: 'Positive findings selected',
  hideExplanationsLabel: 'Hide explanations',
  showExplanationsLabel: 'Show explanations',
  observationsLabel: 'Additional observations and clinical impression',
  summaryHeading: 'Clinical findings summary',
  emptySummary: 'No positive findings selected.',
  copyLabel: 'Copy clinical report',
  generateLabel: 'Generate clinical impression',
  resetLabel: 'Reset',
  domains: [
    {
      id: "behaviour-and-motivation",
      number: 1,
      name: "Behaviour and motivation",
      subtitle: "Orbitofrontal and medial frontal circuits",
      findings: [
        { id: "behaviour-and-motivation--apathy", name: "Apathy", description: "Reduced motivation and goal-directed activity." },
        { id: "behaviour-and-motivation--abulia", name: "Abulia", description: "Marked reduction in initiative; requires repeated prompting." },
        { id: "behaviour-and-motivation--aspontaneity", name: "Aspontaneity", description: "Reduced spontaneous speech and movement." },
        { id: "behaviour-and-motivation--disinhibition", name: "Disinhibition", description: "Loss of social restraints and inhibitory control." },
        { id: "behaviour-and-motivation--impulsivity", name: "Impulsivity", description: "Actions without consideration of consequences." },
        { id: "behaviour-and-motivation--moria", name: "Moria", description: "Childish euphoria and inappropriate cheerfulness." },
        { id: "behaviour-and-motivation--witzelsucht", name: "Witzelsucht", description: "Pathological joking, punning and inappropriate humour." },
        { id: "behaviour-and-motivation--emotional-lability", name: "Emotional lability", description: "Rapid, poorly regulated emotional fluctuations." },
        { id: "behaviour-and-motivation--loss-of-insight", name: "Loss of insight", description: "Reduced awareness of behavioural or cognitive deficits." },
        { id: "behaviour-and-motivation--loss-of-empathy", name: "Loss of empathy", description: "Reduced appreciation of other people's emotions." },
        { id: "behaviour-and-motivation--akinetic-mutism", name: "Akinetic mutism", description: "Profound reduction in spontaneous speech and movement despite wakefulness." },
      ],
    },
    {
      id: "executive-functions",
      number: 2,
      name: "Executive functions",
      subtitle: "Dorsolateral prefrontal cortex",
      findings: [
        { id: "executive-functions--impaired-abstraction", name: "Impaired abstraction", description: "Test similarities between objects and proverb interpretation." },
        { id: "executive-functions--impaired-planning-and-judgment", name: "Impaired planning and judgment", description: "Assess organization of multistep activities and hypothetical situations." },
        { id: "executive-functions--reduced-phonemic-verbal-fluency", name: "Reduced phonemic verbal fluency", description: "Ask the patient to generate words beginning with F in 60 seconds." },
        { id: "executive-functions--reduced-semantic-verbal-fluency", name: "Reduced semantic verbal fluency", description: "Ask the patient to name animals in 60 seconds." },
        { id: "executive-functions--impaired-working-memory", name: "Impaired working memory", description: "Test backward digit span." },
        { id: "executive-functions--impaired-set-shifting", name: "Impaired set-shifting", description: "Ask the patient to alternate between numbers and letters." },
        { id: "executive-functions--impaired-luria-motor-sequence", name: "Impaired Luria motor sequence", description: "Assess fist-edge-palm sequencing." },
        { id: "executive-functions--abnormal-conflicting-instructions", name: "Abnormal conflicting instructions", description: "Ask the patient to tap twice when you tap once, and vice versa." },
        { id: "executive-functions--abnormal-go-no-go-test", name: "Abnormal Go/No-Go test", description: "Ask the patient to tap once when you tap once, but not when you tap twice." },
        { id: "executive-functions--verbal-perseveration", name: "Verbal perseveration", description: "Inappropriate repetition of a previous verbal response." },
        { id: "executive-functions--motor-perseveration", name: "Motor perseveration", description: "Continuation of a motor activity despite instructions to stop or change." },
        { id: "executive-functions--distractibility", name: "Distractibility", description: "Inability to maintain attention in the presence of competing stimuli." },
      ],
    },
    {
      id: "environmental-dependency",
      number: 3,
      name: "Environmental dependency",
      subtitle: "Frontal inhibitory networks",
      findings: [
        { id: "environmental-dependency--utilization-behaviour", name: "Utilization behaviour", description: "Inappropriate automatic use of objects placed within reach." },
        { id: "environmental-dependency--imitation-behaviour", name: "Imitation behaviour", description: "Spontaneous copying of the examiner's gestures without instruction." },
        { id: "environmental-dependency--stimulus-bound-behaviour", name: "Stimulus-bound behaviour", description: "Automatic responses to environmental stimuli despite instructions to inhibit them." },
        { id: "environmental-dependency--echolalia", name: "Echolalia", description: "Automatic repetition of another person's speech." },
        { id: "environmental-dependency--echopraxia", name: "Echopraxia", description: "Involuntary imitation of another person's movements." },
      ],
    },
    {
      id: "speech-and-language",
      number: 4,
      name: "Speech and language",
      subtitle: "Dominant frontal language networks and right frontal prosodic networks",
      findings: [
        { id: "speech-and-language--brocas-aphasia", name: "Broca’s aphasia", description: "Nonfluent, effortful, agrammatic speech with impaired repetition and relatively preserved comprehension." },
        { id: "speech-and-language--transcortical-motor-aphasia", name: "Transcortical motor aphasia", description: "Reduced spontaneous speech with preserved repetition." },
        { id: "speech-and-language--dynamic-aphasia", name: "Dynamic aphasia", description: "Impaired generation of novel propositional speech despite relatively preserved naming and repetition." },
        { id: "speech-and-language--aphemia", name: "Aphemia", description: "Impaired motor speech production with relatively preserved comprehension and written language." },
        { id: "speech-and-language--motor-aprosodia", name: "Motor aprosodia", description: "Loss of emotional intonation. Ask the patient to repeat a sentence in happy, sad and angry tones." },
        { id: "speech-and-language--mutism", name: "Mutism", description: "Absence of verbal output; assess associated initiation and language deficits." },
        { id: "speech-and-language--oral-buccal-apraxia", name: "Oral-buccal apraxia", description: "Inability to perform learned orofacial movements, such as blowing a kiss or whistling, on command." },
        { id: "speech-and-language--speech-stereotypy", name: "Speech stereotypy", description: "Recurrent fixed words or phrases irrespective of context." },
        { id: "speech-and-language--palilalia", name: "Palilalia", description: "Involuntary repetition of one's own words or phrases." },
        { id: "speech-and-language--spastic-dysarthria", name: "Spastic dysarthria", description: "Slow, strained articulation associated with bilateral corticobulbar dysfunction." },
      ],
    },
    {
      id: "frontal-release-signs",
      number: 5,
      name: "Frontal release signs",
      subtitle: "Frontal disinhibition and diffuse cerebral dysfunction",
      findings: [
        { id: "frontal-release-signs--grasp-reflex", name: "Grasp reflex", description: "Stroke the palm and observe involuntary grasping." },
        { id: "frontal-release-signs--grope-reflex", name: "Grope reflex", description: "Observe involuntary pursuit and grasping of nearby tactile stimuli." },
        { id: "frontal-release-signs--snout-reflex", name: "Snout reflex", description: "Tap the lips gently and observe puckering." },
        { id: "frontal-release-signs--suck-reflex", name: "Suck reflex", description: "Stimulate the lips and observe involuntary sucking movements." },
        { id: "frontal-release-signs--palmomental-reflex", name: "Palmomental reflex", description: "Scratch the thenar eminence and observe ipsilateral mentalis contraction." },
      ],
    },
    {
      id: "motor-signs",
      number: 6,
      name: "Motor signs",
      subtitle: "Primary motor, premotor and supplementary motor areas",
      findings: [
        { id: "motor-signs--contralateral-lower-facial-weakness", name: "Contralateral lower facial weakness", description: "Inferior motor cortex or corticobulbar pathway involvement." },
        { id: "motor-signs--brachial-paresis", name: "Brachial paresis", description: "Predominant upper limb weakness associated with lateral motor cortex involvement." },
        { id: "motor-signs--crural-paresis", name: "Crural paresis", description: "Predominant lower limb weakness associated with medial motor cortex involvement." },
        { id: "motor-signs--loss-of-fine-finger-movements", name: "Loss of fine finger movements", description: "Assess rapid finger tapping and fractionated finger movements." },
        { id: "motor-signs--spasticity", name: "Spasticity", description: "Velocity-dependent increase in muscle tone." },
        { id: "motor-signs--hyperreflexia", name: "Hyperreflexia", description: "Exaggerated deep tendon reflexes." },
        { id: "motor-signs--extensor-plantar-response", name: "Extensor plantar response", description: "Babinski sign indicating corticospinal dysfunction." },
        { id: "motor-signs--paratonia-gegenhalten", name: "Paratonia (Gegenhalten)", description: "Variable involuntary resistance to passive movement influenced by applied force and speed." },
        { id: "motor-signs--mitgehen", name: "Mitgehen", description: "Excessive involuntary assistance during passive limb movement." },
        { id: "motor-signs--motor-impersistence", name: "Motor impersistence", description: "Inability to sustain tongue protrusion, eye closure or another voluntary motor act." },
      ],
    },
    {
      id: "gait-and-postural-abnormalities",
      number: 7,
      name: "Gait and postural abnormalities",
      subtitle: "Medial frontal and fronto-subcortical circuits",
      findings: [
        { id: "gait-and-postural-abnormalities--gait-initiation-failure", name: "Gait initiation failure", description: "Difficulty taking the first step." },
        { id: "gait-and-postural-abnormalities--frontal-gait-apraxia", name: "Frontal gait apraxia", description: "Impaired organization of walking despite relatively preserved elementary leg movements." },
        { id: "gait-and-postural-abnormalities--magnetic-gait", name: "Magnetic gait", description: "Feet appear stuck to the floor." },
        { id: "gait-and-postural-abnormalities--freezing-of-gait", name: "Freezing of gait", description: "Episodic inability to advance the feet." },
        { id: "gait-and-postural-abnormalities--short-stepped-or-shuffling-gait", name: "Short-stepped or shuffling gait", description: "Reduced stride length and foot clearance." },
        { id: "gait-and-postural-abnormalities--broad-based-gait", name: "Broad-based gait", description: "Increased walking base." },
        { id: "gait-and-postural-abnormalities--difficulty-turning", name: "Difficulty turning", description: "Multiple small steps or freezing during turns." },
        { id: "gait-and-postural-abnormalities--postural-instability", name: "Postural instability", description: "Impaired postural control and corrective responses." },
      ],
    },
    {
      id: "ocular-motor-abnormalities",
      number: 8,
      name: "Ocular motor abnormalities",
      subtitle: "Frontal eye fields and prefrontal inhibitory networks",
      findings: [
        { id: "ocular-motor-abnormalities--ipsilateral-conjugate-gaze-deviation", name: "Ipsilateral conjugate gaze deviation", description: "May occur with an acute destructive frontal eye field lesion." },
        { id: "ocular-motor-abnormalities--contralateral-conjugate-gaze-deviation", name: "Contralateral conjugate gaze deviation", description: "May occur with an irritative or epileptic frontal eye field lesion." },
        { id: "ocular-motor-abnormalities--impaired-voluntary-saccades", name: "Impaired voluntary saccades", description: "Difficulty initiating voluntary gaze shifts." },
        { id: "ocular-motor-abnormalities--impaired-antisaccades", name: "Impaired antisaccades", description: "Inability to suppress reflexive gaze towards a stimulus and look in the opposite direction." },
        { id: "ocular-motor-abnormalities--ocular-motor-perseveration", name: "Ocular motor perseveration", description: "Inappropriate repetition or persistence of a previous gaze response." },
      ],
    },
    {
      id: "olfactory-dysfunction",
      number: 9,
      name: "Olfactory dysfunction",
      subtitle: "Inferior frontal and orbitofrontal regions",
      findings: [
        { id: "olfactory-dysfunction--anosmia", name: "Anosmia", description: "Complete loss of smell." },
        { id: "olfactory-dysfunction--hyposmia", name: "Hyposmia", description: "Reduced olfactory sensitivity." },
        { id: "olfactory-dysfunction--impaired-odour-identification", name: "Impaired odour identification", description: "Inability to identify familiar odours despite detecting them." },
      ],
    },
    {
      id: "sphincter-dysfunction",
      number: 10,
      name: "Sphincter dysfunction",
      subtitle: "Medial frontal and anterior cingulate networks",
      findings: [
        { id: "sphincter-dysfunction--urinary-urgency", name: "Urinary urgency", description: "Impaired inhibition of the micturition response." },
        { id: "sphincter-dysfunction--urinary-incontinence", name: "Urinary incontinence", description: "Loss of voluntary bladder control." },
        { id: "sphincter-dysfunction--fecal-incontinence", name: "Fecal incontinence", description: "May occur with extensive frontal or diffuse cerebral dysfunction." },
      ],
    },
    {
      id: "pseudobulbar-manifestations",
      number: 11,
      name: "Pseudobulbar manifestations",
      subtitle: "Bilateral corticobulbar pathways",
      findings: [
        { id: "pseudobulbar-manifestations--pathological-laughter", name: "Pathological laughter", description: "Involuntary or disproportionate episodes of laughter." },
        { id: "pseudobulbar-manifestations--pathological-crying", name: "Pathological crying", description: "Involuntary or disproportionate episodes of crying." },
        { id: "pseudobulbar-manifestations--dysphagia", name: "Dysphagia", description: "Impaired swallowing due to corticobulbar dysfunction." },
        { id: "pseudobulbar-manifestations--exaggerated-jaw-jerk", name: "Exaggerated jaw jerk", description: "Suggests bilateral supranuclear corticobulbar involvement." },
      ],
    },
  ] as FrontalChecklistDomain[],
};

export const FRONTAL_FAB = {
  title: 'Frontal Assessment Battery (FAB)',
  subtitle: 'An additional standardized quantitative assessment of frontal executive dysfunction.',
  totalLabel: 'FAB total score',
  maxScore: 18,
  scoreOptions: [0, 1, 2, 3] as const,
  copyLabel: 'Copy report with FAB',
  resetLabel: 'Reset FAB',
  items: [
    { number: 1, domain: 'Conceptualization', test: 'Similarities' },
    { number: 2, domain: 'Mental flexibility', test: 'Lexical fluency' },
    { number: 3, domain: 'Motor programming', test: 'Luria fist-edge-palm sequence' },
    { number: 4, domain: 'Sensitivity to interference', test: 'Conflicting instructions' },
    { number: 5, domain: 'Inhibitory control', test: 'Go/No-Go test' },
    { number: 6, domain: 'Environmental autonomy', test: 'Prehension behaviour' },
  ] as FrontalFabItem[],
};
