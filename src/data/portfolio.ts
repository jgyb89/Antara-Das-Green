export interface ResearchThread {
  index: string;
  title: string;
  description: string;
}

export interface CaseStudyImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface CaseStudyBlock {
  image?: CaseStudyImage;
  bullets: string[];
}

export interface CaseStudySection {
  heading: string;
  subtitle?: string;
  subtitleBold?: boolean;
  bullets?: string[];
  images?: CaseStudyImage[];
  blocks?: CaseStudyBlock[];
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
    'Specialized training in Environmental Sustainability and Mechanical Engineering, and an undergraduate foundation in Electronics Engineering Technology. Research experience includes quantitative modeling, circuit and sensor prototyping, market analysis, and energy audits.',
    
  location: 'Dublin, California',
  email: 'dasgreen@umich.edu',
  emailPersonal: `adgreen023@gmail.com`,
  credentialsSummary: [
    'M.S.E. Mechanical Engineering & M.S. Environmental Sustainability, University of Michigan',
    'B.S. Electronics Engineering Technology, Pittsburg State University',
  ],
  positioningNote:
    'Seeking doctoral research in Electrical & Computer Engineering — sustainable computing architectures, semiconductor lifecycle assessment, and grid-interactive data-center controls.',
} as const;

export const researchIntro =
  'Trained across electronics engineering, mechanical manufacturing, and environmental sustainability, my work examines how engineered hardware, buildings, and mobility systems perform in practice—and how to measure and reduce their environmental footprint. Across field instrumentation, statistical modeling, and facility controls, I bridge physical engineering design with rigorous life-cycle and sustainability analysis.';

