export type JourneyRecordCategory =
  | "Education"
  | "Degree"
  | "Professional Certification"
  | "Technical Certification"
  | "Design Certification"
  | "Employment"
  | "Teaching"
  | "Freelance and Consulting"
  | "Creative Milestones"
  | "Personal Projects";

export type CredentialFilterGroup =
  | "All"
  | "Academic"
  | "Design"
  | "Technology"
  | "Professional"
  | "Other";

export interface JourneyTimelineRecord {
  id: string;
  title: string;
  category: JourneyRecordCategory;
  institution?: string;
  organization?: string;
  designation?: string;
  startDate?: string;
  endDate?: string;
  issueDate?: string;
  completionDate?: string;
  description: string;
  credentialId?: string;
  verificationUrl?: string;
  image?: string;
  pdfUrl?: string;
  relatedProjectIds?: string[];
  evidenceSource: string;
  verificationStatus: "Verified Record" | "Certificate on File" | "Resume Verified" | "Portfolio Archive";
  displayOrder: number;
  filterGroup?: CredentialFilterGroup;
  highlights?: string[];
}

export interface ChapterAssetPreview {
  title: string;
  subtitle: string;
  image: string;
  href: string;
  tag: string;
}

export interface JourneyChapter {
  id: string;
  number: string;
  shortLabel: string;
  title: string;
  themeLine: string;
  subtitle: string;
  period: string;
  story: string;
  illustration: string;
  mobileIllustration: string;
  particleMapUrl: string;
  illustrationAlt: string;
  chapterBadge: string;
  layout: "right" | "left" | "wide" | "ecosystem";
  accentColor: string;
  secondaryAccent: string;
  transitionText: string;
  keyPoints: string[];
  achievements: string[];
  recordIds: string[];
  relatedAssets?: ChapterAssetPreview[];
}

export interface JourneyCounterStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface CreativeMilestoneProject {
  id: string;
  title: string;
  classification: "Implemented Production" | "Authentic Case Study" | "Interactive Prototype" | "UX Exploration" | "Product Concept" | "Client Deliverable";
  discipline: string;
  summary: string;
  href: string;
  proofNote: string;
}

export interface JourneyRoadmapPhase {
  phase: string;
  period: string;
  title: string;
  focus: string;
  disciplines: string[];
  anchorId: string;
}

export const JOURNEY_COUNTERS: JourneyCounterStat[] = [
  {
    id: "counter-experience",
    value: 10,
    suffix: "+",
    label: "Years of Experience",
    detail: "Cross-disciplinary engineering, teaching, creative direction & product craft",
  },
  {
    id: "counter-students",
    value: 2000,
    suffix: "+",
    label: "Students Trained",
    detail: "Design, UI/UX, and Web cohorts mentored across Delhi & Vadodara",
  },
  {
    id: "counter-credentials",
    value: 17,
    suffix: "",
    label: "Verified Credentials",
    detail: "B.E., M.Tech. Silver Medal (VTU), Google UX, Azure AI, EY, Arena & Cisco",
  },
  {
    id: "counter-works",
    value: 112,
    suffix: "+",
    label: "Curated Works",
    detail: "12 UI/UX studies, 13 exhibition galleries, and 10 4K motion & VFX reels",
  },
];

