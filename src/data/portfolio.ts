export interface ResearchThread {
  index: string;
  title: string;
  description: string;
}

export interface CaseStudy {
  slug: string;
  index: string;
  title: string;
  period: string;
  context: string;
  summary: string;
  tags: string[];
  status: 'TBD';
  verifiedPoints: string[];
  tbdSections: {
    heading: string;
    prompt: string;
  }[];
}

export interface Publication {
  citationPrefix: string;
  authorHighlight: string;
  citationSuffix: string;
  journal: string;
  volumeIssuePage: string;
  doiUrl: string;
  doiLabel: string;
}

export interface EducationItem {
  period: string;
  institution: string;
  degrees: string[];
  notes: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
}

export interface TeachingItem {
  period: string;
  role: string;
  unit: string;
  detail: string;
}

export interface LeadershipItem {
  period: string;
  role: string;
  organization: string;
  detail: string;
}

export interface PendingProfile {
  label: string;
  status: string;
}

export const profile = {
  name: 'Antara Das Green',
  firstName: 'Antara',
  lastName: 'Das Green',
  roleLabel: 'Interdisciplinary Engineer & Sustainability Researcher',
  tagline:
    'Investigating sustainable computing infrastructure, thermal and controls systems, and quantitative life-cycle analysis across electronics, mechanical engineering, and environmental science.',
  location: 'Pleasanton, California',
  email: 'dasgreen@umich.edu',
  credentialsSummary: [
    'M.S. & M.S.E., University of Michigan',
    'B.S. Electronics Engineering Technology',
  ],
  positioningNote:
    'Doctoral research alignment with sustainable computing infrastructure and electrical & computer engineering [TO CONFIRM].',
} as const;

export const researchIntro =
  'Rapidly expanding compute and AI infrastructure places persistent chemical, thermal, and end-of-life demands on physical systems. My research focus examines perfluoroalkyl and polyfluoroalkyl substances (PFAS) across data center infrastructure—bridging electronics, thermal systems, and environmental assessment.';

