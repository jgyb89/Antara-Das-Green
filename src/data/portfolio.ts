export interface ResearchThread {
  index: string;
  title: string;
  description: string;
}

export interface CaseStudySection {
  heading: string;
  bullets: string[];
}

export interface CaseStudy {
  slug: string;
  index: string;
  title: string;
  period: string;
  context: string;
  badge: string;
  summary: string;
  tags: string[];
  sections: CaseStudySection[];
  artifactLink?: {
    label: string;
    href: string;
  };
}

export interface Publication {
  kind: string;
  citationPrefix: string;
  authorHighlight: string;
  citationSuffix: string;
  journal: string;
  volumeIssuePage: string;
  doiUrl?: string;
  doiLabel?: string;
  venueDetail?: string;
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

export interface ProfileLink {
  label: string;
  href?: string;
  displayText?: string;
  status?: string;
}

export const profile = {
  name: 'Antara Das Green',
  firstName: 'Antara',
  lastName: 'Das Green',
  roleLabel: 'Interdisciplinary Engineer & Sustainability Researcher',
  tagline:
    'Linking upstream semiconductor fabrication, facility thermal controls, and regional power-grid dynamics to quantify and reduce the life-cycle environmental footprint of AI computing infrastructure.',
  location: 'Dublin, California',
  email: 'dasgreen@umich.edu',
  emailPersonal: `adgreen023@gmail.com`,
  credentialsSummary: [
    'M.S.E. (Manufacturing) & M.S., University of Michigan',
    'B.S. Electronics Engineering Technology, Pittsburg State University',
  ],
  positioningNote:
    'Seeking doctoral research in Electrical & Computer Engineering — sustainable computing architectures, semiconductor lifecycle assessment, and grid-interactive data-center controls.',
} as const;

export const researchIntro =
  'Most sustainability analyses of computing evaluate upstream hardware manufacturing or downstream electricity consumption in isolation. My work links both domains—weighing semiconductor fabrication, persistent fluorinated chemistries (PFAS), facility cooling dynamics, and power-grid interactions within unified life-cycle models.';

export const researchThreads: ResearchThread[] = [
  {
    index: '01',
    title: 'Semiconductor Fabrication & PFAS Lifecycle',
    description:
      'Quantifying embodied carbon, material choices, and persistent per- and polyfluoroalkyl substances (PFAS) in chip manufacturing so environmental trade-offs inform early architecture and process decisions rather than post-deployment audits.',
  },
  {
    index: '02',
    title: 'Data-Center Thermal Controls & Cooling Systems',
    description:
      'Evaluating fluorinated working fluids in two-phase and immersion cooling alongside real-world thermal plant inertia, control logic, and operational constraints in energy-intensive facilities.',
  },
  {
    index: '03',
    title: 'Grid-Interactive AI Compute & Load Shifting',
    description:
      'Modeling how facility-level curtailment, spatial or temporal load shifting, and market incentives interact with regional grid stress—testing net life-cycle emissions reductions against hardware wear.',
  },
  {
    index: '04',
    title: 'Emission Mitigation & Hardware Longevity',
    description:
      'Assessing capture, destruction, and substitution pathways (activated carbon, ion exchange, thermal/catalytic oxidation, incineration), hardware lifetime extension, and supply-chain flow transparency under accounting uncertainty.',
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: 'pfas-data-center-infrastructure',
    index: '01',
    title: 'Life-Cycle & PFAS Footprint of AI Computing Infrastructure',
    period: 'Doctoral Research Direction',
    context: 'Sustainable Computing & Power Systems',
    badge: 'Research Focus',
    summary:
      'Unified life-cycle framework coupling semiconductor PFAS and embodied-carbon accounting with facility cooling controls and grid-interactive data-center operations.',
    tags: [
      'Semiconductor PFAS',
      'Two-Phase Cooling',
      'Grid-Interactive Compute',
      'LCA Optimization',
    ],
    sections: [
      {
        heading: 'Problem & Coupled System Boundary',
        bullets: [
          'Evaluates upstream hardware fabrication, facility cooling loops, end-of-life hardware management, and regional power-grid operation as a single coupled system rather than isolated stages.',
          'Addresses persistent fluorinated chemistries (PFAS) across chip manufacturing and immersion/two-phase cooling alongside embodied carbon and water/energy intensity.',
        ],
      },
      {
        heading: 'Analytical Framework & Mitigation Pathways',
        bullets: [
          'Weighs material choices, PFAS capture and destruction technologies (activated carbon, ion exchange, high-temperature incineration, thermal/catalytic oxidation), and substitution trade-offs under supply-chain accounting uncertainty.',
          'Models how physical thermal inertia and facility control constraints govern whether temporal or spatial compute load-shifting lowers net life-cycle impacts without accelerating hardware wear.',
        ],
      },
      {
        heading: 'Design-Stage Decision Support',
        bullets: [
          'Targets pre-deployment visibility so device architects, facility engineers, and grid planners can evaluate hardware longevity and environmental trade-offs early in system design.',
        ],
      },
    ],
  },
  {
    slug: 'used-ev-tco-modeling',
    index: '02',
    title: 'Used Electric Vehicle Depreciation & 17-City TCO Modeling',
    period: 'Dec 2022 – Apr 2025',
    context: 'Center for Sustainable Systems, University of Michigan',
    badge: 'ERL 2026',
    summary:
      'Multivariate regression modeling in R across 260,000 U.S. vehicle listings quantifying powertrain, regional, and usage-driven depreciation and total cost of ownership across 17 cities.',
    tags: ['R Regression', '260k Market Listings', 'Uncertainty & TCO'],
    artifactLink: {
      label: 'Read article in Environmental Research Letters (DOI: 10.1088/1748-9326/ae38f8)',
      href: 'https://doi.org/10.1088/1748-9326/ae38f8',
    },
    sections: [
      {
        heading: 'Empirical Question & Dataset',
        bullets: [
          'Investigated secondary-market affordability and depreciation dynamics of pre-owned electric versus gasoline vehicles using 260,000 publicly available U.S. vehicle listings.',
          'Spanned multiple vehicle classes, powertrains, and 17 U.S. metropolitan regions to capture climate, electricity/fuel tariff, and market variation.',
        ],
      },
      {
        heading: 'Quantitative Modeling in R',
        bullets: [
          'Structured empirical multivariate regression pipelines in R from raw market data to isolate how powertrain type, vehicle attributes, and regional factors drive price depreciation.',
          'Integrated depreciation estimates into a life-cycle total cost of ownership (TCO) framework accounting for parameter uncertainty and real-world usage patterns.',
        ],
      },
      {
        heading: 'Outcome',
        bullets: [
          'Co-authored peer-reviewed study published in Environmental Research Letters (2026), informing equitable electrification and secondary EV market analysis.',
        ],
      },
    ],
  },
  {
    slug: 'low-cost-wind-sensor',
    index: '03',
    title: 'Low-Cost Drag Anemometer for Remote Air-Quality Networks',
    period: 'Aug 2021 – May 2022',
    context: 'UC Davis Air Quality Research Center',
    badge: 'A&WMA 2022',
    summary:
      'Zero-moving-parts strain-gauge drag anemometer (~$75 BOM) with analog band-pass filtering, Arduino/Zigbee telemetry, and R/MATLAB field validation (Adj. R² = 0.946).',
    tags: ['Analog Filter Design', 'Arduino & Zigbee', 'R & MATLAB', 'Field Instrumentation'],
    sections: [
      {
        heading: 'Monitoring Motivation (U.S. EPA IMPROVE Network)',
        bullets: [
          'Designed for the ~160-site IMPROVE Class 1 air-quality network, where off-site wind data limits HYSPLIT pollutant source apportionment and harsh remote climates require low-cost, biannual-maintenance hardware.',
        ],
      },
      {
        heading: 'Hardware, Signal Conditioning & Field Setup',
        bullets: [
          'Measured orthogonal wind drag forces via strain-gauge load cells (~$75 parts cost, zero moving parts), pairing an analog band-pass filter circuit with Arduino acquisition and Zigbee wireless serial logging.',
          'Benchmarked orthogonal-panel and cylindrical drag-body prototypes outdoors at UC Davis against a reference Young 81000 3-axis ultrasonic anemometer.',
        ],
      },
      {
        heading: 'Validation Results & Sensor Diagnostics',
        bullets: [
          'Analyzed field time series in RStudio, MATLAB, and Windrose, achieving Adj. R² = 0.946 on 10-minute wind-speed averages (up from 0.806 at 6-second intervals).',
          'Diagnosed sharp-edge asymmetrical pressure-drag direction errors above 2 m/s and solar-induced load-cell zero-drift under uneven heating, establishing radiation-shading criteria; presented at A&WMA 2022.',
        ],
      },
    ],
  },
  {
    slug: 'facility-controls-and-energy-systems',
    index: '04',
    title: 'All-Electric Central Utility Plant Controls & Campus Energy Audits',
    period: '2023 – Present',
    context: 'Sunbelt Controls & University of Michigan',
    badge: 'Facility Controls',
    summary:
      'Commissioning and system monitoring for commercial and all-electric central utility plant infrastructure alongside eight-building campus energy audits supporting $10M in LED retrofits.',
    tags: ['Central Utility Plant', 'Sequences of Operation', 'Energy Auditing', 'AutoCAD & Visio'],
    sections: [
      {
        heading: 'All-Electric Central Utility Plant & Critical Controls',
        bullets: [
          'Analyzes electrical and mechanical drawings, sequences of operation, and end-device specifications across healthcare facilities and Silicon Valley campuses at Sunbelt Controls.',
          'Supported controls and live system monitoring at Microsoft’s Silicon Valley campus (Mountain View) for an all-electric central utility plant serving campus heating/cooling under low-energy and net-zero non-potable-water targets.',
        ],
      },
      {
        heading: 'Campus-Scale Energy Auditing',
        bullets: [
          'Conducted energy efficiency and expenditure audits across eight University of Michigan residence and academic buildings using AutoCAD, Visio, and Energy Star Portfolio Manager, supporting $10 million in LED upgrade proposals.',
        ],
      },
      {
        heading: 'Research Bridge to Data-Center Infrastructure',
        bullets: [
          'Grounds theoretical energy-system models in physical thermal-plant inertia, control-loop response limits, and third-party commissioning constraints.',
        ],
      },
    ],
  },
  {
    slug: 'autonomous-fire-safety-rover',
    index: '05',
    title: 'Autonomous Fire-Safety Reconnaissance Rover (CAFS)',
    period: '2018 – 2019',
    context: 'Pittsburg State University · B.S. Senior Thesis',
    badge: 'B.S. Thesis',
    summary:
      'Multi-microcontroller embedded PCB and autonomous indoor rover integrating a 16-sensor ultrasonic obstacle array, dual-band RFID localization and occupant counting, and 2.4 GHz telemetry.',
    tags: ['Custom PCB & PIC18', 'Embedded C', 'Ultrasonic & RFID', '2.4 GHz Telemetry'],
    sections: [
      {
        heading: 'System Objective',
        bullets: [
          'Co-developed an autonomous firefighter-assistance rover (Civilian Acquirer for Fire Safety) triggered by building fire alarms to map accessible corridors and report room-level occupant counts to incoming responders.',
        ],
      },
      {
        heading: 'Multi-MCU PCB & Sensor Architecture',
        bullets: [
          'Co-designed a custom multi-rail (3.3 V / 5 V / 9 V) PCB integrating three Microchip PIC18 microcontrollers (PIC18F4515, PIC18F66J15, PIC18F2520) within a 3.13 Ah rechargeable battery budget.',
          'Combined 16 ultrasonic transducers (40 kHz MA40S4S/R with LM324 op-amp and KA339 comparator conditioning), MFRC522 SPI floor-tag navigation, a ThingMagic M6E-Nano UHF occupant RFID reader (~10 ft range), A4988 stepper drives, and DNT24PA 2.4 GHz wireless telemetry.',
        ],
      },
      {
        heading: 'Embedded Navigation & Qualification',
        bullets: [
          'Implemented embedded C wall-following and obstacle-avoidance routines and executed structured qualification tests across RFID waypoint tracking, occupant tag counting, debris avoidance, and blocked-path reporting.',
        ],
      },
    ],
  },
];

export const publications: Publication[] = [
  {
    kind: 'Peer-Reviewed Journal Article · 2026',
    citationPrefix: 'Woody, M., Yin, S., ',
    authorHighlight: 'Green, A.',
    citationSuffix:
      ', Hitt, C., Liu, A., Tomkins, S., & Keoleian, G. A. (2026). Total cost of ownership of electric and gasoline used vehicles. ',
    journal: 'Environmental Research Letters',
    volumeIssuePage: '21(2), 024022.',
    doiUrl: 'https://doi.org/10.1088/1748-9326/ae38f8',
    doiLabel: '10.1088/1748-9326/ae38f8',
  },
  {
    kind: 'Conference Presentation · 2022',
    citationPrefix: 'Tsai, L., ',
    authorHighlight: 'Das, A.',
    citationSuffix:
      ', Wallis, C. D., & Wexler, A. S. (2022). Robust and low cost drag anemometer. ',
    journal: 'Air Quality Measurement Methods and Technology Conference',
    volumeIssuePage: 'Air & Waste Management Association (A&WMA), San Diego, CA.',
    venueDetail: 'March 8–9, 2022 · UC Davis Air Quality Research Center',
  },
];

export const education: EducationItem[] = [
  {
    period: '2022 – 2025',
    institution: 'University of Michigan',
    degrees: [
      'M.S.E. in Mechanical Engineering (Manufacturing)',
      'M.S. in Environment and Sustainability',
    ],
    notes: 'GPA 3.85',
  },
  {
    period: '2016 – 2019',
    institution: 'Pittsburg State University',
    degrees: ['B.S. in Electronics Engineering Technology (Aerospace Engineering emphasis)'],
    notes: 'Senior Thesis: Autonomous Firefighter-Assistance Rover (CAFS).',
  },
];

export const experience: ExperienceItem[] = [
  {
    period: 'Jun 2026 – Present',
    role: 'Project Engineer',
    organization: 'Sunbelt Controls',
    location: 'Pleasanton, CA',
    summary:
      'Executes building-automation controls across healthcare and Silicon Valley campuses, including controls and live monitoring for Microsoft’s all-electric central utility plant in Mountain View.',
  },
  {
    period: 'May 2025 – Mar 2026',
    role: 'Program Manager',
    organization: 'Tesla',
    location: 'Palo Alto, CA',
    summary:
      'Managed cross-functional operational readiness, program timelines, and high-level performance reporting for service operations (details kept broad under NDA).',
  },
  {
    period: 'Dec 2022 – Apr 2025',
    role: 'Research Assistant',
    organization: 'Center for Sustainable Systems, University of Michigan',
    location: 'Ann Arbor, MI',
    summary:
      'Built multivariate regression models in R across 260,000 U.S. vehicle listings and co-authored an Environmental Research Letters total cost of ownership study across 17 U.S. cities.',
  },
  {
    period: 'Jan 2024 – Sep 2024',
    role: 'Program Management Intern',
    organization: 'Tesla',
    location: 'Sparks, NV',
    summary:
      'Supported technical training coordination, workflow documentation, and cross-functional stakeholder alignment within service operations (details kept broad under NDA).',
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
      'Developed Arduino firmware and band-pass filter circuitry for a ~$75 drag anemometer, analyzed field data in R and MATLAB, and co-presented findings at A&WMA 2022.',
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
    role: 'Graduate Student Instructor',
    unit: 'College of Literature, Science, & Arts (MRADS), University of Michigan',
    detail: 'Supported Intro to Research Experience for a 120-student undergraduate cohort and hosted office hours.',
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
  methods: [
    'R (RStudio) & MATLAB — multivariate regression & field signal analysis',
    'Embedded C & Arduino — PIC18 microcontrollers, SPI/UART, Zigbee',
    'Analog & PCB Design — band-pass filters, op-amp/comparator logic, custom PCBs',
    'Sensing & RF — strain-gauge load cells, ultrasonic arrays, HF/UHF RFID, 2.4 GHz telemetry',
    'Facility Controls — sequences of operation, central utility plant monitoring, commissioning',
    'Life-Cycle & Techno-Economic Modeling — TCO, accounting uncertainty, energy auditing',
    'Engineering CAD & Benchmarking — AutoCAD, Visio, Energy Star Portfolio Manager',
    'Manufacturing Systems — BOMs, process routing, ERP & 5S',
  ],
  certificationsAndHonors: [
    'Nominee, Women in Science and Engineering (WISE) Honors Award, University of Michigan (Mar 2025)',
    '3rd Place, Pittsburg State University Research Colloquium, Undergraduate Research (Apr 2019)',
    'IKEA Scholar (2013–2016)',
    'Dean’s Scholastic Honors Award, Pittsburg State University (2016)',
    'Certified Associate in Project Management (CAPM), Project Management Institute',
    'PEERRS Responsible Conduct of Research and Scholarship (RCRS) Training, University of Michigan',
    'OSHA 30-Hour General Industry Training',
    'National OSHA Foundation Certification in Diversity, Equity, and Inclusion',
  ],
};

export const profileLinks: ProfileLink[] = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/adas-green/',
    displayText: 'linkedin.com/in/adas-green',
  },
  {
    label: 'Environmental Research Letters (2026)',
    href: 'https://doi.org/10.1088/1748-9326/ae38f8',
    displayText: 'doi.org/10.1088/1748-9326/ae38f8',
  },
  { label: 'Curriculum Vitae', status: 'Available via email' },
];