export const JOURNEY_AT_A_GLANCE = [
  {
    label: "Established Experience",
    value: "10+ Years",
    detail: "Continuous evolution across engineering, education, visual design & UX systems",
  },
  {
    label: "Academic Distinction",
    value: "B.E. & M.Tech.",
    detail: "First Class B.E. (Gujarat Univ.) & M.Tech. Silver Medal / Rank 2 (VTU)",
  },
  {
    label: "Teaching & Mentorship",
    value: "2,000+ Trained",
    detail: "Air Force School, Red & White Multimedia, and Ducat Pvt. Ltd. cohorts",
  },
  {
    label: "Verified Credentials",
    value: "17 Records",
    detail: "Original degrees, certificates, and offer letters preserved in archive",
  },
];

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: "chapter-01-foundation",
    number: "01",
    shortLabel: "Foundation",
    title: "The Foundation",
    themeLine: "ENGINEERING THE THINKING.",
    subtitle: "Analytical discipline, mechanical blueprints, and systems optimization",
    period: "2003 – 2014",
    story:
      "Every great creation begins with understanding how things work. My journey began with engineering, where I developed the discipline of analytical thinking, structured problem-solving, and understanding complex physical and production systems—culminating in an M.Tech. in Production Management (University 2nd Rank & Silver Medal at VTU).",
    illustration: "/images/journey/chapter-01-foundation.webp",
    mobileIllustration: "/images/journey/chapter-01-foundation-mobile.webp",
    particleMapUrl: "/images/journey/chapter-01-foundation-particles.json",
    illustrationAlt:
      "Cinematic 3D illustration of a mechanical engineering workshop where illuminated blueprints transform into glowing cyan digital particles.",
    chapterBadge: "Chapter 01 // The Foundation",
    layout: "right",
    accentColor: "#00E5FF",
    secondaryAccent: "#F5BA42",
    transitionText:
      "Mechanical blueprints gradually dissolve into luminous particles, carrying analytical rigor into the next chapter.",
    keyPoints: [
      "B.E. Mechanical Engineering (First Class, 2003–2007) — Parul Institute / Gujarat University",
      "M.Tech. Production Management (2010–2012, VTU) — First Class with Distinction, University 2nd Rank & Silver Medal",
      "CNC Programming (Govt. of Gujarat, 2007), Pro/ENGINEER CADD (2009), C/C++ Grade A (2014)",
      "Service Engineer at Cosmos Enterprises (Aug 2007 – Nov 2008) & Technical Support at MSM Hydropneumatic (Apr 2013 – Mar 2014)",
    ],
    achievements: [
      "VTU University Rank 2 & Silver Medal",
      "Top 500 PGCET & Top 800 GCET",
      "First Class B.E. & Distinction M.Tech.",
    ],
    recordIds: [
      "edu-cbse-12",
      "deg-be-mech",
      "deg-mtech-vtu",
      "cert-cnc-2007",
      "cert-proe-2009",
      "emp-cosmos",
      "emp-msm",
      "cert-cpp-2014",
    ],
  },
  {
    id: "chapter-02-educator",
    number: "02",
    shortLabel: "Educator",
    title: "The Educator",
    themeLine: "KNOWLEDGE BECOMES IMPACT.",
    subtitle: "Transforming technical precision into classroom mentorship & creative confidence",
    period: "2009 – Present",
    story:
      "Knowledge becomes more meaningful when it is shared. Teaching gave me the opportunity to transform technical understanding into practical learning, guide students, and help others discover their creative potential—from lecturing in CNC systems and teaching Computer Science at Air Force School Pune to mentoring 2,000+ learners in UI/UX and Graphic Design.",
    illustration: "/images/journey/chapter-02-educator.webp",
    mobileIllustration: "/images/journey/chapter-02-educator-mobile.webp",
    particleMapUrl: "/images/journey/chapter-02-educator-particles.json",
    illustrationAlt:
      "Cinematic 3D illustration of a technology educator in a dark digital lab with glowing cyan and violet knowledge particles flowing to student workstations.",
    chapterBadge: "Chapter 02 // The Educator",
    layout: "left",
    accentColor: "#00E5FF",
    secondaryAccent: "#8B5CF6",
    transitionText:
      "Knowledge particles radiate into individual light trails, transforming structured instruction into visual expression.",
    keyPoints: [
      "Lecturer — Sigma Institute (Jan 2009 – Jan 2010): CNC systems & production workflows",
      "PGT Computer — Air Force School, Pune (Aug 2015 – Jul 2017): Computer science curriculum & coordination",
      "IT Faculty — Red & White Multimedia (Jan 2023 – Nov 2023): Appreciation Letter for student training",
      "IT Consultant & Design Mentor — Ducat Pvt. Ltd., Delhi (Aug 2024 – Present): 2,000+ students mentored across UI/UX & Graphics",
    ],
    achievements: [
      "2,000+ Students Trained & Mentored",
      "Appreciation Letter — Red & White",
      "CCNA R&S & Multi-Cohort Leadership",
    ],
    recordIds: ["teach-sigma", "teach-airforce", "teach-redwhite", "emp-ducat"],
  },
  {
    id: "chapter-03-creative-evolution",
    number: "03",
    shortLabel: "Creative Studio",
    title: "The Creative Evolution",
    themeLine: "FROM STRUCTURE TO VISUAL EXPRESSION.",
    subtitle: "Graphic design, brand identity, movie posters, 4K editing & motion graphics",
    period: "2020 – Present",
    story:
      "Engineering taught me how to think. Creativity taught me how to communicate. My journey expanded into graphic design, branding, visual storytelling, video editing, and motion graphics—producing theatrical movie posters, editorial spreads, vector brand systems, commercial 4K reels, and live client brand collateral.",
    illustration: "/images/journey/chapter-03-creative-evolution.webp",
    mobileIllustration: "/images/journey/chapter-03-creative-evolution-mobile.webp",
    particleMapUrl: "/images/journey/chapter-03-creative-evolution-particles.json",
    illustrationAlt:
      "Cinematic 3D studio illustration showing blueprints dissolving into colorful digital artwork, vector Bezier curves, and motion editing timelines.",
    chapterBadge: "Chapter 03 // The Creative Evolution",
    layout: "wide",
    accentColor: "#3B82F6",
    secondaryAccent: "#8B5CF6",
    transitionText:
      "Artwork, typography, and motion timelines crystallize into structured digital interface panels.",
    keyPoints: [
      "Arena Certified Professional in Graphics, Web Design & Development (Distinction, 2021–2022)",
      "Audio-Video Editing (Certificate of Merit) & Visual Effects in After Effects (Arena Animation, 2022)",
      "ARCSI Brand Identity & Frontend Delivery (2022): logo, standees, banners, stationery & website",
      "112 curated artworks across 13 gallery rooms, 68 Photoshop masters & 10 4K motion/VFX showreels",
    ],
    achievements: [
      "112 Curated Gallery Artworks",
      "10 4K Motion & VFX Showreels",
      "Arena Distinction & Merit",
    ],
    recordIds: ["cert-arena-web", "cert-arena-video", "cert-arena-vfx", "freelance-arcsi"],
    relatedAssets: [
      {
        title: "Theatrical Movie Posters",
        subtitle: "Chiaroscuro keyart & billing blocks",
        image: "/images/graphics/movie poster.png",
        href: "/gallery/posters",
        tag: "9 Posters",
      },
      {
        title: "Surreal Photo Manipulation",
        subtitle: "16-bit compositing & matte art",
        image: "/images/graphics/my-work/magazine1.png",
        href: "/gallery/manipulation",
        tag: "14 Works",
      },
      {
        title: "Brand Identity & Vector Systems",
        subtitle: "Geometric marks & style guides",
        image: "/images/illustrator/portfolio-cover.png",
        href: "/gallery/branding",
        tag: "Brand Lab",
      },
      {
        title: "VFX & 4K Motion Reels",
        subtitle: "Premiere Pro, After Effects & DaVinci",
        image: "/images/vfx_showreel_thumbnail.png",
        href: "/motion",
        tag: "10 Reels",
      },
    ],
  },
  {
    id: "chapter-04-product-thinker",
    number: "04",
    shortLabel: "Product Thinker",
    title: "The Product Thinker",
    themeLine: "DESIGNING EXPERIENCES, NOT JUST INTERFACES.",
    subtitle: "Research, information architecture, design systems & AI-assisted workflows",
    period: "2022 – Present",
    story:
      "Design became more than visual expression. I began thinking about people, products, interaction systems, and the complete experience behind every digital solution—combining Google UX Design methodology, user journey mapping, tokenized Figma architectures, and Microsoft Azure AI fundamentals.",
    illustration: "/images/journey/chapter-04-product-thinker.webp",
    mobileIllustration: "/images/journey/chapter-04-product-thinker-mobile.webp",
    particleMapUrl: "/images/journey/chapter-04-product-thinker-particles.json",
    illustrationAlt:
      "Cinematic 3D illustration of a designer before floating glass wireframes, user journey diagrams, and luminous AI UX network connections.",
    chapterBadge: "Chapter 04 // The Product Thinker",
    layout: "right",
    accentColor: "#00E5FF",
    secondaryAccent: "#8B5CF6",
    transitionText:
      "Floating design interfaces connect through glowing luminous lines, forming an interconnected product ecosystem.",
    keyPoints: [
      "Google UX Design Professional Certificate (8 Courses, 2026) — Empathize, Wireframe, Prototype & Test",
      "Microsoft Certified: Azure AI Fundamentals (AI-900) & Azure Fundamentals (AZ-900) (2024)",
      "EY & Microsoft AI Skills Passport (2026) & Data Visualization With Power BI (2024)",
      "Lo-Fi to Mid-Fi to High-Fi progressions, design token hierarchies & interactive UX heuristic audits",
    ],
    achievements: [
      "Google 8-Course UX Certificate",
      "Microsoft AI-900 & AZ-900 Certified",
      "12 End-to-End UX Case Studies",
    ],
    recordIds: ["cert-google-ux", "cert-azure-ai", "cert-azure-az900", "cert-ey-ai", "cert-powerbi-2024"],
    relatedAssets: [
      {
        title: "PresentX Lo-Fi Wireframes",
        subtitle: "Structural outline-to-slide IA",
        image: "/images/ux/presentx/presenterx_lofi_wireframe.png",
        href: "/ux?project=presentx",
        tag: "Wireframes",
      },
      {
        title: "PresentX Design System",
        subtitle: "Tokenized palette, type & elevation",
        image: "/images/ux/presentx/presenterx_design_system.png",
        href: "/ux?project=presentx",
        tag: "Design Tokens",
      },
      {
        title: "DeepAstro User Journey Flows",
        subtitle: "Multi-flow Vedic guidance architecture",
        image: "/images/ux/deepastro-user-journey-flows.jpg",
        href: "/ux?project=deepastro",
        tag: "User Flows",
      },
      {
        title: "TradeX Pro Terminal System",
        subtitle: "Obsidian signal tokens & WCAG AA",
        image: "/images/ux/tradex/case-study-preview.png",
        href: "/ux?project=tradex",
        tag: "Fintech UX",
      },
    ],
  },
  {
    id: "chapter-05-builder",
    number: "05",
    shortLabel: "The Builder",
    title: "The Builder",
    themeLine: "TURNING IDEAS INTO DIGITAL PRODUCTS.",
    subtitle: "Uniting engineering precision, design craft, AI workflows & production code",
    period: "2024 – Present",
    story:
      "Today, I bring together engineering thinking, teaching experience, visual craftsmanship, product design, and emerging technologies to conceptualize and build meaningful digital experiences—spanning celestial AI intelligence, quantitative fintech terminals, security consoles, operating systems, and live commercial retail software.",
    illustration: "/images/journey/chapter-05-builder.webp",
    mobileIllustration: "/images/journey/chapter-05-builder-mobile.webp",
    particleMapUrl: "/images/journey/chapter-05-builder-particles.json",
    illustrationAlt:
      "Monumental cinematic 3D illustration of a designer overlooking an interconnected universe of floating product worlds and converging particle streams.",
    chapterBadge: "Chapter 05 // The Builder",
    layout: "ecosystem",
    accentColor: "#00E5FF",
    secondaryAccent: "#3B82F6",
    transitionText:
      "All five chapters emit luminous particle streams converging into one unified P monogram constellation.",
    keyPoints: [
      "Production Retail Software: VS VERONIXX web commerce + offline SQLite ESC/POS thermal billing",
      "Flagship AI & Fintech UX Systems: DeepAstro (16 Boards), TradeX Pro, PresentX, SecureX, FutureMind, CosmosX & DesignOS",
      "Frontend Stack & Certifications: Next.js, React, TypeScript, Tailwind CSS, JavaScript (LearnVern), CSS & HTML",
      "Early Product Exploration: JobOS career clarity sketches & XPortfolio Living Creative Universe",
    ],
    achievements: [
      "VS VERONIXX Live Retail POS",
      "8+ Flagship Digital Product Ecosystems",
      "Full-Stack React / Next.js Execution",
    ],
    recordIds: ["proj-veronixx", "proj-ux-suite", "cert-js-learnvern", "cert-css-2024", "cert-html-2021"],
    relatedAssets: [
      {
        title: "DeepAstro",
        subtitle: "Celestial intelligence & 16-board cosmic UX",
        image: "/images/ux/deepastro/DeepAstro-page-01.png",
        href: "/ux?project=deepastro",
        tag: "Celestial AI",
      },
      {
        title: "TradeX Pro",
        subtitle: "Financial intelligence & order-depth visualization",
        image: "/images/ux/tradex/case-study-preview.png",
        href: "/ux?project=tradex",
        tag: "FinTech HUD",
      },
      {
        title: "PresentX",
        subtitle: "Presentation systems & AI deck storytelling",
        image: "/images/ux/presentx/presenterx_highfi_dashboard.png",
        href: "/ux?project=presentx",
        tag: "Slide OS",
      },
      {
        title: "DesignOS",
        subtitle: "Connected AI knowledge & telemetry OS",
        image: "/images/ux/projects/Ux projects overview.png",
        href: "/ux?project=designos",
        tag: "Knowledge OS",
      },
      {
        title: "FutureMind",
        subtitle: "Adaptive career intelligence & skill mapping",
        image: "/images/ux/futuremind/overview-case-study.png",
        href: "/ux?project=futuremind",
        tag: "Career AI",
      },
      {
        title: "JobOS (Concept Sketch)",
        subtitle: "Early career & opportunity discovery mark",
        image: "/images/ux/jobos/sketch-logo.png",
        href: "/ux?project=futuremind",
        tag: "Concept Origin",
      },
      {
        title: "SecureX",
        subtitle: "Zero-trust cybersecurity & assessment console",
        image: "/images/ux/projects/secureX.png",
        href: "/ux?project=securex",
        tag: "Security SOC",
      },
      {
        title: "VS VERONIXX",
        subtitle: "Production business storefront & offline POS",
        image: "/images/clients/veronixx/veronixx.png",
        href: "/ux?project=veronixx",
        tag: "Live Production",
      },
    ],
  },
];