export const researchThreads: ResearchThread[] = [
  {
    index: '01',
    title: 'Semiconductor Materials & Process Engineering',
    description:
      'Evaluating fluorinated chemistries used in chip fabrication, substitution feasibility, and engineering trade-offs across process reliability, environmental persistence, and system efficiency.',
  },
  {
    index: '02',
    title: 'Data-Center Thermal & Cooling Systems',
    description:
      'Assessing fluorinated fluids deployed in two-phase cooling, immersion cooling, and thermal management architectures as AI-driven compute capacity accelerates.',
  },
  {
    index: '03',
    title: 'Emission Control & End-of-Life Hardware',
    description:
      'Examining capture, destruction, reduction, and substitution pathways—including activated carbon adsorption, ion exchange, high-temperature incineration, and thermal/catalytic oxidation—alongside hardware lifetime extension.',
  },
  {
    index: '04',
    title: 'Supply-Chain Transparency & Systems Optimization',
    description:
      'Advancing material flow-data transparency, life-cycle analysis (LCA), multi-objective optimization for energy-efficient computing, and power-grid electrification resilience.',
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: 'pfas-data-center-infrastructure',
    index: '01',
    title: 'PFAS Across Data Center Infrastructure',
    period: 'Research Focus · Ongoing',
    context: 'Sustainable Computing Infrastructure',
    summary:
      'Lifecycle engineering examination of fluorinated substances across semiconductor fabrication, two-phase and immersion cooling systems, end-of-life hardware fate, and emission mitigation pathways.',
    tags: [
      'Semiconductor Processes',
      'Two-Phase & Immersion Cooling',
      'Emission Control',
      'Supply-Chain Flow Data',
    ],
    status: 'TBD',
    verifiedPoints: [
      'Maps PFAS presence across three primary data-center lifecycle stages: semiconductor manufacturing, thermal/cooling architectures, and end-of-life hardware management.',
      'Investigates technical capture, destruction, reduction, and substitution options including activated carbon, ion exchange, high-temperature incineration, and thermal/catalytic oxidation.',
      'Frames mitigation around substitution trade-offs (dielectric/thermal performance vs. persistence), AI-driven infrastructure growth, hardware lifetime extension, and supply-chain flow-data transparency.',
    ],
    tbdSections: [
      {
        heading: 'Engineering Problem & System Boundary [TBD]',
        prompt:
          'Define the public-safe scope, functional units, and lifecycle system boundaries across fabrication, cooling loops, and retired hardware [TO CONFIRM disclosure level].',
      },
      {
        heading: 'Analytical Methods & Treatment Trade-Offs [TBD]',
        prompt:
          'Detail material-flow modeling framework and comparative performance metrics across capture, destruction, and PFAS-free fluid alternatives.',
      },
      {
        heading: 'Key Findings, Figures & Artifacts [TO CONFIRM]',
        prompt:
          'Add approved schematic diagrams, flow visualizations, or manuscript citations once cleared for public release.',
      },
    ],
  },
  {
    slug: 'used-ev-tco-modeling',
    index: '02',
    title: 'U.S. Used Electric Vehicle Depreciation & TCO Modeling',
    period: 'Dec 2022 – Apr 2025',
    context: 'Center for Sustainable Systems, University of Michigan',
    summary:
      'Multivariate statistical modeling in R of used-vehicle price depreciation and affordability, contributing to a peer-reviewed total cost of ownership analysis across 17 U.S. cities.',
    tags: ['Multivariate Modeling (R)', 'TCO Analysis', 'Sustainable Mobility'],
    status: 'TBD',
    verifiedPoints: [
      'Developed a multivariate model in R examining used-vehicle price depreciation with emphasis on pre-owned electric vehicle affordability in the U.S. market.',
      'Co-authored peer-reviewed journal article in Environmental Research Letters (2026) comparing used-vehicle total cost of ownership across powertrains, vehicle classes, and 17 U.S. cities.',
    ],
    tbdSections: [
      {
        heading: 'Engineering Problem & Context [TBD]',
        prompt:
          'Summarize depreciation dynamics, regional electricity/fuel price sensitivity, and affordability barriers in secondary EV adoption.',
      },
      {
        heading: 'Analytical Methods & System Architecture [TBD]',
        prompt:
          'Outline R modeling pipeline, cost components, powertrain segmentation, and sensitivity checks [confirm PI and shareable repository/plots].',
      },
      {
        heading: 'Key Findings, Figures & Artifacts [TO CONFIRM]',
        prompt:
          'Embed approved figures from Environmental Research Letters (DOI: 10.1088/1748-9326/ae38f8) and link open code/data if available.',
      },
    ],
  },
  {
    slug: 'low-cost-wind-sensor',
    index: '03',
    title: 'Low-Cost Environmental Wind Sensor Prototype',
    period: 'Aug 2021 – May 2022',
    context: 'UC Davis Air Quality Research Center',
    summary:
      'Hardware-software sensor prototyping combining Arduino acquisition firmware, analog band-pass filter circuit design and review, and R/Windrose environmental data analysis.',
    tags: ['Analog Filtering', 'Arduino', 'R & Windrose', 'Environmental Sensing'],
    status: 'TBD',
    verifiedPoints: [
      'Developed Arduino code to support acquisition on a low-cost, robust wind sensor prototype.',
      'Designed and reviewed an analog band-pass filter circuit to condition sensor signals.',
      'Analyzed collected environmental measurement data using R and Windrose.',
    ],
    tbdSections: [
      {
        heading: 'Engineering Problem & Context [TBD]',
        prompt:
          'Describe sensing requirements, environmental noise constraints, and cost/robustness targets [confirm UC Davis affiliation context].',
      },
      {
        heading: 'Analytical Methods & System Architecture [TBD]',
        prompt:
          'Document filter topology, cut-off design criteria, microcontroller sampling logic, and R/Windrose validation pipeline.',
      },
      {
        heading: 'Key Findings, Figures & Artifacts [TO CONFIRM]',
        prompt:
          'Include shareable circuit schematics, frequency response plots, or Windrose visualizations once cleared.',
      },
    ],
  },
  {
    slug: 'campus-energy-audits',
    index: '04',
    title: 'Campus Building Energy Audits & $10M LED Upgrade Support',
    period: 'Mar 2023 – May 2023',
    context: 'Office of Campus Sustainability, University of Michigan',
    summary:
      'Building-level energy efficiency and expenditure audits across eight residence and academic facilities supporting technical proposals for $10 million in LED lighting upgrades.',
    tags: ['Energy Audits', 'AutoCAD & Visio', 'Energy Star Portfolio Manager'],
    status: 'TBD',
    verifiedPoints: [
      'Conducted energy audits across eight campus buildings, spanning both residence facilities and academic buildings.',
      'Used AutoCAD, Visio, and Energy Star Portfolio Manager to evaluate building energy efficiency and expenditure.',
      'Provided technical support for energy-conservation proposals linked to $10 million in campus LED lighting upgrade initiatives.',
    ],
    tbdSections: [
      {
        heading: 'Engineering Problem & Context [TBD]',
        prompt:
          'Outline baseline metering, facility typologies, and building energy benchmarking approach across campus structures.',
      },
      {
        heading: 'Analytical Methods & System Architecture [TBD]',
        prompt:
          'Detail audit workflow combining AutoCAD/Visio floor-plan documentation and Energy Star Portfolio Manager tracking.',
      },
      {
        heading: 'Key Findings, Figures & Artifacts [TO CONFIRM]',
        prompt:
          'Add non-sensitive building efficiency metrics or public sustainability report references [TO CONFIRM].',
      },
    ],
  },
  {
    slug: 'controls-and-ev-operations',
    index: '05',
    title: 'Building Automation Controls & Electric-Truck Service Scaling',
    period: '2024 – Present',
    context: 'Sunbelt Controls & Tesla (NDA-Safe Scope [TO CONFIRM])',
    summary:
      'Translating complex technical requirements into field execution—spanning controls-system drawings, sequences of operation, commissioning, and pilot-to-production EV service programs.',
    tags: ['Building Controls', 'Commissioning', 'Systems Scaling', 'NDA-Safe [TO CONFIRM]'],
    status: 'TBD',
    verifiedPoints: [
      'At Sunbelt Controls (Jul 2026 – Present): develops and revises controls-system drawings, sequences of operation, submittals, and as-built documentation; coordinates peripherals research, scheduling, procurement, and third-party commissioning.',
      'At Tesla (2024 – Mar 2026): supported transition of electric-truck service operations from pilot fleet toward mass-market production, launching three service programs within two quarters alongside service-performance KPIs and complex-repair SOPs.',
    ],
    tbdSections: [
      {
        heading: 'Engineering Problem & Context [TBD]',
        prompt:
          'Frame systems integration challenges across HVAC/building controls and high-reliability electric fleet operations within strict NDA boundaries.',
      },
      {
        heading: 'Analytical Methods & System Architecture [TBD]',
        prompt:
          'Summarize controls engineering documentation standards, commissioning verification loops, and KPI/uptime readiness methodology.',
      },
      {
        heading: 'Key Findings, Figures & Artifacts [TO CONFIRM]',
        prompt:
          'Confirm NDA-safe scope and high-level engineering takeaways with zero proprietary schematics or internal metrics.',
      },
    ],
  },
];

