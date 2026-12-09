export interface ComplianceRule {
  title: string;
  description: string;
}

export interface ApproachStep {
  index: string;
  title: string;
  description: string;
}

export interface AudienceLayer {
  index: string;
  title: string;
  description: string;
}

export interface InterestCluster {
  code: string;
  name: string;
  interestsToTest: string;
  indiaSize: string;
  rationale: string;
}

export interface VideoSeriesItem {
  id: string;
  monthlyCount: number;
  title: string;
  duration: string;
  summary: string;
  formatDetail: string;
  exampleEpisodes: string[];
  category: 'Clinical usefulness' | 'Habit & lead flow';
}

export interface SampleEpisodeBeat {
  id: string;
  timeRange: string;
  visualDirection: string;
  audioOrHook: string;
  screenLabel: string;
}

export interface ProductionStep {
  phase: string;
  description: string;
}

export interface WorkflowWeek {
  timing: string;
  stage: string;
  detail: string;
}

export interface CostBreakdownRow {
  item: string;
  monthlyFigure: string;
  delivers: string;
  highlighted?: boolean;
}

export interface RoadmapMonth {
  month: string;
  title: string;
  bullets: string[];
}

export const COMPLIANCE_RULES: ComplianceRule[] = [
  {
    title: 'Unbranded public content',
    description:
      'Videos and ads teach the clinical topic. The brand appears only after a doctor opts in.',
  },
  {
    title: 'Review before posting',
    description:
      'Every script and final cut goes to the client’s medical and regulatory team for sign-off.',
  },
  {
    title: 'Referenced statements',
    description:
      'Clinical statements cite a guideline or published study on screen, in the caption and on the end card.',
  },
  {
    title: 'Doctor-only follow-up',
    description:
      'Branded material goes to verified healthcare professionals only, in line with UCPMP 2024, under which promotion must match the approved marketing terms.',
  },
  {
    title: 'Platform policy',
    description:
      'Creatives and forms are built to Meta’s Advertising Standards for health and medicine.',
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    index: '01',
    title: 'Attract',
    description:
      'Unbranded clinical video that a cardiologist would save or share: pearls, cases and guideline updates.',
  },
  {
    index: '02',
    title: 'Verify',
    description:
      'Doctors opt in through a Meta lead form that captures name, specialty, city and NMC registration number.',
  },
  {
    index: '03',
    title: 'Convert',
    description:
      'Branded scientific information, CME seats and medical-team follow-up reach verified doctors only, through the client’s own channels.',
  },
];

export const TARGET_SPECIALTIES: string[] = [
  'Cardiologists',
  'Consulting physicians',
  'General practitioners',
];

export const AUDIENCE_SIGNALS: AudienceLayer[] = [
  {
    index: '1',
    title: 'Doctor database',
    description:
      'The client’s own list, uploaded as a custom audience and matched on hashed contact details.',
  },
  {
    index: '2',
    title: 'Lookalikes',
    description:
      'Built from verified leads, so reach grows toward doctors like those already engaging.',
  },
  {
    index: '3',
    title: 'Interest signals',
    description:
      'Cardiology, medical journals and conferences, refined as data comes in.',
  },
  {
    index: '4',
    title: 'Retargeting',
    description:
      'Anyone who watches most of a video sees the CME and clinical-summary offer.',
  },
];

export const TOP_OF_FUNNEL_CLUSTERS: InterestCluster[] = [
  {
    code: 'A',
    name: 'Professional identity',
    interestsToTest: 'Physician, cardiologist, doctor',
    indiaSize: '13.88 lakh registered allopathic doctors (overall market benchmark)',
    rationale: 'The closest proxy for the doctor. Broad, so we layer it with B to D.',
  },
  {
    code: 'B',
    name: 'Professional bodies',
    interestsToTest: 'CSI, Indian Medical Association, ACC, ESC',
    indiaSize: 'To be validated in Ads Manager',
    rationale:
      'Following a professional society indicates an affiliation or interest in specialist medical practice.',
  },
  {
    code: 'C',
    name: 'Journals and CME',
    interestsToTest: 'JACC, NEJM, The Lancet, Medscape, UpToDate',
    indiaSize: 'To be validated in Ads Manager',
    rationale:
      'Journal readers are more likely to engage with evidence-led educational video content.',
  },
  {
    code: 'D',
    name: 'Conferences',
    interestsToTest: 'CSI Annual Conference, ESC Congress, AHA Scientific Sessions',
    indiaSize: 'To be validated in Ads Manager',
    rationale:
      'Reaches conference-aware professionals. We can increase campaign investment around major cardiology conference weeks.',
  },
  {
    code: 'E',
    name: 'Devices and imaging',
    interestsToTest: 'Echocardiography, electrophysiology, interventional cardiology',
    indiaSize: 'To be validated in Ads Manager',
    rationale:
      'Reaches technology-oriented cardiology professionals interested in equipment, imaging and procedural advancements.',
  },
];