export const JOURNEY_RECORDS: JourneyTimelineRecord[] = [
  // ── Education & Degrees ───────────────────────────────────
  {
    id: "edu-cbse-12",
    title: "All India Senior School Certificate Examination (Class XII)",
    category: "Education",
    institution: "Kendriya Vidyalaya No. 1, Harni Road, Baroda (CBSE)",
    completionDate: "May 23, 2003",
    description:
      "Senior secondary foundation in English, Mathematics, Physics, Chemistry, and Biology.",
    credentialId: "Roll No. 1200678",
    image: "/certificates/12th.jpg",
    evidenceSource: "public/certificates/12th.jpg",
    verificationStatus: "Certificate on File",
    displayOrder: 1,
    filterGroup: "Academic",
  },
  {
    id: "deg-be-mech",
    title: "Bachelor of Engineering (B.E.) — Mechanical Engineering",
    category: "Degree",
    institution: "Parul Institute of Engineering & Technology — Gujarat University",
    startDate: "2003",
    endDate: "2007",
    completionDate: "Examined 2007 · Conferred Jan 30, 2008",
    description:
      "Four-year undergraduate engineering degree graduated with First Class honors in Mechanical Engineering.",
    image: "/certificates/Btech Certi.jpg",
    evidenceSource: "public/certificates/Btech Certi.jpg & public/resume.pdf",
    verificationStatus: "Certificate on File",
    displayOrder: 2,
    filterGroup: "Academic",
  },
  {
    id: "deg-mtech-vtu",
    title: "Master of Technology (M.Tech.) — Production Management",
    category: "Degree",
    institution: "KLS Gogte Institute of Technology, Belgaum — VTU Karnataka",
    startDate: "2010",
    endDate: "2012",
    completionDate: "July 2012 Exam · Conferred Apr 05, 2013",
    description:
      "First Class with Distinction. Awarded University Second Rank / Silver Medal (VTU) and Second Rank at Gogte Institute of Technology; qualified Top 500 PGCET & Top 800 GCET (2010).",
    credentialId: "USN 2GI10MPM07 · Rank Cert RC11 000100",
    image: "/certificates/Mtech certi.jpg",
    evidenceSource: "public/certificates/Mtech certi.jpg, 1stuniversity.jpg, 1stcollege.jpg & public/resume.pdf",
    verificationStatus: "Certificate on File",
    displayOrder: 3,
    filterGroup: "Academic",
  },

  // ── Employment & Teaching ─────────────────────────────────
  {
    id: "emp-cosmos",
    title: "Service Engineer (Graduate Engineer Trainee)",
    category: "Employment",
    organization: "Cosmos Enterprises / Cosmos Pvt. Ltd. (Vadodara)",
    designation: "Service Engineer / Graduate Engineer Trainee",
    startDate: "Aug 2007",
    endDate: "Nov 2008",
    description:
      "Technical support and installation of CNC machines, preventive maintenance schedules, and live customer application demonstrations.",
    credentialId: "Offer Ref: CE/HR/OL/2007-08 (Oct 1, 2007)",
    image: "/certificates/cosmos offer.jpg",
    evidenceSource: "public/resume.pdf & public/certificates/cosmos offer.jpg",
    verificationStatus: "Resume Verified",
    displayOrder: 4,
    highlights: [
      "CNC machine installation & customer commissioning",
      "Preventive maintenance & application engineering demos",
    ],
  },
  {
    id: "teach-sigma",
    title: "Lecturer — CNC Systems & Product Management",
    category: "Teaching",
    organization: "Sigma Institute",
    designation: "Lecturer",
    startDate: "Jan 2009",
    endDate: "Jan 2010",
    description:
      "Provided academic counselling and technical classroom instruction in CNC machinery and product management.",
    evidenceSource: "public/resume.pdf",
    verificationStatus: "Resume Verified",
    displayOrder: 5,
    highlights: [
      "Classroom instruction on CNC technology & production workflows",
      "Student academic & career counselling",
    ],
  },
  {
    id: "emp-msm",
    title: "Technical Support Engineer",
    category: "Employment",
    organization: "MSM Hydropneumatic",
    designation: "Tech Support",
    startDate: "Apr 2013",
    endDate: "Mar 2014",
    description:
      "Delivered technical troubleshooting and sales-engineering support for industrial client requirements.",
    evidenceSource: "public/resume.pdf",
    verificationStatus: "Resume Verified",
    displayOrder: 6,
    highlights: [
      "Technical & sales diagnostics for industrial accounts",
    ],
  },
  {
    id: "teach-airforce",
    title: "PGT Computer Science",
    category: "Teaching",
    organization: "Air Force School, Pune",
    designation: "PGT Computer",
    startDate: "Aug 2015",
    endDate: "Jul 2017",
    description:
      "Delivered senior-school computer science instruction, conducted interviews, and coordinated academic administrative workflows.",
    evidenceSource: "public/resume.pdf",
    verificationStatus: "Resume Verified",
    displayOrder: 7,
    highlights: [
      "Computer science curriculum delivery",
      "Interview panels & academic coordination",
    ],
  },
  {
    id: "freelance-arcsi",
    title: "Brand Identity & Website Frontend Designer",
    category: "Freelance and Consulting",
    organization: "ARCSI (Vadodara)",
    designation: "Brand & Frontend Designer",
    startDate: "2022",
    endDate: "2022",
    description:
      "Created complete brand identity collateral (logo, standees, banners, stationery) and implemented the company website frontend.",
    evidenceSource: "public/resume.pdf",
    verificationStatus: "Resume Verified",
    displayOrder: 8,
    highlights: [
      "Full visual identity package: logo, standee, banner & stationery",
      "Responsive web frontend implementation",
    ],
  },
  {
    id: "teach-redwhite",
    title: "IT Faculty",
    category: "Teaching",
    organization: "Red & White Multimedia",
    designation: "IT Faculty",
    startDate: "Jan 2023",
    endDate: "Nov 2023",
    description:
      "Trained learners in IT & multimedia disciplines, conducted student counselling, and received a company appreciation letter for performance.",
    evidenceSource: "public/resume.pdf",
    verificationStatus: "Resume Verified",
    displayOrder: 9,
    highlights: [
      "Received official appreciation letter from Red & White Multimedia",
      "Student mentoring & client relationship support",
    ],
  },
  {
    id: "emp-ducat",
    title: "IT Consultant & Design Mentor",
    category: "Employment",
    organization: "Ducat Pvt. Ltd. (Delhi / Vikaspuri)",
    designation: "IT Consultant",
    startDate: "Aug 2024",
    endDate: "Present",
    description:
      "Counselling and live demos for Graphics & UI/UX, consultation on digital marketing graphics, and hands-on training across UI/UX, graphic design, and web development (2,000+ cumulative students mentored across cohorts).",
    evidenceSource: "public/resume.pdf, src/components/About.tsx & src/components/CareerTimeline.tsx",
    verificationStatus: "Resume Verified",
    displayOrder: 10,
    highlights: [
      "UI/UX, Figma, Graphic Design & Web Development cohort training",
      "Digital marketing & creative workflow consultation",
      "2,000+ students mentored across structured studio cohorts",
    ],
  },

  // ── Creative & Product Milestones ─────────────────────────
  {
    id: "proj-veronixx",
    title: "VS VERONIXX — Storefront & Offline Retail POS Platform",
    category: "Creative Milestones",
    organization: "Commercial Client Delivery",
    designation: "Lead Designer & Full-Stack Builder",
    startDate: "2024",
    endDate: "Present",
    description:
      "Implemented production web storefront paired with an offline-capable SQLite ESC/POS thermal billing terminal and retail print identity collateral.",
    relatedProjectIds: ["veronixx"],
    evidenceSource: "src/data/uxProjects.ts",
    verificationStatus: "Portfolio Archive",
    displayOrder: 11,
  },
  {
    id: "proj-ux-suite",
    title: "12 UI/UX Case Studies, 112 Artworks & 10 4K Showreels",
    category: "Personal Projects",
    organization: "XPortfolio Creative Universe",
    designation: "Product Designer & Creative Technologist",
    startDate: "2020",
    endDate: "Present",
    description:
      "Documented 12 product UX studies (DeepAstro, TradeX Pro, CosmosX, PresentX, FutureMind, SecureX), 112 artworks across 13 gallery rooms, and 10 4K motion/VFX productions.",
    relatedProjectIds: ["deepastro", "tradex", "cosmosx", "presentx", "futuremind", "securex"],
    evidenceSource: "src/data/uxProjects.ts & src/data/gallery/categories.ts",
    verificationStatus: "Portfolio Archive",
    displayOrder: 12,
  },

  // ── Verified Certifications (14 Professional/Tech/Design + 3 Academic above = 17) ──
  {
    id: "cert-google-ux",
    title: "Google UX Design Professional Certificate (8 Courses)",
    category: "Design Certification",
    institution: "Google / Coursera",
    completionDate: "Aug 11, 2026",
    issueDate: "Aug 11, 2026",
    description:
      "Eight-course professional certificate covering empathize, define, ideate, wireframing, Figma prototyping, usability testing, and UX for social good.",
    credentialId: "DLBW18D47BFK",
    verificationUrl: "https://coursera.org/verify/professional-cert/DLBW18D47BFK",
    pdfUrl: "/certificates/Google UX.pdf",
    evidenceSource: "public/certificates/Google UX.pdf",
    verificationStatus: "Certificate on File",
    displayOrder: 13,
    filterGroup: "Design",
  },
  {
    id: "cert-ey-ai",
    title: "AI Skills Passport",
    category: "Technical Certification",
    institution: "EY (Ernst & Young) & Microsoft",
    issueDate: "2026",
    description:
      "Completed general and employability tracks covering AI concepts, sustainability, business, entrepreneurship, and technology.",
    image: "/certificates/Ai_Skill_Passport.png",
    pdfUrl: "/certificates/Ai skill Passport.pdf",
    evidenceSource: "public/certificates/Ai_Skill_Passport.png & Ai skill Passport.pdf",
    verificationStatus: "Certificate on File",
    displayOrder: 14,
    filterGroup: "Technology",
  },
  {
    id: "cert-css-2024",
    title: "CSS Certification Course",
    category: "Technical Certification",
    institution: "Programming Hub (Google Developers Launchpad)",
    issueDate: "June 3, 2024",
    description: "Verified proficiency in modern CSS styling, layout mechanics, and responsive styling.",
    credentialId: "1717396899344",
    image: "/certificates/css.jpg",
    evidenceSource: "public/certificates/css.jpg",
    verificationStatus: "Certificate on File",
    displayOrder: 15,
    filterGroup: "Technology",
  },
  {
    id: "cert-azure-ai",
    title: "Microsoft Certified: Azure AI Fundamentals (AI-900)",
    category: "Technical Certification",
    institution: "Microsoft",
    issueDate: "May 10, 2024",
    description:
      "Validated understanding of machine learning workloads, computer vision, NLP, and generative AI services on Microsoft Azure.",
    credentialId: "3DB200B3FD7F65F6 · Cert 40O703-83D599",
    image: "/certificates/azure ai.jpg",
    evidenceSource: "public/certificates/azure ai.jpg",
    verificationStatus: "Certificate on File",
    displayOrder: 16,
    filterGroup: "Technology",
  },
  {
    id: "cert-powerbi-2024",
    title: "Data Visualization With Power BI",
    category: "Technical Certification",
    institution: "Great Learning Academy",
    issueDate: "May 2024",
    description: "Structured training in visual analytics, dashboard reporting, and data storytelling with Power BI.",
    image: "/certificates/Power BI.jpg",
    evidenceSource: "public/certificates/Power BI.jpg",
    verificationStatus: "Certificate on File",
    displayOrder: 17,
    filterGroup: "Technology",
  },
  {
    id: "cert-azure-az900",
    title: "Microsoft Certified: Azure Fundamentals (AZ-900)",
    category: "Technical Certification",
    institution: "Microsoft",
    issueDate: "March 18, 2024",
    description:
      "Verified foundational knowledge of cloud architecture, Azure compute/networking services, security, and governance.",
    credentialId: "8E2ADC42F9C517E2 · Cert A4N673-35E2A5",
    image: "/certificates/azure fundamentals.jpg",
    evidenceSource: "public/certificates/azure fundamentals.jpg",
    verificationStatus: "Certificate on File",
    displayOrder: 18,
    filterGroup: "Technology",
  },
  {
    id: "cert-js-learnvern",
    title: "JavaScript Designer Course",
    category: "Technical Certification",
    institution: "LearnVern (NSDC Skill India / TOPS Technologies)",
    startDate: "Oct 2022",
    endDate: "Nov 2022",
    issueDate: "28 Nov 2022",
    description: "Practical client-side JavaScript interaction scripting and browser DOM programming.",
    credentialId: "CAN_22272305261936",
    image: "/certificates/java.jpg",
    evidenceSource: "public/certificates/java.jpg",
    verificationStatus: "Certificate on File",
    displayOrder: 19,
    filterGroup: "Technology",
  },
  {
    id: "cert-arena-web",
    title: "Arena Certified Professional in Graphics, Web Design & Development",
    category: "Design Certification",
    institution: "Arena Animation (Aptech, Baroda-Sayajigunj)",
    startDate: "3 Apr 2021",
    endDate: "24 Aug 2022",
    issueDate: "9 Sep 2022",
    description:
      "Completed with Distinction. Comprehensive studio training in graphic design systems, web layout architecture, and frontend development.",
    credentialId: "CR1000452220909080001140009",
    image: "/certificates/arena web design.jpg",
    evidenceSource: "public/certificates/arena web design.jpg",
    verificationStatus: "Certificate on File",
    displayOrder: 20,
    filterGroup: "Design",
  },
  {
    id: "cert-arena-video",
    title: "Audio-Video Editing (Certificate of Merit)",
    category: "Design Certification",
    institution: "Arena Animation (Aptech, Baroda-Sayajigunj)",
    startDate: "20 Oct 2021",
    endDate: "24 Aug 2022",
    issueDate: "9 Sep 2022",
    description:
      "44-hour studio course completed with Credit grade covering non-linear editing, pacing, and audio synchronization.",
    credentialId: "CR1000452220909080001140010",
    image: "/certificates/Arena video editing.jpg",
    evidenceSource: "public/certificates/Arena video editing.jpg",
    verificationStatus: "Certificate on File",
    displayOrder: 21,
    filterGroup: "Design",
  },
  {
    id: "cert-arena-vfx",
    title: "Visual Effect (After Effects)",
    category: "Design Certification",
    institution: "Arena Animation (Aptech, Baroda-Sayajigunj)",
    startDate: "1 Jun 2022",
    endDate: "30 Jun 2022",
    issueDate: "9 Sep 2022",
    description:
      "26-hour focused visual effects and motion compositing certification in Adobe After Effects.",
    credentialId: "CR1000452220909080001140011",
    image: "/certificates/arena visual.jpg",
    evidenceSource: "public/certificates/arena visual.jpg",
    verificationStatus: "Certificate on File",
    displayOrder: 22,
    filterGroup: "Design",
  },
  {
    id: "cert-html-2021",
    title: "HTML Certification Course",
    category: "Technical Certification",
    institution: "Programming Hub (Google Developers Launchpad)",
    issueDate: "March 20, 2021",
    description: "Semantic HTML structure, accessibility foundations, and modern document authoring.",
    credentialId: "1616232969643",
    image: "/certificates/html.jpg",
    evidenceSource: "public/certificates/html.jpg",
    verificationStatus: "Certificate on File",
    displayOrder: 23,
    filterGroup: "Technology",
  },
  {
    id: "cert-ethical-2021",
    title: "Ethical Hacking Certification Course",
    category: "Technical Certification",
    institution: "Programming Hub (Google Developers Launchpad)",
    issueDate: "March 2, 2021",
    description: "Security fundamentals, vulnerability awareness, and defensive system hygiene.",
    credentialId: "1614685646705",
    image: "/certificates/ethical.jpg",
    evidenceSource: "public/certificates/ethical.jpg",
    verificationStatus: "Certificate on File",
    displayOrder: 24,
    filterGroup: "Technology",
  },
  {
    id: "cert-itbasic-2021",
    title: "IT Basics Certification Course",
    category: "Technical Certification",
    institution: "Programming Hub (Google Developers Launchpad)",
    issueDate: "March 1, 2021",
    description: "Foundational information technology systems and computing architecture.",
    credentialId: "1614592112371",
    image: "/certificates/it basic.jpg",
    evidenceSource: "public/certificates/it basic.jpg",
    verificationStatus: "Certificate on File",
    displayOrder: 25,
    filterGroup: "Other",
  },
  {
    id: "cert-ccna-2018",
    title: "CCNA (Cisco Certified Network Associates) R&S Training",
    category: "Technical Certification",
    institution: "TAC Global Network (Vadodara)",
    issueDate: "26 Feb 2018",
    description:
      "Training in network routing & switching architectures, subnetting, and enterprise connectivity.",
    image: "/certificates/ccna.jpg",
    evidenceSource: "public/certificates/ccna.jpg",
    verificationStatus: "Certificate on File",
    displayOrder: 26,
    filterGroup: "Technology",
  },
  {
    id: "cert-cpp-2014",
    title: "C & C++ Programming",
    category: "Technical Certification",
    institution: "Global Technologies (Belgaum)",
    startDate: "Jan 2014",
    endDate: "Mar 2014",
    description:
      "Structured and object-oriented programming in C and C++, completed with Grade A.",
    image: "/certificates/C.jpg",
    evidenceSource: "public/certificates/C.jpg",
    verificationStatus: "Certificate on File",
    displayOrder: 27,
    filterGroup: "Technology",
  },
  {
    id: "cert-proe-2009",
    title: "Advance Diploma in Mechanical CADD (Pro/ENGINEER)",
    category: "Professional Certification",
    institution: "Engineer's Gurukul (Vadodara)",
    completionDate: "10 May 2009",
    description:
      "Parametric 3D mechanical CAD assemblies, engineering drafting, and structural tolerances.",
    credentialId: "PEVAD0877",
    image: "/certificates/proe.jpg",
    evidenceSource: "public/certificates/proe.jpg",
    verificationStatus: "Certificate on File",
    displayOrder: 28,
    filterGroup: "Professional",
  },
  {
    id: "cert-cnc-2007",
    title: "CNC Programming (Hi-Tech Training Scheme)",
    category: "Professional Certification",
    institution: "Dept. of Employment & Training, Govt. of Gujarat (Tarsali, Vadodara)",
    startDate: "02 Jan 2007",
    endDate: "12 Jan 2007",
    description:
      "Two-week full-time theoretical and practical training in CNC machining programming.",
    credentialId: "CNC-3041",
    image: "/certificates/cnc.jpg",
    evidenceSource: "public/certificates/cnc.jpg",
    verificationStatus: "Certificate on File",
    displayOrder: 29,
    filterGroup: "Professional",
  },
];

