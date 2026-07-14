export const trialData = {
  nctId: 'NCT04811027',
  trialId: 'TACTI-003',
  drug: 'Eftilagimod alpha (LAG-3) + Pembrolizumab (PD-1)',
  sponsor: 'Immutep S.A.S.',
  indication: '1L Recurrent/Metastatic HNSCC',
  phase: 'Phase IIb',
  status: 'Active, not recruiting',
  enrollment: { current: 154, target: 154 },
  primaryEndpoint: 'ORR per RECIST v1.1',
  design: 'Multicenter, open-label, 2 cohorts',
  arms: [
    { name: 'Cohort A (CPS≥1)', regimen: 'Efti 30mg SC + Pembro 400mg IV Q6W vs Pembro alone, 1:1' },
    { name: 'Cohort B (CPS<1)', regimen: 'Efti 30mg SC + Pembro 400mg IV Q6W, single-arm' },
  ],
  designScore: { power: 'No public data', biomarker: 'CPS, ECOG, HPV status', crossover: 'No' },
  criticalAnalysis: {
    works: [
      { point: 'Target Selection', rationale: 'LAG-3 + PD-1 synergy in cold tumors' },
      { point: 'Cohort Design', rationale: 'Addresses KEYNOTE-048 gap in CPS<1' },
      { point: 'Endpoint', rationale: 'ORR supports Phase III go/no-go' },
    ],
    missing: [
      { point: 'Randomization in Cohort B', rationale: 'Single-arm limits causal inference' },
      { point: 'Blinding', rationale: 'Open-label introduces ORR bias' },
      { point: 'OS Co-primary', rationale: 'No OS endpoint in Phase IIb' },
    ],
    economics: { cashRunway: 'No public data', burnRate: 'No public data', partner: 'Merck KGaA / Pfizer' },
    regulatory: { fda: 'Fast Track (April 2021); positive feedback Aug 2025', ema: 'No public data' },
  },
  moa: {
    title: 'LAG-3 + PD-1 Dual Blockade',
    steps: [
      { name: 'APC Activation', detail: 'Efti binds MHC-II on dendritic cells' },
      { name: 'T-cell Priming', detail: 'Enhanced CD8+ activation' },
      { name: 'PD-1/LAG-3 Co-expression', detail: 'Exhausted T-cells upregulate both' },
      { name: 'Dual Blockade', detail: 'Pembro (PD-1) + Efti (LAG-3)' },
      { name: 'Tumor Killing', detail: 'Restored cytotoxic function' },
    ],
    rationale: [
      { point: 'PD-L1 CPS <1%', value: '~55% of 1L R/M HNSCC' },
      { point: 'LAG-3 Expression', value: '40-60% in HNSCC' },
      { point: 'Preclinical Synergy', value: 'Enhanced TIL infiltration' },
    ],
  },
  patientSegment: {
    title: 'PD-L1 CPS <1% HNSCC',
    incidentCases: 185000,
    pdL1Share: 55,
    currentSoC: 10.7,
    benchmarks: [
      { trial: 'KEYNOTE-048', regimen: 'Pembro + chemo', subgroup: 'CPS <1', mos: '10.8 mo', hr: '0.92' },
      { trial: 'CheckMate-651', regimen: 'Nivo + ipi', subgroup: 'CPS <1', mos: '11.3 mo', hr: '0.84' },
      { trial: 'TACTI-002', regimen: 'Efti + pembro', subgroup: 'All comers', mos: '14.1 mo', hr: '—' },
      { trial: 'TACTI-003 (Cohort B)', regimen: 'Efti + pembro', subgroup: 'CPS <1', mos: '17.6 mo', hr: '—', highlight: true },
    ],
  },
  dataReadouts: {
    phase2a: { title: 'TACTI-002 HNSCC', orr: 41, orrCaption: 'Efti + Pembro (2L+)', dcr: 69, mpfs: 5.4 },
    phase2b: {
      title: 'TACTI-003 Cohort B',
      metrics: [
        { label: 'Enrollment', value: 'Complete (March 2025)' },
        { label: 'Evaluable', value: '31' },
        { label: 'ORR', value: '35.5% (95% CI: 19.2–54.6)' },
        { label: 'CR', value: '9.7% (3/31)' },
        { label: 'DCR', value: '58.1%' },
        { label: 'Median OS', value: '17.6 months' },
        { label: 'Safety', value: 'No new signals' },
      ],
    },
    biomarkers: [
      { label: 'LAG-3 Expression', value: 'Exploratory' },
      { label: 'HPV Status', value: 'Responses regardless of HPV' },
      { label: 'TIL Density', value: 'No public data' },
    ],
  },
  addressablePool: {
    title: 'Epidemiology',
    geography: [
      { region: 'United States', cases: 18500, caption: 'Annual cases' },
      { region: 'EU5', cases: 22000, caption: 'DE, FR, UK, IT, ES' },
      { region: 'Japan', cases: 6200, caption: 'Annual cases' },
      { region: 'China', cases: 38000, caption: 'Annual cases' },
    ],
    funnel: [
      { label: 'Total 1L R/M HNSCC', value: '185,000' },
      { label: 'PD-L1 CPS <1%', value: '101,750 (55%)' },
      { label: 'ECOG 0-1', value: '71,225 (70%)' },
      { label: 'No prior systemic', value: '64,103 (90%)' },
      { label: 'Addressable', value: '~57,000 (31%)' },
    ],
  },
  marketSize: {
    title: 'Revenue Model',
    geography: [
      { region: 'US Peak Revenue', revenue: 'No public data', caption: 'Requires research' },
      { region: 'EU5 Peak Revenue', revenue: 'No public data', caption: 'Requires research' },
      { region: 'Japan + China', revenue: 'No public data', caption: 'Requires research' },
    ],
    npv: [
      { label: 'Discount Rate', value: 'No public data' },
      { label: 'Probability of Success', value: 'No public data' },
      { label: 'Peak Sales', value: 'No public data' },
      { label: 'Risk-Adjusted NPV', value: 'No public data' },
    ],
  },
  competitiveMatrix: {
    title: 'Battlecard',
    headers: ['Trial', 'Regimen', 'Phase', 'mOS', 'Edge', 'Risk'],
    rows: [
      { trial: 'TACTI-003', regimen: 'Efti + Pembro', phase: 'IIb', mos: '17.6 mo', edge: 'LAG-3; cold tumor focus', risk: 'Single-arm; open-label', highlight: true },
      { trial: 'CheckMate-651', regimen: 'Nivo + Ipi', phase: 'III', mos: '11.3 mo', edge: 'Dual checkpoint', risk: 'Failed OS primary' },
      { trial: 'KEYNOTE-048', regimen: 'Pembro + Chemo', phase: 'III', mos: '10.8 mo', edge: 'Approved standard', risk: 'No benefit in CPS<1' },
      { trial: 'EXTREME', regimen: 'Cetuximab + Chemo', phase: 'III', mos: '10.7 mo', edge: 'Historical control', risk: 'Outdated; toxic' },
    ],
  },
  scenarios: [
    { name: 'Bull Case', probability: 'No public data', metrics: [{ label: 'OS HR', value: 'No data' }, { label: 'Peak Sales', value: 'No data' }] },
    { name: 'Base Case', probability: 'No public data', metrics: [{ label: 'OS HR', value: 'No data' }, { label: 'Peak Sales', value: 'No data' }] },
    { name: 'Bear Case', probability: 'No public data', metrics: [{ label: 'OS HR', value: 'No data' }, { label: 'Peak Sales', value: 'No data' }] },
  ],
  dealIntelligence: {
    title: 'M&A Assessment',
    acquisitionProbability: 'No public data',
    likelyAcquirer: 'No public data',
    acquirerRationale: 'No public data',
    takeoutValue: 'No public data',
    comparables: [
      { date: '2023', target: 'MacroGenics', acquirer: 'J&J', value: '$700M', rationale: 'Checkpoint combo in HNSCC' },
      { date: '2022', target: 'Seagen', acquirer: 'Pfizer', value: '$43B', rationale: 'ADC + IO synergy' },
      { date: '2021', target: 'Tesaro', acquirer: 'GSK', value: '$5.1B', rationale: 'PD-1 asset' },
    ],
    capTable: { company: 'Immutep', metrics: [{ label: 'Market Cap', value: 'No data' }, { label: 'Cash', value: 'No data' }] },
  },
  kolCommentary: {
    title: 'Verified Commentary',
    quotes: [
      { text: 'The TACTI-003 enrollment completion in PD-L1 negative HNSCC is a landmark moment.', author: 'Dr. Marc Oliva, ESMO 2024' },
      { text: 'LAG-3 biology in HNSCC is compelling. Phase IIa showed durable responses post-anti-PD-1.', author: 'Unverified source' },
      { text: 'If HR <0.65, this becomes the new standard for PD-L1 low HNSCC.', author: 'Unverified source' },
    ],
    guidelines: [
      { society: 'NCCN v2.2026', recommendation: 'Pembro + chemo (Cat 1) for CPS≥1; no preferred regimen for CPS<1' },
      { society: 'ESMO 2025', recommendation: 'EXTREME or pembro based on CPS; unmet need in CPS<1' },
    ],
  },
  alerts: {
    title: 'Active Triggers',
    active: [
      { severity: 'critical', title: 'Phase III Initiation', description: 'No public timeline disclosed' },
      { severity: 'warning', title: 'Regulatory Update', description: 'FDA pre-Phase III meeting held Aug 2025' },
      { severity: 'positive', title: 'Partner', description: 'Merck KGaA / Pfizer partnership continues' },
      { severity: 'warning', title: 'Enrollment', description: 'Complete (data cut March 2025)' },
    ],
    watchlist: [
      { date: '2025', event: 'ESMO / ASCO data presentations' },
      { date: '2026', event: 'Potential Phase III initiation' },
      { date: 'TBD', event: 'Regulatory filing timeline' },
    ],
  },
}
