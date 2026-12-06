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

export interface JourneyChapter {
  id: string;
  number: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  period: string;
  story: string;
  illustration: string;
  illustrationAlt: string;
  chapterBadge: string;
  keyPoints: string[];
  recordIds: string[];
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

export const JOURNEY_AT_A_GLANCE = [
  {
    label: "Academic Foundation",
    value: "B.E. & M.Tech.",
    detail: "First Class B.E. (Gujarat Univ.) & M.Tech. Silver Medal / 2nd Rank (VTU)",
  },
  {
    label: "Teaching & Mentorship",
    value: "500+ Learners",
    detail: "Design, UI/UX & Web Development cohorts across Delhi & Vadodara",
  },
  {
    label: "Dedicated Design Craft",
    value: "3+ Years",
    detail: "12 UI/UX studies, 112 gallery artworks & 10 4K motion reels",
  },
  {
    label: "Verified Credentials",
    value: "17 Records",
    detail: "Google UX, Microsoft Azure AI/AZ-900, EY, Arena, Cisco & academic files",
  },
];

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: "chapter-foundations",
    number: "01",
    shortLabel: "Foundations",
    title: "The Beginning — Curiosity to Capability",
    subtitle: "Analytical curiosity, science schooling, and mechanical systems thinking",
    period: "2003 – 2007",
    story:
      "Every meaningful journey begins with curiosity. Senior secondary science studies at Kendriya Vidyalaya No. 1 (Baroda) and four years of Mechanical Engineering at Parul Institute of Engineering & Technology (Gujarat University) forged a disciplined analytical mindset—turning curiosity about how physical systems work into structured technical capability.",
    illustration: "/illustrations/journey/journey-foundations.svg",
    illustrationAlt:
      "Editorial illustration of the explorer studying at a sunlit desk with books and distant mountains through a window.",
    chapterBadge: "Chapter 01 // Curiosity & Engineering Roots",
    keyPoints: [
      "CBSE Senior School Certificate (Mathematics, Physics, Chemistry, Biology) — KV No. 1 Baroda (2003)",
      "Hands-on CNC Programming training under Govt. of Gujarat Hi-Tech Training Scheme (Jan 2007)",
      "B.E. Mechanical Engineering (First Class, 2003–2007) — Parul Institute / Gujarat University",
    ],
    recordIds: ["edu-cbse-12", "cert-cnc-2007", "deg-be-mech"],
  },
  {
    id: "chapter-education",
    number: "02",
    shortLabel: "MTech & Beyond",
    title: "Deepening Knowledge — MTech & Beyond",
    subtitle: "Systems optimization, academic excellence, and continuous technical upskilling",
    period: "2009 – 2019",
    story:
      "Learning became more than a requirement. It became a way to understand systems, solve problems, and build a stronger technical foundation—from parametric 3D CAD modeling and a First Class with Distinction M.Tech. in Production Management (University Second Rank / Silver Medal at VTU) to C/C++ programming and Cisco network routing.",
    illustration: "/illustrations/journey/journey-education.svg",
    illustrationAlt:
      "Editorial illustration of a modern university campus colonnade with the explorer carrying academic books.",
    chapterBadge: "Chapter 02 // Systems & Academic Distinction",
    keyPoints: [
      "Top 500 PGCET (Karnataka, 2010) & Top 800 GCET (Gujarat, 2010) entrance rankings",
      "M.Tech. Production Management (VTU, 2010–2012) — First Class with Distinction, University 2nd Rank / Silver Medal",
      "Parametric CADD Pro/Engineer (2009), C/C++ Grade A (2014), and Cisco CCNA R&S Training (2018)",
    ],
    recordIds: ["cert-proe-2009", "deg-mtech-vtu", "cert-cpp-2014", "cert-ccna-2018"],
  },
  {
    id: "chapter-professional",
    number: "03",
    shortLabel: "Professional Practice",
    title: "Applying Learning — Professional Foundations",
    subtitle: "Real-world engineering support, client diagnostics, and IT consulting",
    period: "2007 – Present",
    story:
      "The next chapter was about transforming knowledge into practical experience—installing and supporting precision CNC machinery at Cosmos Pvt. Ltd., handling client technical support at MSM Hydropneumatic, delivering branding and web work, and consulting on graphics, UX, and digital infrastructure at Ducat Pvt. Ltd. in Delhi.",
    illustration: "/illustrations/journey/journey-professional.svg",
    illustrationAlt:
      "Editorial illustration of a modern IT consulting workspace overlooking a skyline with dual monitors.",
    chapterBadge: "Chapter 03 // Industry Execution & Consulting",
    keyPoints: [
      "Service Engineer / Graduate Engineer Trainee — Cosmos Enterprises / Cosmos Pvt. Ltd., Vadodara (Aug 2007 – Nov 2008)",
      "Tech Support — MSM Hydropneumatic (Apr 2013 – Mar 2014) handling client technical and sales diagnostics",
      "IT Consultant — Ducat Pvt. Ltd., Delhi (Aug 2024 – Present): UI/UX & Graphics consulting, demos, and student mentoring",
    ],
    recordIds: ["emp-cosmos", "emp-msm", "emp-ducat"],
  },
  {
    id: "chapter-teaching",
    number: "04",
    shortLabel: "Teaching & Mentoring",
    title: "Sharing Knowledge — Growing Together",
    subtitle: "Empowering 500+ learners across engineering, computing, and design craft",
    period: "2009 – Present",
    story:
      "Knowledge becomes more meaningful when it is shared. Teaching across Sigma Institute, Air Force School Pune, Red & White Multimedia, and Ducat Pvt. Ltd. created an opportunity to guide 500+ students toward practical confidence, structured design thinking, and creative independence.",
    illustration: "/illustrations/journey/journey-mentoring.svg",
    illustrationAlt:
      "Editorial illustration of a digital classroom where the explorer mentors learners in front of illuminated design boards.",
    chapterBadge: "Chapter 04 // Pedagogy & 500+ Mentored Students",
    keyPoints: [
      "Lecturer — Sigma Institute (Jan 2009 – Jan 2010): CNC machine & product management instruction",
      "PGT Computer — Air Force School, Pune (Aug 2015 – Jul 2017): Computer science pedagogy & coordination",
      "IT Faculty — Red & White Multimedia (Jan 2023 – Nov 2023) & IT Consultant/Mentor — Ducat Pvt. Ltd. (500+ students)",
    ],
    recordIds: ["teach-sigma", "teach-airforce", "teach-redwhite", "emp-ducat"],
  },
  {
    id: "chapter-creative",
    number: "05",
    shortLabel: "Creative Evolution",
    title: "A Multidisciplinary Creative Journey",
    subtitle: "Uniting UI/UX systems, visual art, 4K motion, AI workflows, and frontend code",
    period: "2020 – Present",
    story:
      "Different disciplines began to connect. Arena Animation training in Graphics, Web Design, Video Editing, and After Effects merged with Google UX Design, Microsoft Azure AI, and modern React/Next.js engineering—evolving into a cohesive practice spanning 12 UX studies, 112 artworks, 10 4K reels, and live client production.",
    illustration: "/illustrations/journey/journey-creative-universe.svg",
    illustrationAlt:
      "Editorial illustration of a multidisciplinary creative studio with UI layouts, vector Bezier paths, and motion timelines.",
    chapterBadge: "Chapter 05 // Design × Motion × Creative Technology",
    keyPoints: [
      "Implemented Client Production: VS VERONIXX Storefront & Offline ESC/POS Terminal + ARCSI Branding & Web",
      "Product UX Flagships: DeepAstro (16 Boards), TradeX Pro, FutureMind, PresentX, CosmosX & SecureX",
      "Visual & Motion Archive: 112 artworks across 13 gallery rooms, 68 Photoshop masters & 10 4K reels",
    ],
    recordIds: ["freelance-arcsi", "proj-veronixx", "proj-ux-suite", "cert-google-ux", "cert-ey-ai"],
  },
  {
    id: "chapter-future",
    number: "06",
    shortLabel: "The Future",
    title: "Continuing the Journey",
    subtitle: "Aspirations at the intersection of human-centered UX, AI, and creative technology",
    period: "2026 & Beyond",
    story:
      "The journey continues. The next chapter focuses on building meaningful digital products, advancing AI-assisted UX architectures, mentoring emerging creators, and shipping thoughtful software where engineering precision and visual craft work as one.",
    illustration: "/illustrations/journey/journey-future.svg",
    illustrationAlt:
      "Editorial illustration of the explorer standing on a mountain viewpoint looking toward a luminous sunrise horizon.",
    chapterBadge: "Chapter 06 // Horizon & Aspirations",
    keyPoints: [
      "Creative Technology & Production Engineering with React, Next.js, TypeScript, and Design Tokens",
      "Human-Centered AI Experiences that pair transparent control with low cognitive load",
      "Creative Education & Open Design Systems that elevate both teams and learners",
    ],
    recordIds: [],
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
      "Counselling and live demos for Graphics & UI/UX, consultation on digital marketing graphics, and hands-on training across UI/UX, graphic design, and web development (500+ cumulative students mentored across cohorts).",
    evidenceSource: "public/resume.pdf, src/components/About.tsx & src/components/CareerTimeline.tsx",
    verificationStatus: "Resume Verified",
    displayOrder: 10,
    highlights: [
      "UI/UX, Figma, Graphic Design & Web Development cohort training",
      "Digital marketing & creative workflow consultation",
      "500+ students mentored across structured studio cohorts",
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
    period: "2003 – 2007",
    title: "Engineering Foundations",
    focus: "Senior schooling (CBSE) & Mechanical Engineering (B.E. First Class, Gujarat Univ.)",
    disciplines: ["Mathematics", "CAD", "CNC Programming"],
    anchorId: "chapter-foundations",
  },
  {
    phase: "Phase 02",
    period: "2007 – 2014",
    title: "Industry Support & M.Tech. Distinction",
    focus: "Cosmos Enterprises, Sigma Lecturer, VTU M.Tech. Silver Medal / 2nd Rank & MSM Support",
    disciplines: ["Production Management", "Pro/ENGINEER", "C / C++"],
    anchorId: "chapter-education",
  },
  {
    phase: "Phase 03",
    period: "2015 – 2022",
    title: "Teaching & Visual Media Pivot",
    focus: "PGT Computer (Pune), CCNA R&S, Arena Animation Distinction & ARCSI Brand/Web",
    disciplines: ["Teaching", "Graphic Design", "Video & VFX"],
    anchorId: "chapter-teaching",
  },
  {
    phase: "Phase 04",
    period: "2023 – Present",
    title: "UX Systems, Mentorship & Creative Tech",
    focus: "Red & White Faculty, Ducat IT Consultant (500+ mentored), Google UX, Azure AI, VS Veronixx & 12 UX Studies",
    disciplines: ["UI/UX Design", "Next.js & React", "AI Workflows"],
    anchorId: "chapter-creative",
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