export const CREATIVE_MILESTONE_PROJECTS: CreativeMilestoneProject[] = [
  {
    id: "veronixx",
    title: "VS VERONIXX",
    classification: "Implemented Production",
    discipline: "E-Commerce + Offline ESC/POS",
    summary: "Commercial storefront and offline SQLite ESC/POS checkout console built and delivered for an operating retail business.",
    href: "/ux?project=veronixx",
    proofNote: "Live retail product & POS walkthrough",
  },
  {
    id: "deepastro",
    title: "DeepAstro",
    classification: "Authentic Case Study",
    discipline: "AI Life & Vedic Intelligence UX",
    summary: "16-board end-to-end product architecture transforming complex astrological systems into structured human guidance.",
    href: "/ux?project=deepastro",
    proofNote: "16-board verified UX case study",
  },
  {
    id: "tradex",
    title: "TradeX Pro",
    classification: "Authentic Case Study",
    discipline: "Fintech Trading Terminal",
    summary: "High-density quantitative trading interface unifying depth heatmaps, order docking, and WCAG AA contrast tokens.",
    href: "/ux?project=tradex",
    proofNote: "4-board case study + brand tokens",
  },
  {
    id: "cosmosx",
    title: "CosmosX",
    classification: "UX Exploration",
    discipline: "Aerospace Telemetry HUD",
    summary: "10-board mission control exploration using orbital telemetry arcs and 3-tier alert hierarchy.",
    href: "/ux?project=cosmosx",
    proofNote: "10-board UX exploration",
  },
  {
    id: "presentx",
    title: "PresentX",
    classification: "Interactive Prototype",
    discipline: "AI Presentation OS",
    summary: "Lo-Fi to Mid-Fi to High-Fi editorial workspace pairing outline copilot logic with live slide rendering.",
    href: "/ux?project=presentx",
    proofNote: "Full wireframe-to-high-fi progression",
  },
  {
    id: "futuremind",
    title: "FutureMind",
    classification: "Authentic Case Study",
    discipline: "AI Career Operating System",
    summary: "Modular skill-gap mapping and adaptive career pathway interface with structured dark editorial cards.",
    href: "/ux?project=futuremind",
    proofNote: "Overview case study board",
  },
  {
    id: "securex",
    title: "SecureX",
    classification: "Product Concept",
    discipline: "Cybersecurity SOC Console",
    summary: "Security operations center UX concept organizing alert triage and incident response signals.",
    href: "/ux?project=securex",
    proofNote: "Conceptual security architecture",
  },
  {
    id: "creative-archives",
    title: "13 Galleries & Motion Lab",
    classification: "Client Deliverable",
    discipline: "Posters · Branding · 4K Reels",
    summary: "112 curated graphic artworks across 13 rooms, 68 Photoshop masters, and 10 4K video/VFX showreels.",
    href: "/gallery",
    proofNote: "Complete creative & motion archive",
  },
];