export const publications: Publication[] = [
  {
    citationPrefix: 'Woody, M., Yin, S., ',
    authorHighlight: 'Green, A.',
    citationSuffix:
      ', Hitt, C., Liu, A., Tomkins, S., & Keoleian, G. A. (2026). Total cost of ownership of electric and gasoline used vehicles. ',
    journal: 'Environmental Research Letters',
    volumeIssuePage: '21(2), 024022.',
    doiUrl: 'https://doi.org/10.1088/1748-9326/ae38f8',
    doiLabel: '10.1088/1748-9326/ae38f8',
  },
];

export const education: EducationItem[] = [
  {
    period: '2022 – 2025',
    institution: 'University of Michigan',
    degrees: [
      'M.S. in Environment and Sustainability',
      'M.S.E. in Mechanical Engineering',
    ],
    notes: 'Exact graduation months, advisors, and thesis/capstone titles [TO CONFIRM].',
  },
  {
    period: '2016 – 2019',
    institution: 'Pittsburg State University',
    degrees: ['B.S. in Electronics Engineering Technology'],
    notes: 'Exact graduation month and senior design project [TO CONFIRM].',
  },
];

export const experience: ExperienceItem[] = [
  {
    period: 'Jul 2026 – Present',
    role: 'Project Engineer',
    organization: 'Sunbelt Controls',
    location: 'Pleasanton, CA',
    summary:
      'Executing building-automation and controls projects across drawings, sequences of operation, submittals, as-builts, peripherals research, procurement, and third-party commissioning.',
  },
  {
    period: 'May 2025 – Mar 2026',
    role: 'Program Manager',
    organization: 'Tesla',
    location: 'Palo Alto, CA',
    summary:
      'Led pilot-to-production readiness for electric-truck service operations, launching three service programs in two quarters and establishing uptime/downtime KPIs.',
  },
  {
    period: 'Dec 2022 – Apr 2025',
    role: 'Research Assistant',
    organization: 'Center for Sustainable Systems, University of Michigan',
    location: 'Ann Arbor, MI',
    summary:
      'Built multivariate R depreciation models for U.S. used electric vehicles and co-authored an Environmental Research Letters total cost of ownership study across 17 U.S. cities.',
  },
  {
    period: 'Jan 2024 – Sep 2024',
    role: 'Program Management Intern',
    organization: 'Tesla',
    location: 'Sparks, NV',
    summary:
      'Developed technician training roadmaps and KPIs, drafted standard operating procedures for complex electric-truck repairs, and conducted qualitative service research.',
  },
  {
    period: 'Mar 2023 – May 2023',
    role: 'Energy Program Intern',
    organization: 'Office of Campus Sustainability, University of Michigan',
    location: 'Ann Arbor, MI',
    summary:
      'Performed energy audits across eight campus buildings using AutoCAD, Visio, and Energy Star Portfolio Manager to support $10 million in LED upgrade proposals.',
  },
  {
    period: 'Aug 2021 – May 2022',
    role: 'Student Researcher',
    organization: 'UC Davis Air Quality Research Center',
    location: 'Davis, CA',
    summary:
      'Authored Arduino firmware, designed and reviewed a band-pass filter circuit for a low-cost wind sensor prototype, and analyzed data in R and Windrose.',
  },
  {
    period: 'May 2021 – Aug 2021',
    role: 'Engineering Intern',
    organization: 'Fluence Energy by Siemens and AES',
    location: 'Remote',
    summary:
      'Created safety-reporting training materials, updated the HSEQ portal, and collaborated across engineering and automation teams on Salesforce quality validation.',
  },
  {
    period: 'Jul 2019 – Aug 2020',
    role: 'Process Engineer',
    organization: 'HBD/Thermoid, Inc.',
    location: 'Chanute, KS',
    summary:
      'Interpreted engineering blueprints to build bills of materials and production routes (>500 units/week) and supported plant-wide ERP and 5S initiatives.',
  },
];