export const researchThreads: ResearchThread[] = [
  {
    index: '01',
    title: 'Environmental Sustainability & Life-Cycle Systems',
    description:
      'Applying life-cycle thinking, multivariate statistical modeling, and techno-economic analysis to evaluate the environmental and affordability trade-offs of emerging technologies—from electrified transportation and used-EV total cost of ownership to energy and material flows across engineered systems.',
  },
  {
    index: '02',
    title: 'Environmental Sensing & Embedded Hardware',
    description:
      'Designing and field-validating low-cost, resilient instrumentation and embedded systems—combining analog signal conditioning, custom PCB, and microcontroller design to expand air-quality monitoring and autonomous sensing in demanding environments.',
  },
  {
    index: '03',
    title: 'Building Energy Systems & Facility Controls',
    description:
      'Investigating how building automation, all-electric central utility plants, and campus-scale energy auditing lower operational energy and water demand—connecting thermal dynamics and control-loop performance with practical decarbonization strategies.',
  },
  {
    index: '04',
    title: 'Manufacturing, Materials & Sustainable Operations',
    description:
      'Examining how manufacturing processes, material selection, and operational reliability shape long-term resource use.',
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: 'used-ev-tco-modeling',
    index: '01',
    title: 'Depreciation Dynamics of Electric vs. Internal Combustion Engine Vehicles in the U.S. Car Market',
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
        heading: 'Research Question',
        subtitle:
          'Do EVs depreciate faster, slower, or similarly to ICEVs in the U.S. used car market?',
      },
      {
        heading: 'Research Objective & Dataset',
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
        blocks: [
          {
            image: {
              src: '/images/depreciation-pattern-of-sedans.png',
              alt: 'Depreciation Pattern of Sedans showing retention rate over vehicle age (1–15 years) for electric, gas, hybrid, and PHEV fuel types.',
            },
            bullets: [
              'Battery electric vehicles depreciate faster than gasoline powered vehicles.',
              'In other words, BEVs tend to show lower retention rate than ICEVs.',
              'BEVs reaches it’s 50% value shortly before they turn 6yo, ICEVs reach that point at about 7 years. PHEVs and HEVs reach that at 7.5 years.',
            ],
          },
          {
            image: {
              src: '/images/vehicle-depreciation-curves-by-type.png',
              alt: 'Vehicle Depreciation Curves by Type comparing retention rate across vehicle age (1–15 years) for sedan, pickup, and SUV powertrains.',
            },
            bullets: [
              'Similarly, for Sedans, Pick-up Trucks, and SUVs, electric-powered vehicles showed value retention rate lower than gasoline or diesel powered vehicles.',
              'BEVs retention rate was lower compared to HEVs and PHEVs as well.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'low-cost-wind-sensor',
    index: '02',
    title: 'Low-Cost Drag Anemometer for Remote Air-Quality Networks',
    period: 'Aug 2021 – May 2022',
    context: 'UC Davis Air Quality Research Center',
    badge: 'A&WMA 2022',
    summary:
      'Zero-moving-parts strain-gauge drag anemometer (~$75 BOM) with analog band-pass filtering, Arduino/Zigbee telemetry, and R/MATLAB field validation.',
    tags: ['Analog Filter Design', 'Arduino & Zigbee', 'R & MATLAB', 'Field Instrumentation'],
    sections: [
      {
        heading: 'Monitoring Motivation (U.S. EPA IMPROVE Network)',
        subtitle: 'IMPROVE- Interagency Monitoring of Protected Visual Environments',
        subtitleBold: true,
        bullets: [
          'Created by the USEPA and AQRC',
          'Monitoring “Class 1” areas since 1985',
          '160 sites in U.S. and abroad',
          'Trends Network',
        ],
      },
      {
        heading: 'Hardware, Signal Conditioning & Field Setup',
        bullets: [
          'Measured orthogonal wind drag forces via strain-gauge load cells (~$75 parts cost, zero moving parts), pairing an analog band-pass filter circuit with Arduino acquisition and Zigbee wireless serial logging.',
          'Benchmarked orthogonal-panel and cylindrical drag-body prototypes outdoors at UC Davis against a reference Young 81000 3-axis ultrasonic anemometer.',
        ],
        images: [
          {
            src: '/images/young-81000-ultrasonic-anemometer.png',
            alt: 'Young 81000 3-Axis Ultrasonic Anemometer and an Arduino board with an XBee wireless module. Image text: "Young 81000 3-Axis Ultrasonic Anemometer. Reference wind speed/direction."',
            width: 320,
            height: 407,
          },
          {
            src: '/images/drag-anemometer-concept.jpg',
            alt: 'Drag Anemometer Concept diagram comparing two prototypes. Prototype 1: Simple Design, Low cost (~$75), showing photos of orthogonal flat panels mounted on a pole and Prototype Electronics (green PCB inside enclosure). Prototype 2 - Work in Progress: CAD model and outdoor photo of a cylindrical drag-body anemometer mounted on a pole.',
            width: 960,
            height: 540,
          },
        ],
      },
      {
        heading: 'Validation Results & Sensor Diagnostics',
        bullets: [
          'Analyzed field time series in RStudio, MATLAB, and Windrose, achieving Adj. R² = 0.946 on 10-minute wind-speed averages (up from 0.806 at 6-second intervals).',
          'Diagnosed sharp-edge asymmetrical pressure-drag direction errors above 2 m/s and solar-induced load-cell zero-drift under uneven heating, establishing radiation-shading criteria; presented at A&WMA 2022.',
        ],
        images: [
          {
            src: '/images/results-wind-speed.jpg',
            alt: 'Results - Wind Speed slide showing two scatter plots with regression lines. Left plot: "Strain gauge force vs Wind Speed (6-second average)", Adj R2 = 0.80609, Intercept = 1.5259, Slope = 23.288. Right plot: "Strain gauge force vs Wind Speed (10-min average)", Adj R2 = 0.94622, Intercept = -1.3539, Slope = 25.754.',
            width: 960,
            height: 540,
          },
          {
            src: '/images/results-wind-speed-direction.jpg',
            alt: 'Results: Wind Speed + Direction slide comparing two wind rose plots. Left: "Young 81000 Ultrasonic Anemometer" with speed legend ranges 3-4, 4-5, 5-6, and 6+. Right: "Prototype 1 (Orthogonal Panels)" with legend ranges 60-80, 80-100, and 100+. Both show predominant wind direction from the north (0 degrees) and a secondary lobe from the west (270 degrees).',
            width: 960,
            height: 540,
          },
        ],
      },
    ],
  },
  {
    slug: 'facility-controls-and-energy-systems',
    index: '03',
    title: 'Campus Energy Audits & Building Energy Systems',
    period: 'Mar 2023 – May 2023',
    context: 'Office of Campus Sustainability, University of Michigan',
    badge: 'Energy Audits',
    summary:
      'Building-level energy efficiency and expenditure audits across eight University of Michigan residence and academic buildings supporting $10M in LED retrofit proposals.',
    tags: ['Energy Auditing', 'AutoCAD & Visio', 'Energy Star Portfolio Manager', 'LED Retrofits'],
    sections: [
      {
        heading: 'Campus-Scale Energy Auditing',
        bullets: [
          'Conducted energy efficiency and expenditure audits across eight University of Michigan residence and academic buildings with the Office of Campus Sustainability.',
          'Evaluated lighting loads, facility layouts, and baseline utility performance to identify high-impact conservation opportunities across campus buildings.',
        ],
      },
      {
        heading: 'Benchmarking, Documentation & Retrofit Scope',
        bullets: [
          'Used AutoCAD, Visio, and Energy Star Portfolio Manager to document building systems, benchmark energy performance, and quantify projected savings.',
          'Compiled technical audit findings supporting $10 million in campus-wide LED upgrade proposals.',
        ],
      },
    ],
  },
  {
    slug: 'civilian-acquirer-for-fire-safety',
    index: '04',
    title: 'Civilian Acquirer for Fire Safety (CAFS)',
    period: '2018 – 2019',
    context: 'Pittsburg State University · B.S. Senior Thesis',
    badge: 'B.S. Thesis',
    summary:
      'Multi-microcontroller embedded PCB and autonomous indoor rover integrating a 16-sensor ultrasonic obstacle array, dual-band RFID localization and occupant counting, and 2.4 GHz telemetry.',
    tags: ['Custom PCB & PIC18', 'Embedded C', 'Ultrasonic & RFID', '2.4 GHz Telemetry'],
    sections: [
      {
        heading: 'System Objective',
        subtitle:
          'Co-developed an autonomous firefighter-assistance rover (Civilian Acquirer for Fire Safety) triggered by building fire alarms to map accessible corridors and report room-level occupant counts to incoming responders.',
      },
      {
        heading: 'Multi-MCU PCB & Sensor Architecture',
        bullets: [
          'Co-designed a custom multi-rail (3.3 V / 5 V / 9 V) PCB integrating three Microchip PIC18 microcontrollers (PIC18F4515, PIC18F66J15, PIC18F2520) within a 3.13 Ah rechargeable battery budget.',
          'Combined 16 ultrasonic transducers (40 kHz MA40S4S/R with LM324 op-amp and KA339 comparator conditioning), MFRC522 SPI floor-tag navigation, a ThingMagic M6E-Nano UHF occupant RFID reader (~10 ft range), A4988 stepper drives, and DNT24PA 2.4 GHz wireless telemetry.',
        ],
        images: [
          {
            src: '/images/autonomous-rover-blueprint-drawing.jpg',
            alt: 'Civilian Acquirer for Fire Safety Mechanical Drawing Outside Shell, Version 2 (Development, created by Marcus Allen, 12/6/2018, Sheet 1/2). Shows front, side, and top orthographic projections plus a 3D shaded rendering of the conical rover shell with callouts for Locational Sensors, Counting RFID Reader, and Tank Style Treads. Key dimensions include base diameter 290, top diameter 114.49, and slant height 175.51.',
            width: 717,
            height: 507,
          },
        ],
      },
      {
        heading: 'Embedded Navigation & Qualification',
        subtitle:
          'Implemented embedded C wall-following and obstacle-avoidance routines and executed structured qualification tests across RFID waypoint tracking, occupant tag counting, debris avoidance, and blocked-path reporting.',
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
    notes: '',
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
    'Facility Controls — sequences of operation, central utility plant monitoring, commissioning',
    'Engineering CAD & Benchmarking — AutoCAD, Visio, Energy Star Portfolio Manager',
    'Manufacturing Systems — BOMs, process routing, ERP & 5S',
  ],
  certificationsAndHonors: [
    'Certified Associate in Project Management (CAPM), Project Management Institute',
    'Nominee, Women in Science and Engineering (WISE) Honors Award, University of Michigan (Mar 2025)',
    'PEERRS Responsible Conduct of Research and Scholarship (RCRS) Training, University of Michigan',
    'OSHA 30-Hour General Industry Training',
    'National OSHA Foundation Certification in Diversity, Equity, and Inclusion',
    '3rd Place, Pittsburg State University Research Colloquium, Undergraduate Research (Apr 2019)',
    'Dean’s Scholastic Honors Award, Pittsburg State University (2016)',
    'IKEA Scholar (2013–2016)',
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