export const VIDEO_SERIES: VideoSeriesItem[] = [
  {
    id: '60-second-cardiology',
    monthlyCount: 6,
    title: '60-Second Cardiology',
    duration: '45–60 seconds',
    summary: 'One animated clinical pearl per episode.',
    formatDetail:
      'A 45–60 second animated clinical pearl with voiceover and on-screen text.',
    exampleEpisodes: [
      'Reading a lipid panel in 60 seconds',
      'Hypertension follow-up: the questions that get missed',
    ],
    category: 'Clinical usefulness',
  },
  {
    id: 'spot-the-diagnosis',
    monthlyCount: 4,
    title: 'Spot the Diagnosis',
    duration: '30–45 seconds',
    summary: 'ECG and case challenges doctors answer in the comments.',
    formatDetail:
      'An ECG or case image, a 10-second countdown and the answer at the end. Doctors vote in the comments.',
    exampleEpisodes: [
      'Spot the ECG finding',
      'Would you admit this patient?',
    ],
    category: 'Clinical usefulness',
  },
  {
    id: 'doctor-to-doctor',
    monthlyCount: 4,
    title: 'Doctor to Doctor',
    duration: '60–90 seconds',
    summary: 'Senior cardiologists answering one practical question.',
    formatDetail:
      'A 60–90 second clip of a senior cardiologist answering one practical question, shot in clinic.',
    exampleEpisodes: [
      'What I ask at every follow-up',
      'The conversation that improves adherence',
    ],
    category: 'Clinical usefulness',
  },
  {
    id: 'clinic-truths',
    monthlyCount: 3,
    title: 'Clinic Truths',
    duration: '30–45 seconds',
    summary: 'Myth versus fact on real-world adherence.',
    formatDetail:
      'A 30–45 second myth-versus-fact built on kinetic text, focused on real-world adherence.',
    exampleEpisodes: [
      'Five reasons patients skip doses',
      'When a patient says “I feel fine”',
    ],
    category: 'Habit & lead flow',
  },
  {
    id: 'guideline-in-a-minute',
    monthlyCount: 2,
    title: 'Guideline in a Minute',
    duration: '60 seconds',
    summary: 'New guidelines and trials, cited on screen.',
    formatDetail:
      'A 60 second summary of a new guideline or major trial, with the source cited on screen.',
    exampleEpisodes: [
      'What changed in the latest hypertension guideline',
      'A new trial, explained for the clinic',
    ],
    category: 'Habit & lead flow',
  },
  {
    id: 'cme-live',
    monthlyCount: 1,
    title: 'CME Live',
    duration: '30–60 seconds',
    summary: 'Teaser and recap around the monthly webinar.',
    formatDetail:
      'A teaser before and a recap after the monthly webinar with a cardiologist. Doubles as lead-generation creative.',
    exampleEpisodes: [
      'Save your seat',
      'Three takeaways from this month’s session',
    ],
    category: 'Habit & lead flow',
  },
];