export const teaching: TeachingItem[] = [
  {
    period: 'Jan 2025 – Apr 2025',
    role: 'Graduate Lab Assistant, Physics',
    unit: 'College of Literature, Science, & Arts, University of Michigan',
    detail: 'Taught Physics II laboratory sessions and guided experimental procedures and lab reports.',
  },
  {
    period: 'Aug 2024 – Dec 2024',
    role: 'Graduate Teaching Assistant, Research',
    unit: 'MRADS Program, University of Michigan',
    detail: 'Taught Intro to Research Experience for a 120-student undergraduate cohort and hosted office hours.',
  },
  {
    period: 'Aug 2023 – Dec 2023',
    role: 'Grader, Fluid Mechanics I',
    unit: 'University of Michigan College of Engineering',
    detail: 'Graded assignments, maintained Canvas gradebook, and addressed student questions.',
  },
];

export const leadership: LeadershipItem[] = [
  {
    period: 'Aug 2024 – Apr 2025',
    role: 'Co-founder',
    organization: 'Engineering Sustainable Systems Club (ESSC), University of Michigan',
    detail: 'Built a student community bridging engineering and environmental sustainability.',
  },
  {
    period: 'Aug 2022 – May 2023',
    role: 'Academic Chair',
    organization: 'Student Government, U-M School for Environment and Sustainability',
    detail: 'Co-authored the SEAS International Student Handbook and served as student-faculty liaison.',
  },
  {
    period: 'Sep 2016 – Dec 2022',
    role: 'Mentor',
    organization: 'Society of Women Engineers (SWE), Kansas City',
    detail: 'Mentored K–12 students on STEM majors and careers through hands-on seminar sessions.',
  },
];

export const methodsAndCertifications = {
  inferredTools: [
    'R (multivariate statistical modeling)',
    'Windrose',
    'Arduino',
    'Analog band-pass filter circuit design',
    'Building-automation controls & commissioning',
    'AutoCAD & Visio',
    'Energy Star Portfolio Manager',
    'Total Cost of Ownership (TCO) & LCA framing',
    'BOMs, ERP, 5S & Salesforce quality workflows',
  ],
  skillsNote: 'Dedicated verified Skills inventory (e.g., Python, MATLAB, LCA software) [TO CONFIRM].',
  certifications: [
    'Certified Associate in Project Management (CAPM), Project Management Institute',
    'OSHA 30-Hour General Industry Training',
    'PEERRS Responsible Conduct of Research and Scholarship (RCRS) Training, University of Michigan',
    'National OSHA Foundation Certification in Diversity, Equity, and Inclusion',
  ],
  awardsNote: 'Awards, fellowships, and honors [TO CONFIRM — none listed on current resume].',
};

export const pendingProfiles: PendingProfile[] = [
  { label: 'LinkedIn', status: 'URL [TO CONFIRM]' },
  { label: 'Google Scholar', status: '[TO CONFIRM]' },
  { label: 'ORCID', status: '[TO CONFIRM]' },
  { label: 'Curriculum Vitae (PDF)', status: '[TBD]' },
];