export const JOURNEY_ROADMAP_PHASES: JourneyRoadmapPhase[] = [
  {
    phase: "Phase 01",
    period: "2003 – 2014",
    title: "Engineering Foundations & M.Tech. Distinction",
    focus: "CBSE XII, B.E. Mechanical (Gujarat Univ.), VTU M.Tech. Silver Medal / Rank 2, Cosmos & MSM",
    disciplines: ["Mechanical CAD", "Production Management", "CNC & C++"],
    anchorId: "chapter-01-foundation",
  },
  {
    phase: "Phase 02",
    period: "2009 – Present",
    title: "Educator & Technical Mentor",
    focus: "Sigma Institute, Air Force School Pune, Red & White Multimedia, and Ducat Pvt. Ltd. (2,000+ mentored)",
    disciplines: ["CS Pedagogy", "Design Critique", "2,000+ Learners"],
    anchorId: "chapter-02-educator",
  },
  {
    phase: "Phase 03",
    period: "2020 – Present",
    title: "Creative Studio & Visual Storytelling",
    focus: "Arena Animation Distinction & Merit, ARCSI Brand/Web, 112 Artworks & 10 4K Showreels",
    disciplines: ["Brand Identity", "Movie Posters", "Motion & VFX"],
    anchorId: "chapter-03-creative-evolution",
  },
  {
    phase: "Phase 04",
    period: "2022 – Present",
    title: "Product Thinking & Digital Building",
    focus: "Google UX, Azure AI-900/AZ-900, EY AI Passport, VS Veronixx POS & 12 Product UX Studies",
    disciplines: ["UI/UX Systems", "AI Workflows", "Next.js & React"],
    anchorId: "chapter-05-builder",
  },
];

export const FUTURE_ASPIRATIONS = [
  {
    title: "Creative Technology",
    desc: "Shipping accessible, fluid interfaces where React, TypeScript, and custom vector motion work seamlessly together.",
  },
  {
    title: "Product Innovation & Advanced UX",
    desc: "Simplifying high-density operational workflows across fintech, telemetry, commerce, and knowledge systems.",
  },
  {
    title: "AI-Assisted Experiences",
    desc: "Designing transparent human-in-the-loop AI interfaces grounded in clarity, predictability, and real user trust.",
  },
  {
    title: "Creative Education & Mentorship",
    desc: "Continuing to mentor aspiring designers and engineers in systems thinking, craft discipline, and honest execution.",
  },
];