export const SAMPLE_EPISODE_BEATS: SampleEpisodeBeat[] = [
  {
    id: 'beat-1',
    timeRange: '0–3s',
    visualDirection: 'Close-up of a half-full pill organiser.',
    audioOrHook: 'Hook on screen: “Uncontrolled BP. The drug, or the pill box?”',
    screenLabel: 'Opening Hook',
  },
  {
    id: 'beat-2',
    timeRange: '3–12s',
    visualDirection: 'Animated clinic scene: doctor and patient across the desk.',
    audioOrHook: 'Voiceover: “Before you change the dose, check adherence.”',
    screenLabel: 'Clinical Framing',
  },
  {
    id: 'beat-3',
    timeRange: '12–32s',
    visualDirection: 'Three question cards slide in, one at a time.',
    audioOrHook:
      '“How many doses did you miss last week?” “Did a side effect make you stop?” “Can you tell me what each tablet is for?”',
    screenLabel: 'Three Checklist Questions',
  },
  {
    id: 'beat-4',
    timeRange: '32–40s',
    visualDirection: 'Doctor to camera, or an icon recap.',
    audioOrHook: '“Three questions, two minutes, every follow-up.”',
    screenLabel: 'Takeaway Synthesis',
  },
  {
    id: 'beat-5',
    timeRange: '40–45s',
    visualDirection: 'End card with the reference and a CME invitation.',
    audioOrHook:
      '“Join our monthly CME on adherence. Register in the form below.” [Reference to be added by the medical team]',
    screenLabel: 'Cited End Card & Opt-In',
  },
];

export const PRODUCTION_STEPS: ProductionStep[] = [
  {
    phase: 'Shoot',
    description:
      'One batch shoot day a month with cardiologist contributors. The clips cover Doctor to Doctor, case challenges and webinar content.',
  },
  {
    phase: 'Animate',
    description:
      '2D motion graphics and simple anatomy animation for pearls and guideline videos, built from reusable templates so every episode looks consistent.',
  },
  {
    phase: 'Edit',
    description:
      'Vertical 9:16 first. Burned-in captions for sound-off viewing, a hook in the first three seconds and a clean clinical palette.',
  },
  {
    phase: 'Package',
    description:
      'Thumbnails, 4:5 and 1:1 cut-downs for the feed, an end card with references and a disclaimer, and Hindi or regional subtitles on request.',
  },
];

export const WORKFLOW_WEEKS: WorkflowWeek[] = [
  {
    timing: 'Week 1',
    stage: 'Plan',
    detail: 'A topic calendar for all 20 videos, mapped to the six series.',
  },
  {
    timing: 'Week 1',
    stage: 'Script',
    detail: 'Scripts and references go to the client’s medical team.',
  },
  {
    timing: 'Weeks 2–3',
    stage: 'Produce',
    detail: 'One batch shoot, with animation and editing in parallel.',
  },
  {
    timing: 'Week 3',
    stage: 'Approve',
    detail: 'Client sign-off on final cuts. We ask for a 48-hour turnaround.',
  },
  {
    timing: 'Ongoing',
    stage: 'Publish',
    detail: 'About five posts a week. The best performers feed the ads.',
  },
];

export const COST_BREAKDOWN_ROWS: CostBreakdownRow[] = [
  {
    item: 'Lead generation campaign',
    monthlyFigure: '₹35,000–45,000 ad budget',
    delivers: 'Estimated CPL ₹75–150; estimated 250–600 leads a month',
  },
  {
    item: 'Brand awareness campaign',
    monthlyFigure: '₹300–400 a day (₹9,000–12,000 over 30 days)',
    delivers: 'Brand visibility, reach and awareness across India',
  },
  {
    item: 'Video production, editing and posting',
    monthlyFigure: '₹45,000',
    delivers: '20 videos a month (₹2,250 per video)',
    highlighted: true,
  },
  {
    item: 'Ad management fee',
    monthlyFigure: '₹35,000',
    delivers: 'Management of both Meta campaigns',
  },
];

export const ROADMAP_MONTHS: RoadmapMonth[] = [
  {
    month: 'Month 1',
    title: 'Launch',
    bullets: [
      'Agree brand and review rules',
      'Publish the first 20 videos',
      'Open both campaigns and test audiences',
    ],
  },
  {
    month: 'Month 2',
    title: 'Optimise',
    bullets: [
      'Back the series doctors finish and save',
      'Retarget engaged viewers with the CME offer',
      'Run the first CME webinar',
    ],
  },
  {
    month: 'Month 3',
    title: 'Scale',
    bullets: [
      'Shift budget to the best audiences and cities',
      'Replace creative that is slowing',
      'Deliver a 90-day review and plan',
    ],
  },
];

export const KICKOFF_CHECKLIST: string[] = [
  'Confirm the product category and share the client’s brand and compliance guidelines.',
  'Introduce us to the medical and regulatory reviewers who will sign off on content.',
  'Share the doctor database, or agree how to build one, for audience matching.',
  'Approve the six content series and the first month’s calendar. Production starts the same week.',
];
