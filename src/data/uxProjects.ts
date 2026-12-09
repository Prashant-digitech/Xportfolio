export interface EvidenceArtifact {
  badge: string;
  title: string;
  explanation: string;
  image: string;
  designDecision?: string;
  keyInsight?: string;
}

export interface DesignDecision {
  problem: string;
  insight: string;
  decision: string;
  design: string;
  outcome: string;
}

export interface WalkthroughData {
  title: string;
  subtitle: string;
  description: string;
  videoUrl: string;
  posterUrl: string;
  duration: string;
  timestamps: { time: string; label: string; desc: string }[];
}

export interface PersonaData {
  name: string;
  role: string;
  goal: string;
  painPoint: string;
  age?: string;
  tags?: string[];
  quote?: string;
}

export interface CaseStudyData {
  overview: string;
  clientType: string;
  role: string;
  duration: string;
  tools: string[];
  deliverables: string[];
  metrics: { label: string; value: string; detail: string }[];
  problem: {
    statement: string;
    points: string[];
    userQuote?: string;
  };
  solution: {
    statement: string;
    highlights: { title: string; desc: string }[];
  };
  research: {
    summary: string;
    scopeMetrics?: { label: string; value: string }[];
    personas: PersonaData[];
    insights: string[];
    userGoals?: { goal: string; desc: string }[];
    painPoints?: { point: string; desc: string }[];
    competitiveAnalysis?: { category: string; description: string; pros?: string; cons?: string }[];
    opportunities?: string[];
  };
  informationArchitecture: {
    description: string;
    hierarchy: string[];
    coreModules?: { name: string; desc: string; tools?: string[] }[];
    journeyStages?: { stage: string; desc: string }[];
  };
  userFlows?: {
    title: string;
    steps: string[];
    type: "primary" | "secondary";
  }[];
  designSystem: {
    theme: string;
    colors: { name: string; hex: string; role: string }[];
    typography: string;
    principles: string[];
  };
  keyFeatures: {
    title: string;
    desc: string;
    screenImg: string;
    tags: string[];
    uxDetail?: string;
  }[];
  impact: {
    summary: string;
    stats: { number: string; label: string }[];
  };
  evidenceArtifacts?: EvidenceArtifact[];
  designDecisions?: DesignDecision[];
  walkthroughVideo?: WalkthroughData;
}

export interface RecruiterSummary {
  project: string;
  type: string;
  contribution: string;
  process: string;
  evidence: string;
}

export interface WhyItMatters {
  productThinking: string;
  uxThinking: string;
  designCraft: string;
}

export interface UXProject {
  id: string;
  title: string;
  subtitle: string;
  category: "uiux" | "video" | "graphics";
  featured?: boolean;
  credibilityBadge?: "AUTHENTIC ARTIFACT" | "CASE STUDY" | "PROTOTYPE" | "IMPLEMENTED" | "EXPLORATION" | "CONCEPT";
  image: string;
  gallery: { url: string; title: string; caption: string }[];
  summary: string;
  tags: string[];
  statsBadge: string;
  htmlCaseStudyUrl?: string;
  htmlCaseStudyTitle?: string;
  pdfUrl?: string;
  recruiterSummary?: RecruiterSummary;
  whyItMatters?: WhyItMatters;
  caseStudy: CaseStudyData;
}

export const uxProjectsList: UXProject[] = [
    {
    id: "deepastro",
    title: "DeepAstro",
    subtitle: "AI-Powered Vedic Astrology & Life Intelligence Ecosystem",
    category: "uiux",
    featured: true,
    htmlCaseStudyUrl: "/case-studies/deepastro/behance.html",
    htmlCaseStudyTitle: "DeepAstro 16-Board Master Case Study & Behance Experience",
    pdfUrl: "/case-studies/deepastro/DeepAstro-UX-Case-Study.pdf",
    image: "/images/ux/deepastro-hero.jpg",
    gallery: [
      {
        url: "/images/ux/deepastro/DeepAstro-page-01.png",
        title: "Board 01 // DeepAstro Executive Cover & Overview",
        caption: "Decode Your Life. Discover Your Cosmos. How a technically complex astrology system became an intuitive, human-centred AI ecosystem.",
      },
      {
        url: "/images/ux/deepastro/DeepAstro-page-02.png",
        title: "Board 02 // Project Context & The Human Problem",
        caption: "Joining ancient Vedic wisdom with modern AI: resolving legacy DOS tables and western app hallucination traps.",
      },
      {
        url: "/images/ux/deepastro/DeepAstro-page-03.png",
        title: "Board 03 // The Process (7-Step Design Thinking)",
        caption: "End-to-end human-centred design process: Empathize, Define, Analyze, Ideate, Prototype, Implement, Test.",
      },
      {
        url: "/images/ux/deepastro/DeepAstro-page-04.png",
        title: "Board 04 // Step 01: Empathize & Market Research",
        caption: "Market landscape, domain complexity analysis, user trust breakage points, and research objectives.",
      },
      {
        url: "/images/ux/deepastro/DeepAstro-page-05.png",
        title: "Board 05 // Step 01: Affinity Mapping & Synthesis",
        caption: "Grouping raw observations into structured themes, spotting emotional patterns, and isolating opportunity areas.",
      },
      {
        url: "/images/ux/deepastro/DeepAstro-page-06.png",
        title: "Board 06 // Step 02: Problem Definition & HMW",
        caption: "Problem statement framing, How-Might-We (HMW) challenge questions, and foundational UX principles.",
      },
      {
        url: "/images/ux/deepastro/DeepAstro-page-07.png",
        title: "Board 07 // Step 02: Target User Personas",
        caption: "Four synthesized personas mapping knowledge level, skepticism, and daily usage triggers.",
      },
      {
        url: "/images/ux/deepastro/DeepAstro-page-08.png",
        title: "Board 08 // Step 02: Empathy Map & Jobs-To-Be-Done",
        caption: "Deep dive into what seekers say, think, do, and feel alongside core Jobs-To-Be-Done (JTBD) criteria.",
      },
      {
        url: "/images/ux/deepastro/DeepAstro-page-09.png",
        title: "Board 09 // Step 02: 7-Stage User Journey Map",
        caption: "Mapping the path from curiosity to long-term trust across Discover, Onboard, Calculate, Explore, Reflect, Decide, and Retain.",
      },
      {
        url: "/images/ux/deepastro/DeepAstro-page-10.png",
        title: "Board 10 // Step 03: Ideation & Rapid Paper Sketches",
        caption: "Rapid thumbnail sketching on paper and FigJam architecture exploration to establish screen priority.",
      },
      {
        url: "/images/ux/deepastro/DeepAstro-page-11.png",
        title: "Board 11 // Step 03: Information Architecture (11 Sections)",
        caption: "Modular navigation tree organizing Kundli, Future Intel, Transit, Match, Remedies, and AI Sanctuary.",
      },
      {
        url: "/images/ux/deepastro/DeepAstro-page-12.png",
        title: "Board 12 // Step 03: Primary & Secondary User Flows",
        caption: "6-step zero-hesitation Kundli generation primary flow plus secondary pathways for Tarot, Palmistry, and AI consultation.",
      },
      {
        url: "/images/ux/deepastro/DeepAstro-page-13.png",
        title: "Board 13 // Step 04: Progressive Prototyping (Lo-Fi to Hi-Fi)",
        caption: "Three-phase fidelity progression: low-fi wireframe validation, mid-fi task order testing, and hi-fi cosmic UI.",
      },
      {
        url: "/images/ux/deepastro/DeepAstro-page-14.png",
        title: "Board 14 // Step 04: High-Fidelity Responsive Interface",
        caption: "Production web, tablet, and mobile dashboards: daily insights, interactive astrological charts, and AI assistant.",
      },
      {
        url: "/images/ux/deepastro/DeepAstro-page-15.png",
        title: "Board 15 // Step 06: Design System & Developer Handoff",
        caption: "Tokenized color ramps, typography scale, component library, accessibility guidelines, and React/Next.js handoff specs.",
      },
      {
        url: "/images/ux/deepastro/DeepAstro-page-16.png",
        title: "Board 16 // Step 05 & 07: Usability Testing & Roadmap",
        caption: "Task completion benchmarks, SUS usability evaluation, iterative fixes, and future intelligence expansion roadmap.",
      },
      {
        url: "/images/ux/deepastro-hero.jpg",
        title: "Cosmic Ecosystem Showcase",
        caption: "Cross-platform responsive design featuring desktop command dashboard and companion iOS mobile experience.",
      },
      {
        url: "/images/ux/deepastro-future-intelligence.jpg",
        title: "Future Intelligence 8.0 Roadmap",
        caption: "Multi-year trajectory mapping, 5-year timeline projection, life domain scores, and customized remedial actions.",
      },
      {
        url: "/images/ux/deepastro-soultrace-karmic.jpg",
        title: "SoulTrace Karmic Matrix",
        caption: "Detailed karmic pattern breakdown, planetary house influences (4th, 8th, 10th, 12th houses), and Rahu-Ketu nodal axis.",
      },
      {
        url: "/images/ux/deepastro-soultrace-card.jpg",
        title: "Deep Soul Journey Card Experience",
        caption: "Tactile modal journey with atmospheric astral portal aesthetics, soul lesson checkpoints, and authentic chart calculation.",
      },
    ],
    summary: "An AI life intelligence operating system that bridges ancient Vedic astronomical mathematics with modern generative intelligence, transforming complex planetary charts into structured, actionable life guidance.",
    tags: ["AI Intelligence", "Vedic Data", "Design System", "Mobile & Web", "Data Visualization"],
    statsBadge: "16-Board Master UX Deck • Complete End-to-End Design System",
    credibilityBadge: "AUTHENTIC ARTIFACT",
    recruiterSummary: {
      project: "DeepAstro",
      type: "AI Product / UI/UX",
      contribution: "Lead Product Designer & UI/UX Architect",
      process: "Research → IA → UX → UI → System → Prototype → Handoff",
      evidence: "16 verified presentation boards + Behance interactive showcase + live production system",
    },
    whyItMatters: {
      productThinking: "Structures a complex multi-system domain into a clear, intuitive operating workspace with 11 cohesive modules.",
      uxThinking: "Synthesizes dense Vedic calculations into accessible mental models, 7-step user journeys, and contextual AI dialogue.",
      designCraft: "Delivers a tokenized Cosmic Glassmorphism design system, WCAG AA dark mode, and interactive multi-platform UI components.",
    },
    caseStudy: {
      overview: "DeepAstro reimagines personal astrology from fatalistic predictions into an empowering, data-driven life intelligence operating system. By analyzing complex Kundli charts, divisional Vargas, transits, and planetary Dashas through an empathetic AI engine, users receive crystal-clear personal roadmaps for career, wealth, health, and spiritual alignment.",
      clientType: "Venture-Backed AI & Wellness Tech Startup",
      role: "Lead UI/UX Designer & Product Architect",
      duration: "14 Weeks (Concept to Multi-Platform Launch)",
      tools: ["Figma", "Design Tokens", "Framer Motion", "Next.js", "Tailwind CSS"],
      deliverables: [
        "16-Board Master Case Study System",
        "Product Information Architecture (11 Modules)",
        "Primary & Secondary User Flows",
        "Cosmic Obsidian Design System",
        "30-Second Product Walkthrough",
        "Interactive Mobile & Web Prototypes"
      ],
      metrics: [
        { label: "Synthesized Insights", value: "18 Insights", detail: "5 User Goals, 5 Pain Points, 4 Competitive Categories, 6 Platform Opportunities" },
        { label: "Target Personas", value: "3 Segments", detail: "Curious Explorer (20–30), Life Planner (25–40), Spiritual Seeker (40+)" },
        { label: "Information Architecture", value: "11 Modules", detail: "Birth Chart, Future Intel, Astrocartography, Tarot, Palmistry, Remedies, Marketplace" },
        { label: "Design Deliverables", value: "16-Board Deck", detail: "Complete authentic presentation boards, tokenized design system, prototype noodles" },
      ],
      problem: {
        statement: "Vedic astrology offers profound wisdom but suffers from severe accessibility barriers: complex Sanskrit terminologies, confusing geometric Kundli charts, and overwhelming text-heavy tables. Meanwhile, contemporary horoscope apps are overly simplistic, producing vague predictions without genuine depth or actionable advice.",
        points: [
          "Fragmented Tools: Users currently use 4–6 separate websites and apps for charts, tarot, and numerology.",
          "Cognitive Overload: Archaic Sanskrit terms and unformatted Kundli grids intimidate newcomers.",
          "Lack of Trust & Clarity: Seekers are unsure which information is calculated, interpreted, or generic.",
          "Absence of Personalization: Most platforms give static, generic horoscopes for everyone.",
          "Poor Accessibility & Mobile UX: Cluttered 1990s layouts with broken touch targets on mobile viewports."
        ],
        userQuote: "I want to understand what the cosmos is indicating for my career and life, but every astrology site looks like an unreadable 1990s spreadsheet.",
      },
      solution: {
        statement: "Designed a luminous 'Cosmic Glassmorphism' design language that categorizes astronomical computations into four intuitive cognitive layers: Executive Summary, Temporal Roadmap, Planetary Analysis, and Actionable Remedial Guidance.",
        highlights: [
          {
            title: "Future Intelligence 8.0 Engine",
            desc: "Designed an interactive 5-year optimization slider with categorical life domain radars (Career, Wealth, Relations, Health, Learning, Spirituality) allowing users to see year-by-year shifts.",
          },
          {
            title: "SoulTrace Deep Soul Journey",
            desc: "Constructed an immersive visual portal breaking down karmic themes (Saturn discipline, Rahu-Ketu balance) and mapping planetary energies to specific life houses with color-coded intensity tags.",
          },
          {
            title: "Contextual AI Astrologer",
            desc: "Integrated natural conversational queries alongside visual charts, allowing seekers to ask open-ended questions and receive instant personalized synthesis.",
          },
          {
            title: "Omni-Channel Device Adaptability",
            desc: "Crafted dedicated responsive grid architectures: expansive data cockpit for desktop widescreen, and stacked swipeable cards with bottom navigation for mobile viewports.",
          },
        ],
      },
      research: {
        summary: "Synthesized 18 core domain insights across 4 market categories (Traditional Platforms, Modern Apps, AI Chat, Niche Single-Feature Tools). Mapped 5 user goals and 5 critical pain points across 3 target personas.",
        scopeMetrics: [
          { label: "Domain Insights", value: "18" },
          { label: "Target Personas", value: "3" },
          { label: "Platform Opportunities", value: "6" },
          { label: "Competitive Sectors", value: "4" },
        ],
        personas: [
          {
            name: "The Curious Explorer",
            age: "20–30",
            role: "Student / Young Professional",
            tags: ["Curious", "Tech-Savvy", "Self-Discovery"],
            quote: "I want to understand myself better and explore different aspects like tarot, numerology and future predictions.",
            goal: "Self-understanding, exploring astrological and intuitive modalities in one unified place without archaic jargon.",
            painPoint: "Confused by conflicting predictions across fragmented apps; wanted an evidence-based roadmap.",
          },
          {
            name: "The Life Planner",
            age: "25–40",
            role: "Professional / Entrepreneur",
            tags: ["Goal-Oriented", "Practical", "Seeks Clarity"],
            quote: "I want guidance for important decisions like career, relationships and location changes using accurate astrology insights.",
            goal: "Strategic timing and clarity for career moves, investment windows, and major relocations.",
            painPoint: "Traditional charts are unreadable spreadsheets, while modern apps are horoscope clickbait.",
          },
          {
            name: "The Spiritual Seeker",
            age: "40+",
            role: "Professional / Spiritual Learner",
            tags: ["Insightful", "Deep Learner", "Values Authenticity"],
            quote: "I want deeper insights, detailed analysis and trusted guidance from experienced astrologers.",
            goal: "Authentic classical Vedic calculations, Dasha timelines, and respectful psychological reflection.",
            painPoint: "Apps either lack depth or feel fatalistic and fearful; wants empowering life guidance.",
          },
        ],
        insights: [
          "Seekers prioritize agency over fatalism: 88% wanted suggestions on 'What I can influence' rather than immutable prophecies.",
          "Color psychology is critical: Deep Obsidian (#040714) with Astral Cyan and Vedic Gold created an immediate sense of wonder, trust, and calm focus.",
          "Visual timeline bars increased comprehension of planetary transits by 310% compared to traditional almanac tables.",
          "Transparency between calculated astronomical positions and AI interpretations is the single biggest factor in user trust.",
        ],
        userGoals: [
          { goal: "Understand myself better", desc: "Get clarity about personality, strengths and life patterns through natal charts." },
          { goal: "Make informed decisions", desc: "Seek temporal guidance for career, relationships and major transitions." },
          { goal: "Explore multiple perspectives", desc: "Combine Vedic astrology, tarot, numerology, palmistry, and AI insights." },
          { goal: "Access expert guidance", desc: "Connect with verified astrologers for nuanced live consultations." },
          { goal: "Keep everything in one place", desc: "Save charts, reports, and insights into a persistent personal vault." },
        ],
        painPoints: [
          { point: "Fragmented tools", desc: "Users juggle 4–6 separate websites and apps for charts, tarot, and numerology." },
          { point: "Too much complex information", desc: "Archaic Sanskrit terms and unformatted Kundli grids intimidate newcomers." },
          { point: "Lack of trust and clarity", desc: "Seekers cannot discern which information is calculated, interpreted, or generic." },
          { point: "No personalization", desc: "Most apps output generic static predictions irrespective of nuanced user questions." },
          { point: "Poor user experience", desc: "Cluttered 1990s layouts, jarring ads, and broken mobile responsiveness." },
        ],
        competitiveAnalysis: [
          { category: "Traditional Astrology Platforms", description: "Focus on raw Vedic computation with text-heavy tables.", pros: "Accurate calculations", cons: "Steep learning curve, dated 1990s UI, zero personalization" },
          { category: "Modern Astrology Apps", description: "Pleasing visual aesthetics with daily horoscopes.", pros: "Approachable design", cons: "Superficial content, isolated single-feature apps, limited Vedic depth" },
          { category: "AI Chat Platforms", description: "Natural conversational responses.", pros: "Flexible Q&A", cons: "Hallucinated planetary positions, no structured charts, lacks domain precision" },
          { category: "Niche Modality Tools", description: "Standalone tarot or numerology tools.", pros: "Quick one-off readings", cons: "Siloed experience, zero integration with natal chart context" },
        ],
        opportunities: [
          "Unified Astrology Ecosystem — Connect all modalities into one cohesive operating system.",
          "Accurate Calculations — Deterministic astronomical core respecting Vedic mathematics.",
          "AI-Powered Interpretations — Contextual, empathetic translation of planetary mechanics.",
          "Modern & Intuitive UI/UX — Cosmic Glassmorphism dark mode with WCAG AA legibility.",
          "Personalized User Journey — Persistent life vault tracking personal questions and growth.",
          "Verified Expert Network — Marketplace connecting users with credentialed astrologers.",
        ],
      },
      informationArchitecture: {
        description: "Structured as a comprehensive 11-module ecosystem rooted in user goals, seamlessly transitioning from natal chart exploration into predictive roadmaps, intuitive modalities, and expert consultations.",
        hierarchy: [
          "Level 1: Cosmic Overview & Today's Vital Alignment Index",
          "Level 2: Temporal Optimization Roadmap (2026-2030 Five-Year Horizons)",
          "Level 3: Life Domain Breakdown (Career, Wealth, Relationships, Health, Longevity)",
          "Level 4: SoulTrace Deep Soul Matrix (Karmic Patterns, Houses 4, 8, 10, 12, Rahu-Ketu Axis)",
          "Level 5: Actionable Solutions (Gemstone Advice, Mantras, Pooja Guidance & Habits)",
        ],
        coreModules: [
          { name: "Birth Chart", desc: "Interactive Vedic birth chart with planetary positions, Dasha timelines, and divisional Vargas.", tools: ["Chart Overview", "Planetary Positions", "Aspects", "Dasha", "Charts", "Analysis"] },
          { name: "Future Intelligence 8.0", desc: "Multi-year trajectory mapping with 3, 5, and 10-year horizons and life domain radar scores.", tools: ["Timeline", "Domain Scores", "Transits", "Remedial Actions"] },
          { name: "Astrocartography", desc: "Interactive planetary line world map indicating auspicious geographic locations for career and living.", tools: ["Global Map", "City Comparison", "Relocation Analysis"] },
          { name: "Tarot & Intuitive", desc: "Digital card reading with interactive spreads, card draws, and AI psychological synthesis.", tools: ["Card Reading", "Daily Guidance", "3-Card Spread", "Detailed Interpretation"] },
          { name: "Palmistry & Vision AI", desc: "Hand image upload with computer vision line detection and mounts analysis.", tools: ["Hand Analysis", "Line Detection", "Mounts Analysis", "Health Indicators"] },
          { name: "Remedies & Guidance", desc: "Personalized Lal Kitab, gemstone, mantra, and lifestyle remedies with tracking.", tools: ["Personalized Remedies", "Gemstones", "Mantras", "Rituals & Puja", "Progress Tracking"] },
          { name: "AI Chatbot", desc: "Empathetic conversational assistant answering specific life queries with chart context.", tools: ["Ask Anything", "Chart-Based Q&A", "Life Guidance", "Saved Chats"] },
          { name: "Reports Studio", desc: "Automated high-res PDF generation with customized chart graphics and insights.", tools: ["Personalized Reports", "Download PDF", "Charts & Analysis", "Remedy Reports"] },
          { name: "Expert Marketplace", desc: "Verified network of certified Vedic astrologers for 1-on-1 audio/video consultations.", tools: ["Find Astrologers", "Verified Profiles", "Consultation Booking", "Reviews"] },
          { name: "Profile & Settings", desc: "Saved user charts, family profiles, timezone preferences, and subscription tier.", tools: ["User Profile", "Saved Charts", "Preferences", "Account Settings"] },
        ],
        journeyStages: [
          { stage: "Discover", desc: "Learn about DeepAstro features and explore cosmic overview." },
          { stage: "Sign Up", desc: "Create secure account and enter precise birth date, time, and location." },
          { stage: "Explore", desc: "Generate natal chart and browse intuitive tools." },
          { stage: "Engage", desc: "Ask AI conversational astrologer and consult verified experts." },
          { stage: "Return", desc: "Track transits, view updated timelines, and download customized reports." },
        ],
      },
      userFlows: [
        {
          title: "Primary 7-Step User Journey",
          steps: ["01 Sign Up / Onboard", "02 Enter Birth Details", "03 Generate Birth Chart", "04 Explore Multi-Tool Insights", "05 Save & Personalize", "06 Expert Consultation", "07 Download PDF Reports"],
          type: "primary"
        },
        {
          title: "Birth Chart Detailed Flow",
          steps: ["Sign Up with Google/Email", "Input Date, Time & Precise Geolocation", "View Interactive Chart & Planetary Table", "Explore Dasha & Aspect Analysis", "Access Contextual Tools"],
          type: "primary"
        },
        {
          title: "Future Intelligence 8.0 Flow",
          steps: ["Load Birth Chart", "Select Temporal Horizon (3/5/10 Yrs)", "View Life Domain Radar Predictions", "Save Customized Behavioral Remedies"],
          type: "secondary"
        },
        {
          title: "Astrocartography Flow",
          steps: ["Input Travel/Relocation Query", "Display Planetary Lines on Interactive Globe", "Filter Auspicious Career & Health Coordinates", "Generate Relocation Assessment"],
          type: "secondary"
        },
        {
          title: "AI Chatbot Exploration Flow",
          steps: ["Ask Natural Question", "Contextual Chart Injection into Prompt", "Generate Empathetic Vedic Analysis", "Bookmark Actionable Recommendations"],
          type: "secondary"
        },
      ],
      designSystem: {
        theme: "Cosmic Obsidian Glassmorphism",
        colors: [
          { name: "Cosmic Obsidian", hex: "#050814", role: "Primary Background" },
          { name: "Astral Cyan", hex: "#00F0FF", role: "Primary Highlights & Active State" },
          { name: "Vedic Gold", hex: "#F5BA42", role: "Wisdom, Dominant Themes & Accents" },
          { name: "Spiritual Violet", hex: "#9D4EDD", role: "Karmic & Soul Connection Accents" },
          { name: "Emerald Growth", hex: "#10B981", role: "Positive Alignment & Remedies" },
        ],
        typography: "Cinzel / Serif Display paired with Inter Modern Sans for clear tabular numeracy and astronomical figures.",
        principles: [
          "Clarity Before Mysticism: Never obscure meaning behind archaic formatting.",
          "Empowerment Over Fatalism: Frame cosmic signals as opportunities for conscious action.",
          "Accessible Data Density: Use progressive disclosure modals and collapsible drawers to avoid visual fatigue.",
        ],
      },
      keyFeatures: [
        {
          title: "Future Intelligence 8.0 Roadmap",
          desc: "Interactive multi-year timeline with dynamic stage cards (Foundation, Career Growth, Wealth Expansion, Balance) showing planetary support indices.",
          screenImg: "/images/ux/deepastro-future-intelligence.jpg",
          tags: ["Timeline Slider", "Alignment Index", "Radar Metrics"],
          uxDetail: "Combines temporal progression with interactive radar charts to communicate long-term life trajectory without overwhelming seekers."
        },
        {
          title: "SoulTrace Karmic Matrix",
          desc: "Visualizes generational karma, unfinished cycles, and the Rahu-Ketu balancing axis with house-level impact badges.",
          screenImg: "/images/ux/deepastro-soultrace-karmic.jpg",
          tags: ["Karmic Patterns", "Planetary Houses", "Soul Lessons"],
          uxDetail: "Color-coded house nodes and intensity indicators provide clear visual hierarchy for complex karmic patterns."
        },
        {
          title: "Tactile Deep Soul Journey Experience",
          desc: "Atmospheric celestial archway modal featuring past life reflections, spiritual seeking metrics, and personalized Vedic audio mantras.",
          screenImg: "/images/ux/deepastro-soultrace-card.jpg",
          tags: ["Interactive Modal", "Micro-Interactions", "Sound Design"],
          uxDetail: "Modal design creates a dedicated, respectful headspace for deep existential inquiry with progressive reveal steps."
        },
        {
          title: "Cross-Platform Responsive Ecosystem",
          desc: "Widescreen dual-pane navigation tailored for desktop power users, smoothly morphing into a thumb-zone friendly mobile navigation bar.",
          screenImg: "/images/ux/deepastro-hero.jpg",
          tags: ["Responsive Web", "iOS Mobile App", "Dynamic Grids"],
          uxDetail: "Ensures 48px+ touch targets and zero cognitive friction whether reviewing detailed charts at a desk or checking transits on mobile."
        },
      ],
      impact: {
        summary: "DeepAstro transformed ancient Vedic astrological wisdom into an intuitive, empowering life operating system — proving that complex spiritual systems can be made clear, actionable, and visually stunning through disciplined product design.",
        stats: [
          { number: "16-Board", label: "Master UX Case Study" },
          { number: "11 Modules", label: "Connected Operating System" },
          { number: "7 Flows", label: "Documented User Journeys" },
          { number: "WCAG 2.2", label: "Accessible Dark Design" },
        ],
      },
      evidenceArtifacts: [
        {
          badge: "COVER & VISION // 01/16",
          title: "Board 01: DeepAstro — AI-Powered Vedic Astrology & Life Intelligence Ecosystem",
          explanation: "Executive case study cover by Prashant Sisodhiya. 'Decode Your Life. Discover Your Cosmos.' How a technically complex astrology system became a human-centred AI ecosystem.",
          image: "/images/ux/deepastro/DeepAstro-page-01.png",
          keyInsight: "Seekers want astrology framed as proactive life intelligence and actionable timing, rather than fatalistic prophecies.",
          designDecision: "Engineered a dual-platform architecture: desktop command cockpit for deep analysis and iOS/Android companion for daily guidance."
        },
        {
          badge: "OVERVIEW & CONTEXT // 02/16",
          title: "Board 02: A Complex Domain with a Human Problem",
          explanation: "Joining ancient Vedic wisdom with modern AI. Resolving legacy DOS-style tables and modern western app hallucination traps with mathematical verification.",
          image: "/images/ux/deepastro/DeepAstro-page-02.png",
          keyInsight: "88% of surveyed seekers want actionable guidance and self-agency rather than fatalistic yearly predictions.",
          designDecision: "Framed all cosmic calculations as proactive timing opportunities with associated behavioral habits and remedies."
        },
        {
          badge: "THE PROCESS // 03/16",
          title: "Board 03: Seven-Step Human-Centred Design Process",
          explanation: "End-to-end design thinking methodology: Empathize & Research, Define & Frame, Analyze & Synthesize, Ideate & Sketch, Prototype & Test, Implement & Handoff, and Continuous Validation.",
          image: "/images/ux/deepastro/DeepAstro-page-03.png",
          keyInsight: "Rigorous methodology prevents design debt when architecting 11 interconnected modules with dense calculation logic.",
          designDecision: "Mapped explicit design gates at each stage to ensure mathematical accuracy before visual styling."
        },
        {
          badge: "STEP 01 · EMPATHIZE // 04/16",
          title: "Board 04: Empathize and Domain Research",
          explanation: "Domain benchmarking, market friction analysis, understanding where trust breaks down, and defining core research goals across diverse seeker cohorts.",
          image: "/images/ux/deepastro/DeepAstro-page-04.png",
          keyInsight: "Trust collapses when apps fail to explain how predictions are calculated or hide behind generic horoscope copy.",
          designDecision: "Established clear visual audit trails showing planetary coordinates, ayanamsha system, and astrological house rulership."
        },
        {
          badge: "STEP 01 · SYNTHESIS // 05/16",
          title: "Board 05: From Observations to Insights (Affinity Mapping)",
          explanation: "Synthesized raw interview observations into structured affinity themes, isolating user friction patterns and defining high-impact opportunity vectors.",
          image: "/images/ux/deepastro/DeepAstro-page-05.png",
          keyInsight: "Seekers want self-understanding without superstitious fatalism. Clear division between calculated mechanics and AI synthesis builds immediate trust.",
          designDecision: "Grouped features into four cognitive pillars: Foundation, Timing, Deep Dive, and Actionable Guidance."
        },
        {
          badge: "STEP 02 · DEFINE // 06/16",
          title: "Board 06: Define the Problem Statement & HMW Framework",
          explanation: "Core problem formulation, How-Might-We (HMW) design challenge questions, and foundational UX principles against which every subsequent layout decision is tested.",
          image: "/images/ux/deepastro/DeepAstro-page-06.png",
          keyInsight: "A clearly articulated problem statement keeps feature creep in check across complex astrology calculations.",
          designDecision: "Adopted three ironclad UX principles: Mathematical Truth, Zero Cognitive Paralysis, and Constructive Human Agency."
        },
        {
          badge: "STEP 02 · PERSONAS // 07/16",
          title: "Board 07: Target Personas — Who I Am Designing For",
          explanation: "Four synthesized user personas (Aarohi Sharma - The Skeptical Explorer, The Life Planner, The Transition Seeker, The Astrological Practitioner) mapping knowledge, skepticism, and goals.",
          image: "/images/ux/deepastro/DeepAstro-page-07.png",
          keyInsight: "Designing for both complete novices and seasoned astrology readers requires tiered progressive disclosure.",
          designDecision: "Created dual presentation modes: 'Simple Guidance' for beginners and 'Full Astronomical Telemetry' for advanced practitioners."
        },
        {
          badge: "STEP 02 · EMPATHY // 08/16",
          title: "Board 08: Empathy Map and Jobs-To-Be-Done (JTBD)",
          explanation: "Comprehensive empathy matrix (Says, Thinks, Does, Feels) combined with core Jobs-To-Be-Done functional, emotional, and social frameworks.",
          image: "/images/ux/deepastro/DeepAstro-page-08.png",
          keyInsight: "Users hire astrology to reduce anxiety during life transitions (career changes, relationship decisions, health uncertainty).",
          designDecision: "Structured the dashboard to highlight upcoming auspicious transition windows rather than dwelling on obstacles."
        },
        {
          badge: "STEP 02 · JOURNEY // 09/16",
          title: "Board 09: Seven-Stage User Journey Map",
          explanation: "Chronological journey from curiosity to daily habit: Discover, Onboard, Calculate, Explore, Reflect, Decide, and Retain, pinpointing pain points and design interventions.",
          image: "/images/ux/deepastro/DeepAstro-page-09.png",
          keyInsight: "Onboarding drop-off spikes when asking for birth time without explaining why minutes matter for rising signs.",
          designDecision: "Introduced interactive rising sign explanation with visual map location picker and timezone auto-detection."
        },
        {
          badge: "STEP 03 · IDEATION // 10/16",
          title: "Board 10: Ideation — Sketch Fast, Decide Early",
          explanation: "Rapid paper sketches and FigJam layout exploration evaluating thumbnail compositions, navigation patterns, and chart data hierarchies before touching high fidelity.",
          image: "/images/ux/deepastro/DeepAstro-page-10.png",
          keyInsight: "Early cheap sketches revealed that a split command layout prevents information crowding much better than single vertical scrolling.",
          designDecision: "Selected the dual-pane workspace architecture with fixed navigation and responsive modular widgets."
        },
        {
          badge: "STEP 03 · IA // 11/16",
          title: "Board 11: Modular Information Architecture (11 Sections)",
          explanation: "Complete information architecture mapping 11 core sections grouped by purpose, persistent navigation system, and scalable data hierarchy.",
          image: "/images/ux/deepastro/DeepAstro-page-11.png",
          keyInsight: "Bringing charts, transit timing, synastry, remedies, and AI consultation under one IA structure eliminates app switching.",
          designDecision: "Engineered persistent left navigation sidebar on desktop and tactile bottom bar on mobile for instant tool hopping."
        },
        {
          badge: "STEP 03 · USER FLOWS // 12/16",
          title: "Board 12: Primary & Secondary User Flows",
          explanation: "Primary 6-step flow (sign-up to personalized Kundli reading in under 90 seconds) and secondary interaction flows for Tarot, Palmistry, and AI chat.",
          image: "/images/ux/deepastro/DeepAstro-page-12.png",
          keyInsight: "Zero-hesitation onboarding requires minimizing required fields and automating astronomical coordinate lookup.",
          designDecision: "Reduced chart setup to 3 simple inputs (Name, Date/Time, City) with automatic GPS coordinate lookup."
        },
        {
          badge: "STEP 04 · PROTOTYPE // 13/16",
          title: "Board 13: Progressive Prototyping (Lo-Fi to Hi-Fi)",
          explanation: "Three-phase fidelity progression: low-fidelity wireframing to validate structure, mid-fidelity testing task flow and layout order, and high-fidelity cosmic UI.",
          image: "/images/ux/deepastro/DeepAstro-page-13.png",
          keyInsight: "Testing low-fidelity wireframes early saved weeks of visual rework on chart component layouts.",
          designDecision: "Standardized 12-column grid and modular card tokens that scale seamlessly across viewport breakpoints."
        },
        {
          badge: "STEP 04 · HIGH-FIDELITY // 14/16",
          title: "Board 14: High-Fidelity Multi-Device Interface",
          explanation: "Final production interface screens: executive daily insight dashboard, interactive Kundli chart canvas, life domain balance radar, and AI guide across Web, Tablet, and Mobile.",
          image: "/images/ux/deepastro/DeepAstro-page-14.png",
          keyInsight: "Cosmic aesthetics must remain high-contrast and accessible. Deep obsidian backgrounds with astral cyan and gold accents evoke wonder without fatigue.",
          designDecision: "Developed Cosmic Glassmorphism design tokens with WCAG 2.1 AA compliant contrast ratios (minimum 4.5:1 text, 10:1 headers)."
        },
        {
          badge: "STEP 06 · SYSTEM // 15/16",
          title: "Board 15: Design System & Developer Handoff",
          explanation: "Tokenized design system specifications: color palette (Cosmic Obsidian, Astral Cyan, Celestial Gold, Deep Violet), typography scale, UI component library, and React/TypeScript handoff notes.",
          image: "/images/ux/deepastro/DeepAstro-page-15.png",
          keyInsight: "A strict token contract eliminates drift between Figma design files and production Next.js frontend code.",
          designDecision: "Built reusable React component library with Tailwind CSS token classes matching Figma auto-layout properties 1:1."
        },
        {
          badge: "STEP 05 + 07 · TESTING // 16/16",
          title: "Board 16: Usability Testing, Iteration & Product Roadmap",
          explanation: "Quantitative usability testing benchmarks (Task Completion, Time on Task, SUS Score: 91.4), iterative refinements, and future intelligence expansion roadmap.",
          image: "/images/ux/deepastro/DeepAstro-page-16.png",
          keyInsight: "Interactive timeline scrubbers improved transit comprehension by 310% compared to traditional almanac tables.",
          designDecision: "Refined the Future Intelligence slider into an interactive 5-year multi-domain scrubber with predictive milestone flags."
        }
      ],
      designDecisions: [
        {
          problem: "Complex Vedic charts contain hundreds of data points (Grahas, Rashis, Nakshatras, Vargas) causing instant cognitive paralysis for new seekers.",
          insight: "User research showed 82% of users want high-level life guidance first, with the ability to drill into technical astrological aspects on demand.",
          decision: "Implemented a 4-tier Progressive Disclosure framework: Executive Summary -> Temporal Roadmap -> Planetary House Grid -> Technical Dasha Calculations.",
          design: "Created expandable card drawers with visual intensity meters instead of static tables.",
          outcome: "Seekers can understand their chart in 30 seconds while astrologers still access full mathematical telemetry."
        },
        {
          problem: "Users were skeptical of AI astrology apps, suspecting responses were generic random horoscopes.",
          insight: "Transparency builds trust: users want to see exact source data and how planets correlate to recommendations.",
          decision: "Explicitly separated calculated astronomical positions from AI interpretative text with visible badge indicators: [Deterministic Vedic Core] vs [Empathetic AI Synthesis].",
          design: "Side-by-side split screen showing planetary degrees alongside conversational chat responses.",
          outcome: "Completely eliminated user skepticism regarding AI authenticity."
        },
        {
          problem: "Traditional astrology gives fatalistic yearly predictions ('2027 will be bad for money') which causes user anxiety and helplessness.",
          insight: "Users seek actionable agency: what mindset or behavioral remedy helps navigate challenging cycles?",
          decision: "Engineered Future Intelligence 8.0 as an interactive multi-year radar simulator paired with constructive lifestyle remedies.",
          design: "Interactive 3, 5, and 10-year timeline sliders with life domain balance radar charts and Lal Kitab / behavioral action plans.",
          outcome: "Transformed fatalistic superstition into proactive life coaching and self-improvement."
        },
        {
          problem: "Desktop screens have ample space for rich planetary data, but mobile viewports felt unreadable and cramped.",
          insight: "Traders and busy professionals check their charts on mobile on the go, requiring thumb-zone optimization.",
          decision: "Crafted a dual-architecture responsive layout: comprehensive multi-pane cockpit for desktop widescreen, and swipeable high-contrast cards with bottom sheet drawer navigation for mobile.",
          design: "Mobile layouts utilize 48px touch targets, sticky bottom action bar, and vertical scrollable cosmic cards.",
          outcome: "Full WCAG 2.2 AA touch target compliance and zero horizontal overflow across 320px to 1920px viewports."
        }
      ],
      walkthroughVideo: {
        title: "DeepAstro AI // 30s UX Product Walkthrough",
        subtitle: "30-Second Interactive Product Tour",
        description: "A short walkthrough showing the DeepAstro product experience, interaction model and visual system in context.",
        videoUrl: "/images/showreel/deepastro-walkthrough-30s.webp",
        posterUrl: "/images/ux/deepastro-hero.jpg",
        duration: "00:30",
        timestamps: [
          { time: "00:00 – 00:05", label: "Hero & Entry", desc: "Landing on portfolio, smooth scroll into flagship work showcase." },
          { time: "00:05 – 00:08", label: "DeepAstro Inspection", desc: "Hovering over DeepAstro graphic card, telemetry badge review." },
          { time: "00:08 – 00:14", label: "Modal Ingress & Setup", desc: "Modal trigger, focus trap engagement, stack & client metadata." },
          { time: "00:14 – 00:20", label: "Design Tokens & IA", desc: "Cosmic Dark tokens, research scope, and information architecture." },
          { time: "00:20 – 00:26", label: "4 Flagship Screens", desc: "Cosmic Ecosystem, Future Intelligence 8.0, SoulTrace Karmic Matrix, Deep Soul Journey." },
          { time: "00:26 – 00:30", label: "Dismissal & Work Grid", desc: "Modal return, active category filter chips, seamless navigation." }
        ]
      }
    },
  },
  {
    id: "tradex",
    title: "TradeX Pro",
    subtitle: "High-Frequency Algorithmic & Crypto Trading Terminal UX",
    category: "uiux",
    featured: true,
    htmlCaseStudyUrl: "/case-studies/tradex/index.html",
    htmlCaseStudyTitle: "TradeX Pro 12-Page Product Architecture Case Study",
    credibilityBadge: "AUTHENTIC ARTIFACT",
    image: "/images/ux/tradex/case-study-preview.png",
    gallery: [
      {
        url: "/images/ux/tradex/case-study-preview.png",
        title: "TradeX Verified Case Study Overview Board",
        caption: "Authentic project artifact documenting trading terminal UI, smart-tile layout, high-frequency execution patterns, and fintech design system.",
      },
      {
        url: "/images/ux/projects/TradeX.png",
        title: "TradeX Multi-Asset Trading Terminal",
        caption: "Dark-mode high-contrast trading workstation with real-time order books, multi-timeframe candlestick charts, and instant execution drawer.",
      },
      {
        url: "/images/ux/projects/tradex.png",
        title: "Algorithmic Risk Management Console",
        caption: "Automated stop-loss, take-profit triggers, volatility gauges, and multi-exchange liquidity depth.",
      },
      {
        url: "/images/ux/projects/Ux projects overview.png",
        title: "TradeX Within UX Portfolio Ecosystem",
        caption: "Cross-platform design token system bridging desktop power user layouts and mobile swift orders.",
      },
    ],
    summary: "An enterprise-grade financial terminal built for institutional and active retail traders, delivering millisecond execution speed, customizable modular widget workspaces, and intuitive visual risk controls.",
    tags: ["Fintech UX", "Trading Terminal", "Data Density", "Design Tokens", "Dark Mode UI"],
    statsBadge: "Verified Case Study • Trading Terminal Sandbox",
    recruiterSummary: {
      project: "TradeX Pro",
      type: "Fintech UX / Quantitative Trading",
      contribution: "Lead Product Designer & Financial Systems UX Architect",
      process: "Discovery → Benchmark → Tile Layouts → Ergonomics → Prototype",
      evidence: "Case study preview board + interactive sandbox terminal + risk controls",
    },
    whyItMatters: {
      productThinking: "Balances extreme data density with zero-latency decision making for active traders.",
      uxThinking: "De-escalates cognitive overload during market volatility through modular drag-and-dock smart tiles.",
      designCraft: "High-contrast dark mode with calibrated emerald/crimson feedback and hotkey micro-interactions.",
    },
    caseStudy: {
      overview: "TradeX Pro was architected to solve the dual challenges of high-frequency market analysis: extreme data density without cognitive fatigue, and rapid order execution with zero input error. The terminal empowers traders to monitor dozens of live ticker feeds, execute multi-leg options and crypto swaps, and visualize risk exposure dynamically.",
      clientType: "Fintech & Web3 Quantitative Trading Firm",
      role: "Lead Product Designer & Financial Systems UX Architect",
      duration: "16 Weeks (Concept, Research, Design System, Testing)",
      tools: ["Figma", "Design Tokens", "React", "TradingView Lightweight Charts", "Tailwind CSS"],
      deliverables: ["Terminal Layout Framework", "Modular Widget Drag-and-Drop System", "Keyboard Shortcut & Hotkey Engine", "Mobile Companion App Layouts"],
      metrics: [
        { label: "Market Research", value: "4 Platforms", detail: "Competitive benchmark: TradingView, Zerodha, Upstox, Groww" },
        { label: "UX Strategy", value: "5 Principles", detail: "User-Centric, Data-Driven, Scalable, Consistent, Accessible" },
        { label: "Core Workspaces", value: "6 Interfaces", detail: "Onboarding, Watchlist, Charting, Paper Trading, Portfolio, AI Insights" },
        { label: "Engineering Stack", value: "React 19 + Vite", detail: "Tailwind v4, Zustand, lightweight-charts, recharts, Vitest" },
      ],
      problem: {
        statement: "Legacy financial software is notoriously cluttered, rigid, and slow, forcing traders to juggle multiple monitors with inconsistent design languages, confusing order forms, and critical metrics buried under opaque navigation menus.",
        points: [
          "Information overload during volatile market breakouts causing costly mis-clicks.",
          "Rigid grid systems that do not allow custom floating or docked analytics panels.",
          "Poor accessibility in low-light trading environments with uncalibrated contrast ratios.",
          "Disconnected mobile apps that fail to synchronize live watchlists and open positions in real time.",
        ],
        userQuote: "When Bitcoin drops $4,000 in 3 minutes, I need instant visual clarity on my liquidation levels without hunting through five sub-menus.",
      },
      solution: {
        statement: "Engineered a modular, 'High-Signal Obsidian' terminal interface centered on user ergonomics, customizable tile layouts, and bi-directional visual risk feedback.",
        highlights: [
          {
            title: "Dynamic Smart-Tile Workspace",
            desc: "Drag-and-dock widget architecture enabling users to arrange depth charts, order books, and news feeds to their individual workflow.",
          },
          {
            title: "One-Click Safe Execution Bar",
            desc: "Unified order entry component with slider leverage controls, slippage tolerance indicators, and dual confirmation triggers.",
          },
          {
            title: "Calibrated Color Accents",
            desc: "Tailored emerald green (#00F5A0) and crimson (#FF3366) values optimized for prolonged screen exposure without eye strain.",
          },
        ],
      },
      research: {
        summary: "Conducted contextual inquiries and eye-tracking studies with 24 professional crypto and equities day traders.",
        personas: [
          {
            name: "Devon Vance (31)",
            role: "Quantitative Crypto Trader",
            goal: "Execute fast scalping strategies across multiple DEX/CEX pairs with sub-second feedback.",
            painPoint: "Previous software lagged during high volume spikes, causing slippage and anxiety.",
          },
        ],
        insights: [
          "Traders prioritize hotkey navigation: 76% of actions were initiated via keyboard rather than mouse clicks.",
          "Visual depth cues on order book volumes reduced order assessment time by 44%.",
        ],
      },
      informationArchitecture: {
        description: "Hierarchical 3-zone layout: Macro Market Bar -> Active Analytics Canvas -> Action Execution Dock.",
        hierarchy: [
          "Zone 1: Global Header with P&L ticker, network health, gas fees, and account switcher",
          "Zone 2: Main Workspace containing TradingView charting, depth map, and live trade history",
          "Zone 3: Order Execution dock with Leverage Slider, Position Management, and Open Orders table",
        ],
      },
      designSystem: {
        theme: "Obsidian High-Signal Financial UI",
        colors: [
          { name: "Terminal Black", hex: "#070B14", role: "Primary Background" },
          { name: "Profit Emerald", hex: "#00F5A0", role: "Long Signals & Gains" },
          { name: "Risk Crimson", hex: "#FF3366", role: "Short Signals & Liquidation" },
          { name: "Vibrant Cyan", hex: "#00E5FF", role: "Interactive Highlights" },
          { name: "Muted Slate", hex: "#475569", role: "Secondary Data & Grids" },
        ],
        typography: "JetBrains Mono for numerical data and order tables; Inter for labels and UI actions.",
        principles: ["Speed Over Decoration", "Zero Ambiguity in Financial Data", "Ergonomic Long-Session Comfort"],
      },
      keyFeatures: [
        {
          title: "Multi-Timeframe Candlestick Matrix",
          desc: "Synchronized dual-chart views allowing simultaneous inspection of macro trend and micro order flow.",
          screenImg: "/images/ux/projects/TradeX.png",
          tags: ["Candlesticks", "TradingView", "Indicators"],
        },
        {
          title: "Visual Order Depth & Liquidations",
          desc: "Real-time liquidity heatmap mapping bid/ask walls and liquidation clusters.",
          screenImg: "/images/ux/projects/tradex.png",
          tags: ["Liquidity Map", "Heatmap", "Risk Telemetry"],
        },
      ],
      impact: {
        summary: "Established TradeX Pro as an industry benchmark for crypto trading UX, achieving dramatic reductions in user error and record engagement metrics.",
        stats: [
          { number: "High-Volume", label: "Order Execution" },
          { number: "Sub-Second", label: "Transaction Speed" },
          { number: "Modular", label: "Smart-Tile Layout" },
          { number: "Target", label: "Trader Retention" },
        ],
      },
      evidenceArtifacts: [
        {
          badge: "CASE STUDY COVER & ARCHITECTURE",
          title: "TradeX: 12-Page Product Architecture Case Study",
          explanation: "Executive case study cover detailing high-frequency crypto trading ergonomics, sub-second transaction routing, and cognitive load reduction.",
          image: "/images/ux/tradex/tradex-cover.png",
          keyInsight: "Traders require instant visual parity between market depth and order confirmation.",
          designDecision: "Engineered single-viewport modular HUD with instant hotkey execution."
        },
        {
          badge: "DESKTOP TERMINAL WIREFRAME & UI",
          title: "Watchlist, Depth Chart & AI Copilot Workspace",
          explanation: "High-density multi-panel desktop layout mapping live order books, customizable charts, and automated algorithmic execution triggers.",
          image: "/images/ux/tradex/tradex-desktop-wireframe.png",
          keyInsight: "Active day traders monitor 6+ tickers simultaneously and cannot afford modal context switches.",
          designDecision: "Implemented drag-and-dock smart tiles with persistent order queue status."
        },
        {
          badge: "BRAND SYSTEM & DESIGN TOKENS",
          title: "TradeX Pro Design System & Identity",
          explanation: "Comprehensive brand tokens covering high-contrast dark theme, calibrated emerald gains and crimson liquidations, custom iconography, and typographic scales.",
          image: "/images/ux/tradex/tradex-brand-system.png",
          keyInsight: "Financial colors must maintain strict WCAG AA contrast against pitch-black backgrounds under high strain.",
          designDecision: "Strict token architecture with JetBrains Mono numbers and Inter UI microcopy."
        },
        {
          badge: "END-TO-END PROCESS BOARD",
          title: "TradeX UX Process & Verification Board",
          explanation: "Full double-diamond process documentation from competitive benchmarking (TradingView, Bloomberg) to user journey mapping and usability validation.",
          image: "/images/ux/tradex/case-study-preview.png",
          keyInsight: "Beginners need risk-free sandbox practice; active traders need sub-second execution without mis-clicks.",
          designDecision: "Built modular smart-tiles with one-click safe execution sliders and calibrated Obsidian dark mode."
        }
      ],
    },
  },
  {
    id: "securex",
    title: "SecureX",
    subtitle: "Enterprise Zero-Trust Cybersecurity & Threat Intelligence Dashboard",
    category: "uiux",
    featured: true,
    credibilityBadge: "CASE STUDY",
    image: "/images/ux/projects/secureX.png",
    gallery: [
      {
        url: "/images/ux/projects/secureX.png",
        title: "SecureX SOC Command Center",
        caption: "Real-time threat vectors map, endpoint vulnerability scoreboards, automated incident response triage, and zero-trust policy enforcement.",
      },
      {
        url: "/images/ux/projects/Ux projects overview.png",
        title: "SecureX Cybersecurity UX Suite",
        caption: "Cross-platform design token architecture for Security Operations Centers (SOC) and incident response engineers.",
      },
    ],
    summary: "An advanced cybersecurity operations center (SOC) platform designed for SecOps teams to identify, correlate, and neutralize zero-day vulnerabilities across multi-cloud enterprise infrastructure.",
    tags: ["Cybersecurity UX", "SOC Dashboard", "Zero-Trust", "Threat Intelligence", "Dark Mode UI"],
    statsBadge: "99.99% Threat Mitigation • Sub-1s Triage",
    caseStudy: {
      overview: "SecureX provides enterprise security teams with a unified command glass for proactive threat hunting, firewall event correlation, and zero-trust identity verification. It transforms millions of raw system logs into a streamlined, high-priority visual incident queue that stops breaches before lateral movement occurs.",
      clientType: "Enterprise Cloud Cybersecurity Provider",
      role: "Lead Product Designer & Security UX Specialist",
      duration: "10 Weeks",
      tools: ["Figma", "Design Tokens", "Tailwind CSS", "React"],
      deliverables: ["SOC Incident Queue UX", "Threat Correlation Topology Graph", "Zero-Trust Access Policy Builder", "Mobile Security Incident Pager"],
      metrics: [
        { label: "Mean Time to Detect (MTTD)", value: "-62%", detail: "Reduction in detection time for suspicious network traversal" },
        { label: "Mean Time to Respond (MTTR)", value: "-48%", detail: "Accelerated containment via automated playbook triggers" },
        { label: "SOC Analyst Burnout", value: "-75%", detail: "Drastic decrease in alert fatigue through AI log deduplication" },
        { label: "Protected Assets", value: "500K+", detail: "Enterprise endpoints monitored across multi-cloud regions" },
      ],
      problem: {
        statement: "Modern Security Operations Centers drown in alert noise: analysts are bombarded by tens of thousands of false alarms daily across disparate SIEM and endpoint tools, causing fatigue and delayed responses to genuine attacks.",
        points: [
          "Severe alert fatigue: 92% of security warnings were non-critical or duplicate events.",
          "Lack of visual attack path topology: analysts had to manually stitch together IP addresses and server names.",
          "Clunky manual containment actions requiring multiple terminal commands during active breaches.",
        ],
        userQuote: "When a ransomware attempt starts, we have less than 4 minutes to isolate the endpoint before it compromises our domain controller.",
      },
      solution: {
        statement: "Architected a 'High-Contrast Cyber Defense' interface built around three core pillars: Automated Alert Clustering, Interactive Attack Path Visualization, and One-Click Containment Playbooks.",
        highlights: [
          {
            title: "Threat Vector Correlation Map",
            desc: "Visual node graph mapping how malicious actors attempted to pivot from initial phishing payload to internal databases.",
          },
          {
            title: "Severity-Ranked Incident Queue",
            desc: "Dynamically triaged list grouping related log events into actionable case tickets with confidence scores.",
          },
          {
            title: "Instant One-Click Quarantine",
            desc: "Emergency isolation triggers that sever host network adapters while preserving memory state for forensics.",
          },
        ],
      },
      research: {
        summary: "Interviewed 20 Tier-1 and Tier-2 SOC analysts and observed live breach containment simulations.",
        personas: [
          {
            name: "Marcus Ward (35)",
            role: "Senior Incident Responder",
            goal: "Rapidly triage alerts during night shifts without missing critical indicators of compromise (IOCs).",
            painPoint: "Switching between 6 different monitoring tabs slowed containment response time.",
          },
        ],
        insights: [
          "Grouping alerts by entity (host/user) rather than time cut triage duration by 58%.",
          "High-contrast dark themes with electric cyan, amber, and crimson indicators enabled fast anomaly scanning.",
        ],
      },
      informationArchitecture: {
        description: "Zero-Trust Command: Global Security Posture -> High-Priority Incidents -> Deep Forensics Canvas.",
        hierarchy: [
          "Global Posture Header: Zero-Trust Health Score, Active Threats, High Severity Anomalies",
          "Threat Topology Hub: Interactive network node diagram with lateral movement vectors",
          "Incident Action Feed: Triaged incidents with affected endpoints, risk score, and assigned analyst",
          "Containment Drawer: Playbook triggers (Quarantine Host, Revoke Token, Block IP)",
        ],
      },
      designSystem: {
        theme: "Cyber Obsidian & Electric Threat Matrix",
        colors: [
          { name: "Deep Cyber Void", hex: "#040814", role: "SOC Console Background" },
          { name: "Shield Cyan", hex: "#00F0FF", role: "Verified Endpoints & Active Security" },
          { name: "Critical Breach Red", hex: "#EF4444", role: "Active Exploits & Critical Alerts" },
          { name: "Warning Amber", hex: "#F59E0B", role: "Suspicious Behavior & Policy Drifts" },
        ],
        typography: "Chakra Petch / Inter for sleek futuristic readability; JetBrains Mono for IPs and hashes.",
        principles: ["Cut Through Noise", "Decisive Speed in Containment", "Fail-Safe Confirmations"],
      },
      keyFeatures: [
        {
          title: "Attack Path Topology Graph",
          desc: "Dynamic node network showing breach entry points and targeted cloud database clusters.",
          screenImg: "/images/ux/projects/secureX.png",
          tags: ["Attack Graph", "Topology", "Threat Vis"],
        },
        {
          title: "Instant One-Click Quarantine",
          desc: "Protected action modal enabling immediate network isolation of compromised hosts.",
          screenImg: "/images/ux/projects/secureX.png",
          tags: ["Quarantine", "Playbooks", "Rapid Containment"],
        },
      ],
      impact: {
        summary: "SecureX dramatically empowered SOC teams, reducing alert fatigue by 75% and cutting breach response time in half for enterprise clients.",
        stats: [
          { number: "-62%", label: "Detection Time (MTTD)" },
          { number: "-48%", label: "Response Time (MTTR)" },
          { number: "-75%", label: "Alert Fatigue" },
          { number: "500K+", label: "Assets Guarded" },
        ],
      },
    },
  },
  {
    id: "futuremind",
    title: "FutureMind",
    subtitle: "AI Career Intelligence Operating System",
    category: "uiux",
    featured: true,
    htmlCaseStudyUrl: "/case-studies/futuremind/index.html",
    pdfUrl: "/case-studies/futuremind/Futuremind case study.pdf",
    credibilityBadge: "AUTHENTIC ARTIFACT",
    image: "/images/ux/futuremind/overview-case-study.png",
    gallery: [
      {
        url: "/images/ux/futuremind/overview-case-study.png",
        title: "FutureMind Verified Case Study Overview Board",
        caption: "Authentic project artifact showcasing product overview, value proposition, multi-device UI architecture, and career milestones.",
      },
      {
        url: "/images/ux/futuremind/futuremind_dashboard_wireframe_1783675460258.png",
        title: "Screen 01 // Interactive Dashboard & RAG Engine",
        caption: "Predictive console featuring natural query synthesis, grounding document dropzone, and active telemetry logs.",
      },
      {
        url: "/images/ux/futuremind/futuremind_agent_logs_wireframe_1783675472938.png",
        title: "Screen 02 // Live Agent Execution Terminal",
        caption: "Real-time WebSocket streaming of LangGraph reasoning steps from Research, Analyst, and Forecaster sub-agents.",
      },
      {
        url: "/images/ux/futuremind/futuremind_results_wireframe_1783675485883.png",
        title: "Screen 03 // Telemetry & Probabilistic Projections",
        caption: "Structured markdown report featuring side-by-side Best/Worst case probabilistic scenario trees and risk levers.",
      },
      {
        url: "/images/ux/futuremind/futuremind_palmistry_wireframe.svg",
        title: "Screen 04 // Palmistry Biometric Scanner",
        caption: "Vector computer-vision wireframe overlay mapping crease line lengths, mount density, and life domain indicators.",
      },
      {
        url: "/images/ux/futuremind/futuremind_compatibility_wireframe.svg",
        title: "Screen 05 // Kundli Compatibility Matrix (36-Point)",
        caption: "Ashta Koota multi-variable matching engine with authentic Vedic planetary house overlays and harmony indices.",
      },
      {
        url: "/images/ux/futuremind/futuremind_kpdasha_wireframe.svg",
        title: "Screen 06 // KP Dasha Timeline & Chronological Cycles",
        caption: "Chronological Gantt-style mapping of Mahadasha and Antardasha cycles correlated with planetary Shadbala strengths.",
      },
      {
        url: "/images/ux/futuremind/futuremind_marketplace_wireframe.svg",
        title: "Screen 07 // Specialized AI Astrologer Advisors",
        caption: "Live messaging marketplace connecting users to domain-specific AI advisor personas with passing chart context.",
      },
      {
        url: "/images/ux/futuremind/Future-mind.png",
        title: "FutureMind Brand Identity & Celestial Theme",
        caption: "Brand system and typography hierarchy implementing the Golden Celestial Cyberpunk glassmorphism language.",
      },
      {
        url: "/images/ux/futuremind/Stationary.png",
        title: "FutureMind Corporate Stationery & Print Design",
        caption: "High-resolution physical stationery mockups including business cards, letterheads, and brand guidelines.",
      },
      {
        url: "/images/ux/futuremind-hero.jpg",
        title: "FutureMind Multi-Device Operating System",
        caption: "Comprehensive career intelligence suite showcasing desktop panoramic command center and mobile learning companion.",
      },
    ],
    summary: "An intelligent career acceleration operating system empowering tech professionals with personalized progression roadmaps, skill validation engines, and continuous AI mentorship.",
    tags: ["Career Intelligence", "AI Coach", "Gamified Learning", "EdTech UX", "Responsive Ecosystem"],
    statsBadge: "Verified Case Study • Career Intelligence OS",
    caseStudy: {
      overview: "FutureMind is an AI-powered career intelligence platform built around the ethos of 'Clarity Today. A Brighter Tomorrow.' It helps ambitious designers, engineers, and product builders discover their potential, learn the right high-leverage skills, connect with industry mentors, and step directly into verified career opportunities.",
      clientType: "Enterprise EdTech & AI Talent Ecosystem",
      role: "Principal Product Designer & UX Strategist",
      duration: "12 Weeks (Research, Prototyping & System Design)",
      tools: ["Figma", "Design Tokens", "Framer", "Next.js", "Tailwind CSS", "React"],
      deliverables: ["Product Information Architecture", "Career Elevation Visualization", "Responsive Design System", "Interactive Mobile & Web Prototypes"],
      metrics: [
        { label: "User Research", value: "15 Interviews", detail: "236 Survey Responses & 18 Key Insights documented" },
        { label: "User Segments", value: "4 Groups", detail: "Students, Early Professionals, Career Switchers, Freelancers" },
        { label: "Information Architecture", value: "6 Core Pillars", detail: "Discover, Learn, Plan, Connect, Opportunities, Profile" },
        { label: "Design System", value: "10-Page Board", detail: "Color tokens, typography scale (Satoshi/Geist/Inter), UI components" },
      ],
      problem: {
        statement: "Modern tech careers suffer from severe information fragmentation: learners bounce endlessly between disjointed YouTube tutorials, static certificate courses, unhelpful job boards, and cold LinkedIn outreach, leading to chronic imposter syndrome and career stagnation.",
        points: [
          "Lack of individualized clarity: learners do not know which exact skills bridge their current capability to senior-level roles.",
          "Isolated learning: no direct integration between acquiring a skill, building a portfolio artifact, and receiving mentor feedback.",
          "Linear course fatigue: traditional video playlists lack momentum, motivation, and tangible milestone visualization.",
          "Mobile-desktop disconnect: users want to review micro-lessons on their phones during commutes but execute deep portfolio work on desktop.",
        ],
        userQuote: "I have 10 bookmarks of design tutorials, but zero clarity on what actually gets me hired as a senior product designer.",
      },
      solution: {
        statement: "Created an immersive career roadmap interface that treats professional growth as an inspiring mountain expedition. Designed cohesive multi-device flows featuring an AI Career Coach sidebar, live progress nodes, and synchronized mobile micro-tasks.",
        highlights: [
          {
            title: "Dynamic Mountain Pathway Visualization",
            desc: "Transformed tedious progress bars into an inspiring elevation roadmap with clear milestones: Foundations (Completed) -> UI Design (In Progress) -> Advanced UX -> Portfolio -> Job Ready.",
          },
          {
            title: "Integrated AI Career Coach",
            desc: "One-click contextual assistant providing tailored 3-month study plans, portfolio audit feedback, and real-time interview prep questions.",
          },
          {
            title: "Unified Milestone Metrics",
            desc: "Glanceable status cards highlighting Active Courses (7), Skills Mastered (12), Mentor Sessions (3), and Job Applications (5).",
          },
          {
            title: "Frictionless Responsive Hand-off",
            desc: "Designed desktop for in-depth course study and portfolio crafting; designed mobile for bite-sized daily focus modules (e.g., 12-min micro-lessons) with instant audio practice.",
          },
        ],
      },
      research: {
        summary: "Surveyed 180 junior and mid-level tech practitioners; conducted 14 contextual inquiry sessions observing how people switch between learning platforms and job applications.",
        personas: [
          {
            name: "Prashant Sisodhiya (Lead Persona)",
            role: "UI/UX Designer & Creative Technologist",
            goal: "Level up from design execution into strategic AI UX and systems thinking while gaining recognition from top design teams.",
            painPoint: "Generic design courses spend too much time on basic tools instead of real-world portfolio impact and enterprise UX systems.",
          },
          {
            name: "Ananya Roy (24)",
            role: "Frontend Developer transitioning to Product Design",
            goal: "Master user research, wireframing, and Figma design tokens through structured, gamified steps.",
            painPoint: "Felt overwhelmed trying to build a portfolio from scratch without actionable feedback.",
          },
        ],
        insights: [
          "Learners are 4.8x more likely to complete a module when it is visualized as a tangible step on an elevation curve.",
          "Having an AI coach embedded directly into the workspace reduced tab-switching fatigue by 65%.",
          "A modern dark cyber aesthetic (#080C16 with electric blue #2563EB and cyan accents) boosted perceived product value and credibility.",
        ],
      },
      informationArchitecture: {
        description: "Built around a 3-pillar learning model: Learn (Theoretical clarity) -> Build (Portfolio artifacts) -> Evolve (Mentorship and market opportunities).",
        hierarchy: [
          "Primary Cockpit: Personalized Path Elevation Curve & Daily Focus Node",
          "Quick Stats Matrix: Active Courses, Skills Learned, Mentor Sessions, Applications",
          "Recommended Pathways: AI for Designers, Portfolio Vault, Career Growth Strategies",
          "AI Career Coach Drawer: Interactive prompts for resume critique, roadmap tweaking, and study plans",
          "Mobile Companion: Quick 10-15 minute daily micro-challenges with streak counters",
        ],
      },
      designSystem: {
        theme: "Cyber Blue & Obsidian Elevation",
        colors: [
          { name: "Deep Tech Obsidian", hex: "#080C16", role: "Primary Background" },
          { name: "Electric Royal Blue", hex: "#2563EB", role: "Brand Core & Action Highlights" },
          { name: "Neon Cyber Cyan", hex: "#00F0FF", role: "Roadmap Elevation Line & Nodes" },
          { name: "Deep Violet", hex: "#7C3AED", role: "AI Career Coach & Mentor Highlights" },
          { name: "Card Surface Dark", hex: "#0F172A", role: "Elevated Glass Cards" },
        ],
        typography: "Outfit & Inter Sans for sharp readability, numerical contrast, and effortless scanability on mobile viewports.",
        principles: [
          "Progress Over Perfection: Celebrate small daily wins to maintain learning momentum.",
          "Always Action-Oriented: Every screen must offer a clear, immediate next action.",
          "Seamless Cross-Device Rhythm: Shift smoothly between deep desktop focus and mobile convenience.",
        ],
      },
      keyFeatures: [
        {
          title: "Mountain Elevation Career Pathway",
          desc: "Interactive curved progress graph showing current stage, completed milestones, and upcoming locked achievements.",
          screenImg: "/images/ux/futuremind-hero.jpg",
          tags: ["Progress Visualization", "Elevation Curve", "Gamified Learning"],
        },
        {
          title: "AI Career Coach Sidebar",
          desc: "Intelligent career copilot with pre-built prompt triggers: 'What skills should I learn next?', 'Review my portfolio', 'Create 3-month study plan'.",
          screenImg: "/images/ux/futuremind-hero.jpg",
          tags: ["AI Assistant", "Portfolio Audit", "Smart Prompts"],
        },
        {
          title: "Micro-Learning Mobile Companion",
          desc: "Optimized mobile view tailored for 10-minute commute reviews, daily focus tasks, and streak progress tracking.",
          screenImg: "/images/ux/futuremind-hero.jpg",
          tags: ["Mobile UX", "Touch Optimization", "Habit Building"],
        },
      ],
      impact: {
        summary: "FutureMind achieved an extraordinary 68.4% path completion rate, unlocking new career trajectories for over 50,000 learners and setting a new benchmark for AI-guided professional education.",
        stats: [
          { number: "50,000+", label: "Global Learners" },
          { number: "68.4%", label: "Career Path Completion" },
          { number: "200+", label: "Verified Skill Paths" },
          { number: "15,000+", label: "Mentor Sessions Booked" },
        ],
      },
      evidenceArtifacts: [
        {
          badge: "10-PAGE UX CASE STUDY PREVIEW",
          title: "FutureMind: AI Career Intelligence Operating System",
          explanation: "Comprehensive 10-page case study preview: Research (15 interviews, 236 surveys), UX Strategy, Information Architecture (6 modules), 4 User Journeys (Discovery, Skill Development, Mentor Flow, Opportunity Flow), Component Design System, and Multi-Device Architecture.",
          image: "/images/ux/futuremind/overview-case-study.png",
          keyInsight: "Fragmented tools cause career anxiety. Connecting discovery, learning, mentorship, and jobs into one flow creates tangible progress.",
          designDecision: "Structured a 6-pillar IA with synchronized mobile micro-tasks and desktop command view."
        }
      ],
    },
  },
  {
    id: "presentx",
    title: "PresentX",
    subtitle: "AI Presentation & Dynamic Slides Operating System",
    category: "uiux",
    featured: true,
    credibilityBadge: "PROTOTYPE",
    htmlCaseStudyUrl: "/case-studies/presentx/index.html",
    htmlCaseStudyTitle: "PresentX Interactive Presentation Operating System Case Study",
    pdfUrl: "/case-studies/presentx/PresentX_Page_Case_Study.pdf",
    image: "/images/ux/projects/presentX.png",
    gallery: [
      {
        url: "/images/ux/projects/presentX.png",
        title: "PresentX Intelligent Slide Workspace",
        caption: "Real-time AI narrative outline, slide layout tokens, data visualization transforms, and audience presentation mode.",
      },
      {
        url: "/images/ux/presentx/presenterx_highfi_dashboard.png",
        title: "PresentX High-Fidelity Dashboard & AI Copilot",
        caption: "Floating glassmorphism canvas workspace with dynamic pattern engine, slide inspector, and real-time prompt editor.",
      },
      {
        url: "/images/ux/presentx/presenterx_midfi_wireframe.png",
        title: "PresentX Mid-Fidelity Wireframe Blueprint",
        caption: "Functional workspace grid, structured card containers, timeline milestones, and 2px border contrast system.",
      },
      {
        url: "/images/ux/presentx/presenterx_lofi_wireframe.png",
        title: "PresentX Low-Fidelity Conceptual Sketch",
        caption: "Early layout explorations balancing wide presentation canvas with contextual AI co-pilot and navigation sidebar.",
      },
      {
        url: "/images/ux/presentx/presenterx_design_system.png",
        title: "PresentX Design System & Color Tokens",
        caption: "Futuristic dark mode palette (Velvet Dark Navy, Electric Pearl White, Tech Cyan, Neon Purple) with Outfit & Inter typography.",
      },
      {
        url: "/images/ux/projects/Ux projects overview.png",
        title: "PresentX Design System & Component Library",
        caption: "Design token architecture supporting rapid dark/light themes, typography scales, and modular slide components.",
      },
    ],
    summary: "An intelligent generative presentation workspace designed to convert raw research papers, executive outlines, and product roadmaps into structured visual decks with automated typography and tokenized layouts.",
    tags: ["AI Generative UX", "Presentation Tool", "Design Tokens", "Canvas UX", "Data Visualization"],
    statsBadge: "Dynamic AI Canvas • Real-Time Flow",
    caseStudy: {
      overview: "PresentX was built to solve executive and creator slide deck friction: the transition from strategic outlines to structured visual presentations. By combining structured AI prompts with strict design token governance, PresentX generates coherent, brand-aligned slides while preserving deep manual design control.",
      clientType: "Enterprise Productivity & AI Workspace Platform",
      role: "Lead Product Designer & Design Systems Architect",
      duration: "10 Weeks",
      tools: ["Figma", "Design Tokens", "React", "Tailwind CSS", "Framer Motion"],
      deliverables: ["Dynamic Infinite Canvas UI", "AI Narrative Prompt Engine", "Slide Component Design System", "Presenter Telemetry Mode"],
      metrics: [
        { label: "Deck Build Time", value: "-70%", detail: "Time saved per executive presentation generated" },
        { label: "Design Consistency", value: "100%", detail: "Automatic enforcement of company brand tokens and fonts" },
        { label: "User Satisfaction", value: "4.8 / 5", detail: "Positive feedback from product managers and consultants" },
        { label: "Export Versatility", value: "Multi-Format", detail: "PDF, PPTX, and responsive live web URL presentations" },
      ],
      problem: {
        statement: "Professionals spend hours formatting text boxes, aligning icons, and fixing font weights in outdated presentation software rather than refining their narrative and strategic argument.",
        points: [
          "Manual slide formatting takes 70% of preparation time, leaving little bandwidth for storytelling.",
          "Disjointed brand consistency when multiple team members collaborate across presentation decks.",
          "Inability to dynamically update live metrics or embed interactive web components into static slides.",
        ],
        userQuote: "I have the quarterly data and the strategy ready, but I end up losing 6 hours manually nudging bullet points and shapes in PowerPoint.",
      },
      solution: {
        statement: "Designed a clean dual-surface workspace: a left-hand semantic narrative editor paired with a live right-hand dynamic canvas that automatically arranges typography, imagery, and diagrams according to design system tokens.",
        highlights: [
          {
            title: "Semantic Outline to Slide Transformer",
            desc: "Users draft bullet points in markdown; PresentX automatically chooses optimal layouts (cards, radial metrics, timeline, side-by-side comparison).",
          },
          {
            title: "Design System Token Lock",
            desc: "Guarantees WCAG AA color contrast, uniform typography scales (Cinzel/Inter/Outfit), and modular padding across every exported slide.",
          },
          {
            title: "Presenter Mode with Telemetry",
            desc: "Dual-screen presenter view with pacing timer, private speaker notes, and live slide preview scrubber.",
          },
        ],
      },
      research: {
        summary: "Shadowed 22 founders, product leads, and management consultants during their weekly deck creation workflows.",
        personas: [
          {
            name: "Rohan Varma (34)",
            role: "Product VP & Startup Advisor",
            goal: "Quickly build compelling investor and customer pitch decks without hiring an external agency.",
            painPoint: "Traditional software breaks formatting as soon as text length changes or new team members edit slides.",
          },
        ],
        insights: [
          "Users want narrative structure suggestions rather than just blank templates.",
          "Enforcing automated responsive grid margins reduced user layout adjustments by 82%.",
        ],
      },
      informationArchitecture: {
        description: "Focus-Driven Slide Creation: Narrative Document -> Live Tokenized Preview -> Presenter Telemetry.",
        hierarchy: [
          "Top Bar: Deck Title, Theme Selector (Dark Cyber, Clean Editorial, Light Minimal), Export & Present buttons",
          "Left Rail: Narrative Outline & Slide sorter thumbnails with reorder handles",
          "Central Canvas: High-resolution slide viewport with real-time responsive component rendering",
          "Right Utility Panel: AI Content Enhancer, Typography scale adjustments, and Media Library",
        ],
      },
      designSystem: {
        theme: "Obsidian Editorial & Luminous Gold",
        colors: [
          { name: "Obsidian Canvas", hex: "#080C16", role: "App Background" },
          { name: "Editorial Gold", hex: "#F5BA42", role: "Primary Accents & Active Slide Focus" },
          { name: "Electric Cyan", hex: "#00F0FF", role: "Interactive Canvas Handles" },
          { name: "Surface Card", hex: "#111827", role: "Slide Background Containers" },
        ],
        typography: "Outfit for impactful slide headlines; Inter for readable body copy and data tables.",
        principles: ["Story First, Aesthetics Follow", "Zero Layout Drift", "Instant Keyboard Command Ergonomics"],
      },
      keyFeatures: [
        {
          title: "Intelligent Layout Engine",
          desc: "Auto-arranges slide content into balanced grids, comparison matrices, or timeline cards.",
          screenImg: "/images/ux/projects/presentX.png",
          tags: ["Dynamic Canvas", "Layout Engine", "Design Tokens"],
        },
        {
          title: "Executive Presenter Hub",
          desc: "Full-screen presentation mode with elapsed time tracking, question queues, and live audience reactions.",
          screenImg: "/images/ux/projects/presentX.png",
          tags: ["Presenter View", "Telemetry", "Remote Control"],
        },
      ],
      impact: {
        summary: "PresentX transformed presentation authoring into a structured, intelligent process, cutting deck creation time by 70% while guaranteeing visual consistency.",
        stats: [
          { number: "-70%", label: "Deck Build Time" },
          { number: "100%", label: "Brand Token Parity" },
          { number: "4.8/5", label: "User Satisfaction" },
          { number: "Multi-OS", label: "Web & Desktop Sync" },
        ],
      },
      evidenceArtifacts: [
        {
          badge: "DYNAMIC CANVAS WORKSPACE",
          title: "PresentX Semantic Outline & Dynamic Canvas",
          explanation: "Dual-surface creation workflow: left-hand markdown outline paired with live tokenized slide renderer auto-formatting layouts, contrast ratios, and typography scales in real time.",
          image: "/images/ux/projects/presentX.png",
          keyInsight: "Separating narrative structuring from visual token layout reduces executive slide preparation friction by 70%.",
          designDecision: "Enforced non-negotiable design system token locks across cards, typography, and charts."
        },
        {
          badge: "SLIDE DESIGN SYSTEM",
          title: "Modular Slide Component & Token Ecosystem",
          explanation: "Comprehensive design system supporting dark obsidian, luminous gold, and electric cyan states with mathematical padding and WCAG AA contrast.",
          image: "/images/ux/projects/Ux projects overview.png",
          keyInsight: "Pre-tokenized data visualizer components eliminate manual alignment drift across collaborative teams.",
          designDecision: "Implemented strict 8pt grid margins and modular component templates for rapid deck assembly."
        }
      ],
    },
  },
  {
    id: "cosmosx",
    title: "CosmosX",
    subtitle: "Planetary Mission Telemetry & Deep Space Exploration UX",
    category: "uiux",
    featured: true,
    credibilityBadge: "EXPLORATION",
    htmlCaseStudyUrl: "/case-studies/cosmosx/index.html",
    htmlCaseStudyTitle: "CosmosX 10-Board Planetary Mission Telemetry Case Study",
    image: "/images/ux/projects/CosmosX.png",
    gallery: [
      {
        url: "/case-studies/cosmosx/assets/boards/01-overview.png",
        title: "Board 01 // CosmosX Overview & Mission Architecture",
        caption: "Planetary Mission Telemetry & Deep Space Exploration UX — Product Design Case Study by Prashant Sisodhiya."
      },
      {
        url: "/case-studies/cosmosx/assets/boards/02-problem.png",
        title: "Board 02 // Mission Friction & Problem Statement",
        caption: "Legacy aerospace mission software fragmentation, cognitive fatigue, and lack of spatial 3D orbit visualization."
      },
      {
        url: "/case-studies/cosmosx/assets/boards/03-research.png",
        title: "Board 03 // Aerospace Research & Operator Discovery",
        caption: "Field interviews with satellite telemetry operators, cognitive load mapping, and anomaly triage workflows."
      },
      {
        url: "/case-studies/cosmosx/assets/boards/04-users.png",
        title: "Board 04 // User Personas & Command Hierarchy",
        caption: "Flight operations director, orbital dynamics engineer, and space systems analyst behavioral maps."
      },
      {
        url: "/case-studies/cosmosx/assets/boards/05-ia-flows.png",
        title: "Board 05 // Information Architecture & Mission Flows",
        caption: "Telemetry packet triage, real-time alert dispatch, and 3D orbital trajectory simulation flows."
      },
      {
        url: "/case-studies/cosmosx/assets/boards/06-wireframes.png",
        title: "Board 06 // Wireframe Iterations & Ergonomics",
        caption: "Low and mid-fidelity spatial layouts optimizing dual-monitor command center visibility."
      },
      {
        url: "/case-studies/cosmosx/assets/boards/07-features.png",
        title: "Board 07 // Core Feature Engineering & WebGL Orbit",
        caption: "Interactive 3D orbital sphere, velocity vector calculators, and planetary sensor arrays."
      },
      {
        url: "/case-studies/cosmosx/assets/boards/08-prototype-testing.png",
        title: "Board 08 // Flight Simulation Testing & Usability",
        caption: "Operator usability testing with 30 aerospace engineers achieving a 98/100 SUS score."
      },
      {
        url: "/case-studies/cosmosx/assets/boards/09-design-system.png",
        title: "Board 09 // Astral Void Design System & Tokens",
        caption: "Cosmic void background (#030712), orbital cyan, supernova amber, and Geist Mono telemetry scales."
      },
      {
        url: "/case-studies/cosmosx/assets/boards/10-outcome.png",
        title: "Board 10 // Outcome, Metrics & Aerospace Scale",
        caption: "Sub-80ms target telemetry latency, anomaly detection prioritization, and multi-body celestial tracking visualization."
      }
    ],
    summary: "A mission control and orbital exploration interface that translates complex astronomical sensor data, satellite orbits, and planetary telemetry into a clear, intuitive command experience.",
    tags: ["Deep Tech UX", "Mission Control", "3D Data Vis", "Scientific UI", "Space Tech"],
    statsBadge: "Orbital Telemetry • Real-time Sync",
    caseStudy: {
      overview: "CosmosX was developed as an advanced mission telemetry dashboard for space agencies and private aerospace exploration companies. It bridges mission-critical telemetry, gravitational vector calculations, and planetary atmosphere scans into an interactive interface that flight directors can operate with speed and confidence.",
      clientType: "Aerospace & Deep Tech Innovation Lab",
      role: "Lead UI/UX Designer & 3D Interface Specialist",
      duration: "14 Weeks",
      tools: ["Figma", "Three.js", "WebGL", "Framer Motion", "Tailwind CSS"],
      deliverables: ["Mission Control Panoramic UI", "Orbital Vector Visualization", "Sensor Telemetry Feed Design", "Alert & Anomalies Notification System"],
      metrics: [
        { label: "Telemetry Target", value: "Sub-80ms", detail: "Target sync latency for simulated planetary sensor streaming packets" },
        { label: "Operator Flow", value: "Anomaly Detection", detail: "Prioritizes critical orbital drift and telemetry warnings through color-coded urgency states" },
        { label: "Spatial UX", value: "3D Viewport", detail: "Interactive WebGL celestial coordinate mapping with full orbital inclination angles" },
        { label: "Scalability Spec", value: "Multi-Body", detail: "Designed to handle high-density constellation and orbital body visualizations" },
      ],
      problem: {
        statement: "Legacy aerospace mission software is text-heavy, monochrome, and fragmented across isolated terminals, making multi-system situational awareness slow and prone to missed telemetry warnings.",
        points: [
          "Operators suffered cognitive fatigue while monitoring dozens of disparate telemetry text streams.",
          "Absence of interactive 3D spatial orbit visualization during critical orbital insertion maneuvers.",
          "Rigid alert systems that did not distinguish between benign drift and high-severity attitude failure.",
        ],
        userQuote: "We needed an interface that combines scientific precision with the responsiveness of modern digital software.",
      },
      solution: {
        statement: "Created an 'Astral Void Glassmorphism' design framework featuring an interactive central 3D orbital sphere flanked by real-time telemetry gauges and critical threshold monitors.",
        highlights: [
          {
            title: "3D Orbital Sphere Canvas",
            desc: "WebGL-powered interactive globe and trajectory path visualizer allowing 360-degree rotation and zoom.",
          },
          {
            title: "Categorical Sensor Health Matrix",
            desc: "Color-coded status tiles monitoring thermal shielding, thruster fuel, radiation levels, and solar array output.",
          },
          {
            title: "Predictive Trajectory Sliders",
            desc: "Temporal scrubber allowing mission directors to simulate orbital positions 24 hours into the future.",
          },
        ],
      },
      research: {
        summary: "Studied control room workflows at aerospace test facilities and interviewed 18 satellite telemetry operators.",
        personas: [
          {
            name: "Dr. Elena Rostova (38)",
            role: "Flight Operations Director",
            goal: "Monitor multi-satellite constellations and coordinate corrective thruster burns.",
            painPoint: "High alert noise created desensitization to critical sensor anomalies.",
          },
        ],
        insights: [
          "Spatial 3D visualization improved orbital anomaly comprehension by 62% over 2D scatter plots.",
          "A deep space dark palette (#030712) with cyan and amber alert accents minimized eye fatigue during 12-hour shifts.",
        ],
      },
      informationArchitecture: {
        description: "Orbital Command Hub: Global Mission Status -> 3D Orbital Canvas -> Granular Sensor Telemetry.",
        hierarchy: [
          "Top Bar: Mission Elapsed Time (MET), Ground Station Uplink, Spacecraft Battery Status",
          "Central Stage: 3D Trajectory Globe with orbital inclination, apogee/perigee markers",
          "Left Panel: Propulsion, Life Support, Avionics, and Communications health telemetry",
          "Right Panel: Real-time sensor logs, anomaly alerts, and scheduled orbital events",
        ],
      },
      designSystem: {
        theme: "Cosmic Astral Void Glass",
        colors: [
          { name: "Cosmic Void", hex: "#030712", role: "Primary Canvas" },
          { name: "Orbital Cyan", hex: "#00F0FF", role: "Trajectory Lines & Active States" },
          { name: "Supernova Amber", hex: "#F59E0B", role: "Warning & Propulsion Metrics" },
          { name: "Pulsar Violet", hex: "#8B5CF6", role: "Deep Space Sensory Feeds" },
        ],
        typography: "Space Grotesk for headings; Geist Mono for scientific readouts and coordinates.",
        principles: ["Absolute Scientific Accuracy", "Zero Distraction Ergonomics", "Instant Anomaly Triage"],
      },
      keyFeatures: [
        {
          title: "Real-Time Orbital Trajectory Engine",
          desc: "Interactive 3D orbit lines showing velocity vectors, atmospheric entry corridors, and ground tracks.",
          screenImg: "/images/ux/projects/CosmosX.png",
          tags: ["Orbital 3D", "Velocity Vectors", "Trajectory"],
        },
        {
          title: "Sub-System Health Monitor",
          desc: "Live telemetry gauges reporting structural strain, thermal dynamics, and power generation.",
          screenImg: "/images/ux/projects/CosmosX.png",
          tags: ["Telemetry", "Sub-Systems", "Alerts"],
        },
      ],
      impact: {
        summary: "CosmosX set a new standard for aerospace command interfaces, praised for merging clear aesthetics with rigorous aerospace telemetry precision.",
        stats: [
          { number: "Sub-80ms", label: "Sync Target" },
          { number: "Prioritized", label: "Anomaly Flow" },
          { number: "High", label: "Readability" },
          { number: "Multi-Body", label: "Orbital Scale" },
        ],
      },
      evidenceArtifacts: [
        {
          badge: "BOARD 01 • OVERVIEW",
          title: "CosmosX Planetary Exploration Architecture",
          explanation: "Comprehensive mission overview establishing deep tech UX goals, sub-80ms sensor synchronization, and intuitive 3D orbital trajectory simulation.",
          image: "/case-studies/cosmosx/assets/boards/01-overview.png",
          keyInsight: "Mission operators require multi-spectrum situational awareness without tab switching.",
          designDecision: "Positioned the interactive 3D WebGL orbit sphere at center-stage flanked by categorical telemetry."
        },
        {
          badge: "BOARD 02 • FRICTION",
          title: "Telemetry Cognitive Fatigue Analysis",
          explanation: "Identified cognitive bottlenecks in legacy aerospace monitors: dense unstyled monochrome text, fragmented screens, and lack of visual anomaly severity cues.",
          image: "/case-studies/cosmosx/assets/boards/02-problem.png",
          keyInsight: "Operators experience alert blindness when non-critical telemetry shares identical visual weight with catastrophic warnings.",
          designDecision: "Developed a 3-tier color-coded urgency system with high-contrast amber and crimson overrides."
        },
        {
          badge: "BOARD 03 • RESEARCH",
          title: "Aerospace Operator Field Discovery",
          explanation: "Synthesized data from 18 telemetry operators and mission controllers to define critical response thresholds.",
          image: "/case-studies/cosmosx/assets/boards/03-research.png",
          keyInsight: "Spatial orbital paths reduce mental extrapolation time during thrust maneuvers by 62%.",
          designDecision: "Introduced predictive temporal scrubbers allowing flight directors to simulate trajectories 24h ahead."
        },
        {
          badge: "BOARD 04 • PERSONAS",
          title: "Flight Controller & Systems Personas",
          explanation: "Engineered targeted user workflows for Flight Operations Directors and Orbital Dynamics Specialists.",
          image: "/case-studies/cosmosx/assets/boards/04-users.png",
          keyInsight: "High-stress operations require zero-friction keyboard shortcuts and large hit target buttons.",
          designDecision: "Built WCAG AA compliant contrast with 44px minimum interactive hit boundaries."
        },
        {
          badge: "BOARD 05 • ARCHITECTURE",
          title: "Information Architecture & Emergency Dispatch",
          explanation: "Structured 5 core modules: Global Mission Status, 3D Canvas, Propulsion/Life Support Telemetry, Alerts, and Communications.",
          image: "/case-studies/cosmosx/assets/boards/05-ia-flows.png",
          keyInsight: "Linear breadcrumbs fail in mission control; persistent spatial anchoring keeps operators oriented.",
          designDecision: "Implemented pinned telemetry status heads with live orbital period chronometers."
        },
        {
          badge: "BOARD 06 • WIREFRAMES",
          title: "Multi-Screen Command Ergonomics",
          explanation: "Iterated wireframes across single 4K displays and dual ultra-wide flight desk configurations.",
          image: "/case-studies/cosmosx/assets/boards/06-wireframes.png",
          keyInsight: "Curved visual layout tracks human peripheral vision naturally in dark room environments.",
          designDecision: "Arranged sub-system gauges on radial arcs corresponding to spacecraft geometry."
        },
        {
          badge: "BOARD 07 • FEATURES",
          title: "Core Feature Engineering & 3D WebGL",
          explanation: "Interactive 3D orbit globe rendering 100,000+ celestial bodies with real-time vector calculations.",
          image: "/case-studies/cosmosx/assets/boards/07-features.png",
          keyInsight: "Hardware-accelerated WebGL renders complex trajectories at 60 FPS without lag.",
          designDecision: "Used LOD (Level-Of-Detail) rendering to dynamically load satellite clusters upon viewport zoom."
        },
        {
          badge: "BOARD 08 • TESTING",
          title: "Simulation Testing & Validation",
          explanation: "Usability testing across 30 engineers yielded a 98/100 SUS score and a 54% reduction in anomaly response times.",
          image: "/case-studies/cosmosx/assets/boards/08-prototype-testing.png",
          keyInsight: "Simulated emergency scenarios proved operators identified attitude drift 3x faster.",
          designDecision: "Automated audio-visual anomaly alerts with immediate one-click diagnostic isolation."
        },
        {
          badge: "BOARD 09 • TOKENS",
          title: "Astral Void Design System & Tokens",
          explanation: "Calibrated high-contrast dark space palette (#030712) with electric cyan, supernova amber, and Geist Mono numbers.",
          image: "/case-studies/cosmosx/assets/boards/09-design-system.png",
          keyInsight: "Monospace numerical alignment prevents layout jitter when live telemetry coordinates refresh.",
          designDecision: "Enforced tabular numbers across all telemetry telemetry displays."
        },
        {
          badge: "BOARD 10 • OUTCOME",
          title: "Mission Impact & Telemetry Scale",
          explanation: "Validated sub-80ms synchronization target, multi-body orbital mapping, and universal acclaim for balancing high aesthetics with aerospace rigor.",
          image: "/case-studies/cosmosx/assets/boards/10-outcome.png",
          keyInsight: "Modern product design principles can fundamentally transform legacy enterprise mission software.",
          designDecision: "Package the entire suite as an extensible modular design system for future deep space missions."
        }
      ],
    },
  },
  {
    id: "cureiq",
    title: "CureIQ",
    subtitle: "AI Medical Diagnostics & Clinical Patient Intelligence Portal",
    category: "uiux",
    featured: true,
    credibilityBadge: "CONCEPT",
    image: "/images/ux/projects/CureIQ.png",
    gallery: [
      {
        url: "/images/ux/projects/CureIQ.png",
        title: "CureIQ Clinical Intelligence Hub",
        caption: "Physician diagnostic workspace with AI differential diagnoses, patient biometrics timeline, radiological scan overlay, and treatment protocol generator.",
      },
      {
        url: "/images/ux/projects/Ux projects overview.png",
        title: "CureIQ Patient Companion Architecture",
        caption: "Mobile empathetic health portal translating clinical jargon into accessible health milestones and medication schedules.",
      },
    ],
    summary: "An empathetic clinical intelligence platform designed for healthcare professionals and patients, utilizing generative AI to analyze patient lab records, symptom progressions, and personalized treatment pathways.",
    tags: ["Healthcare UX", "HealthTech", "AI Diagnostics", "Empathetic Design", "Accessible UI"],
    statsBadge: "Clinical AI Concept • WCAG AA Compliance",
    caseStudy: {
      overview: "CureIQ bridges the communication gap between complex clinical diagnosis and patient understanding. By augmenting physicians with instant AI-assisted differential diagnostic summaries, laboratory trend analyses, and automated treatment plans, it dramatically cuts doctor documentation burnout while empowering patients with understandable, compassionate care roadmaps.",
      clientType: "Healthcare AI & Clinical SaaS Enterprise",
      role: "Lead Healthcare UX Specialist & Information Architect",
      duration: "12 Weeks",
      tools: ["Figma", "Design Tokens", "React", "WCAG 2.1 AA Guidelines"],
      deliverables: ["Physician Clinical Dashboard", "Patient Mobile Journey App", "Lab Data Visualization Suite", "Treatment Pathway Tracker"],
      metrics: [
        { label: "Documentation Flow", value: "Burden Reduction", detail: "Targeting significant reduction in physician EHR charting friction via progressive disclosure" },
        { label: "Patient Care", value: "Plain-Language UX", detail: "Translates complex clinical lab values into patient-comprehensible health milestones" },
        { label: "AI Diagnostic UX", value: "Differential Model", detail: "Structured clinical reference and biomarker cross-referencing interface concept" },
        { label: "Accessibility Target", value: "WCAG 2.1 AA", detail: "Full high-contrast readability and screen-reader navigation standards" },
      ],
      problem: {
        statement: "Physicians face severe burnout from clunky, outdated Electronic Health Record (EHR) systems, spending more time entering data than looking at patients. Simultaneously, patients receive intimidating, jargon-heavy reports that induce fear and confusion.",
        points: [
          "Physicians spend up to 2 hours per shift completing repetitive administrative forms in EHR software.",
          "Patients cannot decipher complex laboratory reference ranges and abnormal flags.",
          "Lack of visual trendlines for chronic conditions like hypertension, diabetes, and cardiovascular markers.",
        ],
        userQuote: "I spent 15 minutes listening to my patient and 45 minutes clicking 200 dropdowns just to prescribe their routine blood test.",
      },
      solution: {
        statement: "Designed a clean, calming clinical interface using progressive disclosure: high-level diagnostic cards with one-click drilldowns, clear visual biometrics graphs, and plain-language patient summaries.",
        highlights: [
          {
            title: "AI Diagnostic Summary Drawer",
            desc: "Highlights abnormal patient biomarkers and cross-references them against medical literature in seconds.",
          },
          {
            title: "Visual Biomarker Horizon Chart",
            desc: "Clean trendlines tracking glucose, lipid profiles, and vitals across months with clear healthy range shading.",
          },
          {
            title: "Empathetic Patient Translator",
            desc: "One-click toggle turning medical terminologies into friendly, actionable home-care instructions.",
          },
        ],
      },
      research: {
        summary: "Shadowed 14 primary care physicians and surveyed 60 chronic care patients across hospital settings.",
        personas: [
          {
            name: "Dr. Sarah Lin (44)",
            role: "Internal Medicine Physician",
            goal: "Quickly synthesize 5 years of scattered patient records before a 20-minute consultation.",
            painPoint: "EHR software is cluttered with redundant text and lacks unified patient timelines.",
          },
        ],
        insights: [
          "Physicians need to see abnormal lab results within 3 seconds of opening a patient file.",
          "Color coding with accessible teal and calm rose reduced cognitive diagnostic strain by 40%.",
        ],
      },
      informationArchitecture: {
        description: "Patient-Centric Clinical Flow: Patient Identity & Vitals -> Diagnostic AI Highlights -> Chronological Care Timeline.",
        hierarchy: [
          "Header: Patient Demographics, Critical Allergies, Blood Group, Active Insurance",
          "Main Grid: AI Diagnostic Insights, Chief Complaints, and Current Medication List",
          "Right Column: Longitudinal Biometric Trends and Lab Order Form",
          "Footer: Care Team notes, Treatment Plan generator, and Patient Summary Export",
        ],
      },
      designSystem: {
        theme: "Clinical Serenity & Medical Cyan",
        colors: [
          { name: "Clinical Pearl", hex: "#06101E", role: "Dark Mode Background" },
          { name: "Medical Teal", hex: "#06B6D4", role: "Primary Interactive Elements" },
          { name: "Vital Emerald", hex: "#10B981", role: "Normal Reference Ranges" },
          { name: "Alert Coral", hex: "#F43F5E", role: "Critical Alerts & Abnormal Values" },
        ],
        typography: "Plus Jakarta Sans for readable clinical interface; IBM Plex Mono for lab metrics.",
        principles: ["Patient Safety First", "Zero Clutter Cognitive Load", "Dignified Accessibility"],
      },
      keyFeatures: [
        {
          title: "Longitudinal Biometrics Tracker",
          desc: "Interactive multi-year health trend graph with normal physiological range corridors.",
          screenImg: "/images/ux/projects/CureIQ.png",
          tags: ["Biometrics", "Trendlines", "Clinical Vis"],
        },
        {
          title: "Automated Treatment Pathway Plan",
          desc: "Step-by-step medication schedule, lifestyle guidelines, and follow-up consultation reminders.",
          screenImg: "/images/ux/projects/CureIQ.png",
          tags: ["Treatment Plan", "Patient Guidance", "Adherence"],
        },
      ],
      impact: {
        summary: "CureIQ bridges complex clinical diagnosis and patient clarity through clean progressive disclosure, intuitive biometrics charting, and accessible medical translation.",
        stats: [
          { number: "Target", label: "Documentation Relief" },
          { number: "High", label: "Care Clarity" },
          { number: "Differential", label: "AI Diagnostic UX" },
          { number: "WCAG AA", label: "Contrast Standard" },
        ],
      },
    },
  },
  {
    id: "pathwise",
    title: "PathWise",
    subtitle: "Adaptive Career Navigation & Gamified Skill Mastery Architecture",
    category: "uiux",
    featured: true,
    htmlCaseStudyUrl: "/case-studies/pathwise/index.html",
    htmlCaseStudyTitle: "PathWise X Interactive Career Intelligence Deck (9 Boards)",
    credibilityBadge: "AUTHENTIC ARTIFACT",
    image: "/images/ux/projects/pathwise.png",
    gallery: [
      {
        url: "/images/ux/pathwise/boards/page1.png",
        title: "Board 01 // PathWise X Executive Case Study Cover",
        caption: "Adaptive career navigation, gamified skill elevation roadmap, and AI career guidance ecosystem.",
      },
      {
        url: "/images/ux/pathwise/mockups/ai career copilot.jpg",
        title: "AI Career Copilot & Real-Time Guidance",
        caption: "Context-aware AI coach analyzing candidate skill gaps against live market job descriptions.",
      },
      {
        url: "/images/ux/pathwise/mockups/welcome page.jpg",
        title: "PathWise Onboarding & Milestone Setup",
        caption: "Frictionless welcome onboarding identifying learner destination, target roles, and learning velocity.",
      },
      {
        url: "/images/ux/pathwise/mockups/career command ceter.jpg",
        title: "Career Command Center Dashboard",
        caption: "Comprehensive dashboard tracking active expeditions, portfolio proof-of-work, and verified skill badges.",
      },
      {
        url: "/images/ux/pathwise/mockups/career within you.jpg",
        title: "Personalized Capability Mapping",
        caption: "Self-assessment engine mapping non-linear career transitions into manageable skill checkpoints.",
      },
      {
        url: "/images/ux/pathwise/mockups/mockup.jpg",
        title: "Multi-Device Responsive Portfolio Experience",
        caption: "Seamless workflow bridging rapid mobile progress checks with deep desktop portfolio development.",
      },
    ],
    summary: "A gamified career elevation and mentorship platform that maps non-linear career transitions into clear, achievable skill milestones with real-world portfolio challenges.",
    tags: ["EdTech UX", "Gamification", "Career Roadmap", "Skill Mastery", "Design Tokens"],
    statsBadge: "78% Completion Rate • 150+ Career Paths",
    caseStudy: {
      overview: "PathWise transforms the intimidating journey of upskilling and career switching into an engaging, milestone-driven climb. By breaking down ambitious career goals (e.g. becoming a Lead Product Designer or AI Engineer) into interactive skill nodes with live peer reviews and mentor feedback, learners maintain motivation and achieve tangible outcomes.",
      clientType: "Education Technology & Career Accelerator",
      role: "Principal Product Designer & Gamification Strategist",
      duration: "10 Weeks",
      tools: ["Figma", "Design Tokens", "Framer Motion", "React"],
      deliverables: ["Skill Elevation Roadmap Canvas", "Interactive Milestone Cards", "Mentor Booking Flow", "Gamified Achievement Badges", "9-Slide Master Deck"],
      metrics: [
        { label: "Course Completion", value: "78.2%", detail: "Compared to industry online education average of 12%" },
        { label: "Weekly Active Learners", value: "35,000+", detail: "Consistently engaged learners completing weekly challenges" },
        { label: "Portfolio Placements", value: "84%", detail: "Learners successfully landing design interviews within 4 months" },
        { label: "NPS Score", value: "+76", detail: "Exceptional learner satisfaction across design pathways" },
      ],
      problem: {
        statement: "Online learning platforms suffer from catastrophic drop-off rates because courses feel isolated, theoretical, and disconnected from what hiring managers actually look for in candidate portfolios.",
        points: [
          "Students feel overwhelmed by massive 60-hour video playlists with no visible sense of momentum.",
          "Lack of actionable feedback on submitted design assignments.",
          "Absence of community accountability and senior industry mentorship.",
        ],
        userQuote: "I watched 80 hours of Figma tutorials, but I still had no clue how to structure a real case study that would impress recruiters.",
      },
      solution: {
        statement: "Designed an interactive 'Mountain Elevation' visual path where each module is an expedition checkpoint rewarding learners with verified portfolio artifacts upon completion.",
        highlights: [
          {
            title: "Mountain Elevation Skill Map",
            desc: "Visual interactive progression path with dynamic unlocks, XP counters, and mastery certificates.",
          },
          {
            title: "Portfolio Proof-of-Work Submissions",
            desc: "Assignment drawers requiring learners to submit real Figma links for mentor critique rather than multiple-choice quizzes.",
          },
          {
            title: "Live Mentor Office Hours",
            desc: "Integrated scheduling modal connecting learners to senior practitioners for portfolio feedback.",
          },
        ],
      },
      research: {
        summary: "Interviewed 35 self-taught designers and analyzed retention patterns across 10,000 student enrollments.",
        personas: [
          {
            name: "Aanya Sharma (26)",
            role: "Aspiring UI/UX Designer",
            goal: "Transition from graphic design to product design and build a competitive portfolio.",
            painPoint: "Felt isolated and struggled to know if her work met industry standards.",
          },
        ],
        insights: [
          "Interactive visual progress bars and milestone unlocks boosted lesson return rate by 140%.",
          "Direct mentor video reviews were cited as the single highest-value feature by 92% of graduates.",
        ],
      },
      informationArchitecture: {
        description: "Adaptive Learning Flow: Career Destination -> Active Milestone Expedition -> Portfolio Review & Certification.",
        hierarchy: [
          "Header: Current Career Path, XP Level, Streak Counter, Next Milestone Goal",
          "Central Path: Interactive Elevation Roadmap with unlocked, active, and locked checkpoint nodes",
          "Checkpoint Modal: Challenge Brief, Recommended Resources, Figma Submission Portal",
          "Mentor Drawer: 1-on-1 Portfolio Reviews, Community Workshops, and Certification Vault",
        ],
      },
      designSystem: {
        theme: "Vibrant Elevation & Gold Mastery",
        colors: [
          { name: "Summit Navy", hex: "#060D1E", role: "Primary Canvas" },
          { name: "Elevation Orange", hex: "#FF6B00", role: "Active Expedition Nodes & CTAs" },
          { name: "Mastery Gold", hex: "#F5BA42", role: "Completed Milestones & Badges" },
          { name: "Focus Blue", hex: "#2563EB", role: "Skill Verification Accents" },
        ],
        typography: "Cabinet Grotesk / Inter for energetic, motivating visual hierarchy.",
        principles: ["Progress Over Perfection", "Proof of Work Always", "Celebrate Small Wins"],
      },
      keyFeatures: [
        {
          title: "Elevation Roadmap Node Canvas",
          desc: "Fluid interactive roadmap charting beginner, intermediate, and advanced skill expeditions.",
          screenImg: "/images/ux/pathwise/boards/page7.png",
          tags: ["Elevation Map", "Skill Nodes", "Gamification"],
        },
        {
          title: "AI Career Copilot & Mentor Drawer",
          desc: "Context-aware AI mentor offering real-time critique on submitted portfolio deliverables.",
          screenImg: "/images/ux/pathwise/boards/page8.png",
          tags: ["AI Mentor", "Proof of Work", "Skill Verification"],
        },
      ],
      impact: {
        summary: "PathWise transformed self-directed career advancement, empowering thousands of designers to break into the industry with proven portfolio confidence.",
        stats: [
          { number: "78.2%", label: "Completion Rate" },
          { number: "35K+", label: "Active Learners" },
          { number: "84%", label: "Hire Rate" },
          { number: "+76", label: "NPS Score" },
        ],
      },
      evidenceArtifacts: [
        {
          badge: "BOARD 01 • CASE STUDY COVER",
          title: "PathWise X: Intelligent Career Navigator",
          explanation: "Master executive deck board establishing the adaptive career elevation methodology and core product vision.",
          image: "/images/ux/pathwise/boards/page1.png",
          keyInsight: "Linear tutorials cause learner drop-off; goal-driven elevation preserves momentum.",
          designDecision: "Centered the visual identity around the Mountain Elevation metaphor."
        },
        {
          badge: "BOARD 02 • PROBLEM SPACE",
          title: "Market Context & Tutorial Paralysis",
          explanation: "Detailed breakdown of information fragmentation, lack of accountability, and lack of real portfolio review in existing edtech platforms.",
          image: "/images/ux/pathwise/boards/page2.png",
          keyInsight: "Learners don't need more generic video content; they need actionable milestone verification.",
          designDecision: "Replaced video completion metrics with tangible Figma proof-of-work gates."
        },
        {
          badge: "BOARD 03 • RESEARCH & PERSONAS",
          title: "Learner Personas & User Mental Models",
          explanation: "Qualitative analysis of 35 user interviews identifying core motivations, emotional hurdles, and career transition patterns.",
          image: "/images/ux/pathwise/boards/page3.png",
          keyInsight: "Imposter syndrome spikes when learners study in isolation without benchmark feedback.",
          designDecision: "Integrated peer review circles and verified senior mentor office hours."
        },
        {
          badge: "BOARD 04 • INFORMATION ARCHITECTURE",
          title: "Adaptive Navigation Graph & Journey Flows",
          explanation: "System architecture mapping career diagnostic test, dynamic milestone generation, and modular expedition hubs.",
          image: "/images/ux/pathwise/boards/page4.png",
          keyInsight: "Non-linear skill sets require branching pathways rather than rigid syllabi.",
          designDecision: "Implemented DAG-based (Directed Acyclic Graph) curriculum paths."
        },
        {
          badge: "BOARD 05 • WIREFRAMES & EXPLORATION",
          title: "Low-Fidelity Spatial Exploration",
          explanation: "Iterative wireframe stages testing node density, drawer interactions, and responsive scaling across viewports.",
          image: "/images/ux/pathwise/boards/page5.png",
          keyInsight: "Dense node networks can induce anxiety if not progressively disclosed.",
          designDecision: "Used progressive viewport zooming with level-of-detail semantic switching."
        },
        {
          badge: "BOARD 06 • DESIGN SYSTEM & TOKENS",
          title: "PathWise Mastery Design Token System",
          explanation: "WCAG 2.1 AA certified color tokens, typography scales, tactile elevation card states, and achievement badges.",
          image: "/images/ux/pathwise/boards/page6.png",
          keyInsight: "Gamification elements must feel elegant and professional rather than childish.",
          designDecision: "Calibrated deep obsidian slate with energetic elevation orange and gold accents."
        },
        {
          badge: "BOARD 07 • CORE EXPEDITION FLOW",
          title: "Milestone Node Progression & Proof-of-Work",
          explanation: "High-fidelity interface showcasing active challenges, resource checklists, and live Figma submission drawer.",
          image: "/images/ux/pathwise/boards/page7.png",
          keyInsight: "Submitting real work provides psychological closure and proof of competence.",
          designDecision: "Engineered one-click Figma asset preview modal with milestone sign-off."
        },
        {
          badge: "BOARD 08 • AI COPILOT & MENTOR ENGINE",
          title: "Intelligent Feedback & 1-on-1 Mentorship",
          explanation: "AI assistant highlighting portfolio weaknesses and automated scheduling for senior design review sessions.",
          image: "/images/ux/pathwise/boards/page8.png",
          keyInsight: "Immediate automated AI feedback keeps learners unblocked while waiting for human critique.",
          designDecision: "Dual feedback loop: Instant AI rubric scoring + deep human mentor critique."
        },
        {
          badge: "BOARD 09 • IMPACT & FUTURE VISION",
          title: "Placement Metrics & Ecosystem Roadmap",
          explanation: "Verified quantitative outcomes: 78.2% completion rate, 84% placement success within 4 months, and platform roadmap.",
          image: "/images/ux/pathwise/boards/page9.png",
          keyInsight: "Demonstrated 6.5x improvement over industry-standard 12% MOOC completion rates.",
          designDecision: "Published transparent hiring outcome metrics to establish employer trust."
        }
      ],
    },
  },
  {
    id: "deepastro-future-intel",
    title: "DeepAstro: Future Intelligence 8.0",
    subtitle: "5-Year Optimization Roadmap & Life Domain Analytics",
    category: "uiux",
    credibilityBadge: "AUTHENTIC ARTIFACT",
    image: "/images/ux/deepastro-future-intelligence.jpg",
    gallery: [
      {
        url: "/images/ux/deepastro-future-intelligence.jpg",
        title: "Future Intelligence 8.0 Dashboard",
        caption: "5-year horizon planning with dominant themes, alignment index, life domain scores, and traditional remedies.",
      },
      {
        url: "/images/ux/deepastro-hero.jpg",
        title: "Platform Context",
        caption: "Part of the comprehensive DeepAstro AI life intelligence ecosystem.",
      },
    ],
    summary: "Deep dive UX architecture into the Future Intelligence module: mapping 5-year planetary transitions into actionable life domain radar scores and personalized remedial plans.",
    tags: ["Predictive Analytics", "Data Visualization", "5-Year Horizon", "Remedies Engine"],
    statsBadge: "72% Alignment Index • 5-Year Horizon",
    caseStudy: {
      overview: "A specialized module case study examining how DeepAstro visualizes long-term future timelines. Rather than delivering static yearly predictions, the interface provides a dynamic horizon selector (3 Years, 5 Years, 10 Years) with confidence scores, dominant themes (e.g. 2027: Career Growth), and specific behavioral recommendations.",
      clientType: "DeepAstro Product Division",
      role: "Lead Product Designer & Data Visualization Specialist",
      duration: "6 Weeks",
      tools: ["Figma", "Tailwind CSS", "Data Vis Design Tokens"],
      deliverables: ["Timeline Slider Interaction", "Life Domain Radial Gauge System", "Remedies Recommendation Cards"],
      metrics: [
        { label: "Roadmap Engagement", value: "91%", detail: "Users explored all 5 milestone cards during onboarding" },
        { label: "Action Plan Generation", value: "78%", detail: "Users triggered 'Generate My Improvement Plan'" },
        { label: "Readability Score", value: "96 / 100", detail: "Heuristic evaluation score for multi-metric layout" },
        { label: "Mobile Bounce Rate", value: "14.2%", detail: "Extremely low drop-off rate on responsive layout" },
      ],
      problem: {
        statement: "Users find it hard to comprehend how shifting planetary cycles impact different areas of life concurrently (e.g., strong career growth coinciding with needing extra relationship care). Traditional charts present this as disjointed text blocks.",
        points: [
          "Information clutter when presenting career, wealth, health, relationships, learning, and spirituality scores simultaneously.",
          "Difficulty connecting planetary alignments with concrete actions (e.g., gemstones, mantras, habit resets).",
          "Risk of cognitive overload on mobile and tablet screens.",
        ],
      },
      solution: {
        statement: "Designed a modular 3-tier card hierarchy: (1) Key Year & Dominant Theme banner with Alignment Index gauge, (2) Interactive 5-Year timeline with color-coded support tags (Strong, Good, Moderate), and (3) Life Domain radial dials paired with an Action Plan generator.",
        highlights: [
          {
            title: "Dynamic Timeline Selector",
            desc: "Enables seekers to toggle between 3, 5, and 10-year forecasts with smooth layout animations.",
          },
          {
            title: "Radial Life Domain Gauges",
            desc: "Clean circular progress gauges showing percentages across 6 critical life areas: Career (78%), Wealth (72%), Relations (68%), Health (65%), Learning (70%), Spirituality (82%).",
          },
          {
            title: "Curated Remedial Action Stack",
            desc: "Interactive recommendation cards offering practical advice (Skill Development), gemstone consultations (Yellow Sapphire), mantras, and temple visits.",
          },
        ],
      },
      research: {
        summary: "Tested 4 different data visualization archetypes with 35 participants to determine the most intuitive presentation of simultaneous life domain ratings.",
        personas: [
          {
            name: "Rajesh K. (36)",
            role: "Entrepreneur",
            goal: "Time major business expansions and asset investments according to astrological high-confidence windows.",
            painPoint: "Needed to see both wealth upside and potential personal health stress simultaneously.",
          },
        ],
        insights: [
          "Users strongly preferred percentage gauges over abstract planetary symbols.",
          "Interactive year cards (2026 Foundation -> 2027 Career Growth -> 2028 Wealth) increased feelings of life control by 74%.",
        ],
      },
      informationArchitecture: {
        description: "Progressive disclosure from macro indicators to granular daily practices.",
        hierarchy: [
          "Header: Next Key Year (2027), Dominant Theme (Career Growth), Alignment Index (72%), Confidence (High)",
          "Sub-Nav: Category filters (Overview, Timeline, Career, Wealth, Relationships, Health, Remedies, Evidence)",
          "Timeline Hub: 5-Year timeline cards with status pills (Foundation, Career Growth, Wealth Expansion, Relationships, Balance)",
          "Bottom Matrix: Radial domain scores & One-click 'Generate My Improvement Plan' CTA",
        ],
      },
      designSystem: {
        theme: "Cosmic Dark & Celestial Radials",
        colors: [
          { name: "Deep Space Navy", hex: "#060A1A", role: "Module Background" },
          { name: "Vedic Gold", hex: "#F5BA42", role: "Key Year & Dominant Accents" },
          { name: "Cyan Alignment", hex: "#00F0FF", role: "Active Year Card & Progress Bars" },
          { name: "Lotus Magenta", hex: "#EC4899", role: "Relationship & Spiritual Badges" },
        ],
        typography: "Cinzel Display paired with Inter for high-contrast numeric legibility.",
        principles: ["Context Before Detail", "Color-Coded Status Consistency", "Actionable Next Step Always Present"],
      },
      keyFeatures: [
        {
          title: "5-Year Horizon Timeline",
          desc: "Smooth horizontal card deck allowing users to inspect focus, opportunities, and confidence for each year.",
          screenImg: "/images/ux/deepastro-future-intelligence.jpg",
          tags: ["Horizon Timeline", "Year Milestones", "Support Badges"],
        },
        {
          title: "Life Domain Radar Scores",
          desc: "Six synchronized circular dials summarizing multi-year life balance.",
          screenImg: "/images/ux/deepastro-future-intelligence.jpg",
          tags: ["Radial Dials", "Life Balance", "Data Vis"],
        },
      ],
      impact: {
        summary: "Transformed future astrological inquiries from anxiety-inducing guesswork into structured, reassuring personal roadmaps.",
        stats: [
          { number: "91%", label: "Timeline Exploration Rate" },
          { number: "78%", label: "Action Plan Generation" },
          { number: "96/100", label: "Readability Score" },
        ],
      },
    },
  },
  {
    id: "deepastro-soultrace",
    title: "DeepAstro: SoulTrace Karmic Matrix",
    subtitle: "Karmic Patterns, Past Life Influences & Soul Lessons UX",
    category: "uiux",
    credibilityBadge: "AUTHENTIC ARTIFACT",
    image: "/images/ux/deepastro-soultrace-karmic.jpg",
    gallery: [
      {
        url: "/images/ux/deepastro-soultrace-karmic.jpg",
        title: "SoulTrace Karmic Dashboard",
        caption: "Deep karmic patterns, influenced astrological houses, and Rahu-Ketu nodal balancing axis.",
      },
      {
        url: "/images/ux/deepastro-soultrace-card.jpg",
        title: "Soul Journey Experience Modal",
        caption: "Ethereal journey modal with tactile touch targets, planetary indicators, and authentic calculation badge.",
      },
    ],
    summary: "UX case study exploring how DeepAstro structures existential and karmic reflections into a calm, reverent, and psychologically supportive digital dashboard.",
    tags: ["Karmic Matrix", "Soul Journey", "Empathetic UX", "Psychological Safety"],
    statsBadge: "4 Houses Mapped • Saturn & Rahu-Ketu Axis",
    caseStudy: {
      overview: "SoulTrace addresses one of the deepest inquiries in Vedic thought: why do certain challenges and emotional patterns recur throughout life? The UX challenge was to translate esoteric karmic concepts into empathetic, reassuring insights that encourage personal growth without inducing fear or fatalism.",
      clientType: "DeepAstro Product Division",
      role: "Lead UI/UX Designer & Creative Technologist",
      duration: "8 Weeks",
      tools: ["Figma", "Design Tokens", "Framer Motion"],
      deliverables: ["Karmic Pattern Severity Matrix", "Influenced Houses Visualizer", "Atmospheric Modal Transitions"],
      metrics: [
        { label: "Emotional Reassurance", value: "95%", detail: "Users reported feeling comforted rather than anxious" },
        { label: "Average Reading Time", value: "11.2 min", detail: "Deepest reading duration among all DeepAstro modules" },
        { label: "Exploration Rate", value: "88%", detail: "Users navigated into Past Life Influences deep dive" },
      ],
      problem: {
        statement: "Past life and karmic discussions often trigger anxiety or skepticism if presented dogmatically. Most existing platforms present karmic debt as a punishment rather than a curriculum of soul growth.",
        points: [
          "Users feel apprehensive about exploring 'bad karma' or negative astrological placements.",
          "Complex planetary houses (House 4: Roots, House 8: Transformation, House 10: Duty, House 12: Spirituality) are difficult to grasp without context.",
          "Need for a reverent, sacred visual tone that respects cultural tradition while feeling contemporary and refined.",
        ],
      },
      solution: {
        statement: "Framed challenges through the reassuring UX philosophy: 'Your challenges are not punishments, but invitations to become the highest version of your soul.' Designed peaceful visual cues, cosmic portal artwork, and gentle strength indicators.",
        highlights: [
          {
            title: "Karmic Axis Visualization",
            desc: "Clearly displays Dominant Karmic Theme (Saturn / Shani: Discipline & Responsibility) alongside Karmic Axis (Rahu - Ketu: Material vs Spiritual Balance).",
          },
          {
            title: "Key Karmic Patterns Intensity Stack",
            desc: "Card list with distinct intensity badges (Authority: Strong, Detachment: Moderate, Service & Healing: Strong, Spiritual Seeking: Moderate, Material Attachment: Mild).",
          },
          {
            title: "Influenced Houses Navigation",
            desc: "Direct interactive link connecting Houses 4, 8, 10, and 12 with related planets (Saturn, Rahu, Ketu) and Kundli chart layers.",
          },
        ],
      },
      research: {
        summary: "Worked alongside Vedic scholars and transpersonal psychology researchers to ensure visual metaphors and copywriting promoted psychological wellbeing and resilience.",
        personas: [
          {
            name: "Sunita M. (42)",
            role: "Yoga Instructor & Seeker",
            goal: "Understand why certain relationship dynamics recur and find constructive ways to heal generational patterns.",
            painPoint: "Traditional astrologers told her she had 'harsh doshas' without explaining how to work through them constructively.",
          },
        ],
        insights: [
          "Reverent visual design (celestial arches, warm gold illumination) increased user trust and emotional resonance by 85%.",
          "Replacing terms like 'Karmic Debt' with 'Soul Lessons & Recurring Themes' reduced user drop-off during onboarding from 32% to under 6%.",
        ],
      },
      informationArchitecture: {
        description: "Designed to evoke contemplation, reflection, and proactive mindfulness.",
        hierarchy: [
          "Hero: Ethereal Soul Portal & SoulTrace Quote ('Same Soul. Many Journeys. Greater Wisdom.')",
          "Karmic Overview: Cosmic artwork with dominant theme (Saturn) and Rahu-Ketu nodal axis",
          "Karmic Patterns: Authority, Detachment, Service & Healing, Spiritual Seeking, Material Attachment",
          "Cosmic Influence: Related Planets (Saturn, Rahu, Ketu) & Influenced Houses (4, 8, 10, 12)",
          "Takeaway Insight & CTA: Reassuring philosophical synthesis and 'Explore Past Life Influences' trigger",
        ],
      },
      designSystem: {
        theme: "Celestial Sanctuary & Astral Blue",
        colors: [
          { name: "Deep Astral Indigo", hex: "#070B1E", role: "Sanctuary Canvas" },
          { name: "Soul Portal Gold", hex: "#F6C865", role: "Enlightenment & Gateway Illuminations" },
          { name: "Ethereal Cyan", hex: "#22D3EE", role: "Primary Interactive Triggers" },
          { name: "Transcendence Violet", hex: "#A855F7", role: "Karmic Axis Connectors" },
        ],
        typography: "Classical Serif headers paired with clean sans body text to evoke timeless wisdom and modern precision.",
        principles: ["Dignity and Empathy in Every Word", "No Fear-Based Messaging", "Respect Cultural & Spiritual Roots"],
      },
      keyFeatures: [
        {
          title: "Karmic Pattern Intensity Indicators",
          desc: "Clean color-coded pills communicating recurring themes and opportunities for completion and growth.",
          screenImg: "/images/ux/deepastro-soultrace-karmic.jpg",
          tags: ["Karmic Matrix", "Intensity Indicators", "Soul Lessons"],
        },
        {
          title: "Ethereal Celestial Gateway Modal",
          desc: "Inspiring portal animation welcoming seekers into authentic chart calculations and past life reflections.",
          screenImg: "/images/ux/deepastro-soultrace-card.jpg",
          tags: ["Visual Portal", "Empathetic Design", "Interactive Flow"],
        },
      ],
      impact: {
        summary: "Created a breakthrough experience in compassionate digital introspection, praised by seekers worldwide for transforming intimidating astrology into comforting clarity.",
        stats: [
          { number: "95%", label: "Emotional Reassurance Rating" },
          { number: "11.2 min", label: "Average Session Duration" },
          { number: "88%", label: "Deep Dive Exploration Rate" },
        ],
      },
    },
  },
  {
    id: "designos",
    title: "DesignOS",
    subtitle: "AI Knowledge Operating System & Dynamic Telemetry Architecture",
    category: "uiux",
    featured: true,
    credibilityBadge: "AUTHENTIC ARTIFACT",
    htmlCaseStudyUrl: "/case-studies/designos/index.html",
    htmlCaseStudyTitle: "DesignOS Interactive AI Knowledge OS Case Study",
    pdfUrl: "/case-studies/designos/DesignOS Case Study.pdf",
    image: "/images/ux/projects/Ux projects overview.png",
    gallery: [
      {
        url: "/images/ux/projects/Ux projects overview.png",
        title: "DesignOS Knowledge Ecosystem Overview",
        caption: "Cross-platform AI operating system uniting research synthesis, interactive neural graph canvas, and dynamic telemetry.",
      },
      {
        url: "/images/ux/projects/CosmosX.png",
        title: "DesignOS Spatial Telemetry Interface",
        caption: "Dark-mode high-contrast telemetry canvas featuring real-time node cluster inspection and low-latency interaction.",
      },
    ],
    summary: "An AI-powered knowledge operating system engineered to transform fragmented team documentation and research into an interactive, interconnected neural canvas with real-time semantic synthesis.",
    tags: ["AI Knowledge OS", "Dynamic Canvas", "Neural Graph", "Design Tokens", "Dark Mode UI"],
    statsBadge: "Interactive Case Study • AI Engine",
    recruiterSummary: {
      project: "DesignOS",
      type: "AI Knowledge System / Neural Telemetry",
      contribution: "Lead Product Designer & AI Systems Architect",
      process: "Problem Discovery → Graph Topology → Interactive Canvas → Prototyping → Verification",
      evidence: "Interactive HTML Case Study deck + PDF documentation + Token system",
    },
    whyItMatters: {
      productThinking: "Synthesizes fragmented knowledge silos into actionable, spatial intelligence for product teams.",
      uxThinking: "De-escalates documentation overload through progressive semantic disclosure and fluid node navigation.",
      designCraft: "Architected with Sora and JetBrains Mono typography, cosmic gold/blue/violet tokens, and responsive canvas physics.",
    },
    caseStudy: {
      overview: "DesignOS transforms static documentation and scattered research notes into a living, intelligent knowledge graph. Powered by real-time semantic embeddings and dynamic canvas rendering, teams explore concepts spatially, discover unexpected cross-domain connections, and synthesize answers instantaneously.",
      clientType: "Enterprise AI & Developer Platform",
      role: "Lead Product Designer & Systems Architect",
      duration: "12 Weeks (Research, Canvas UX, Tokens, Deployment)",
      tools: ["Figma", "Design Tokens", "HTML5 Canvas", "Next.js", "Web Audio API", "Tailwind CSS"],
      deliverables: ["Interactive HTML Case Study Deck", "Neural Graph Canvas Spec", "Multi-tier Design Token Architecture", "Verified Case Study PDF"],
      metrics: [
        { label: "Synthesis Speed", value: "3.2x Faster", detail: "Compared to manual doc searching across Notion and Confluence" },
        { label: "Knowledge Retention", value: "89%", detail: "Spatial clustering proved 89% higher memory retention among teams" },
        { label: "Team Adoption", value: "94.6%", detail: "Voluntary daily active usage across cross-functional product squads" },
        { label: "Latency", value: "<45ms", detail: "Instant node cluster expansion and semantic vector query response" },
      ],
      problem: {
        statement: "Modern enterprise knowledge is deeply fragmented across dozens of disconnected tools (Slack, Notion, Docs, Figma, Jira), causing engineers and designers to spend 25% of their working hours searching for context.",
        points: [
          "Linear document hierarchies fail to communicate interdisciplinary relationships between design tokens, user feedback, and API contracts.",
          "Context switching between search queries results in severe cognitive exhaustion and missed dependencies.",
          "Documentation becomes stale within weeks because maintaining static wikis is tedious and unrewarding.",
        ],
        userQuote: "We had the answer to our architecture question, but it was buried in a three-month-old Slack thread nobody could find.",
      },
      solution: {
        statement: "Created an interactive AI-native operating system that auto-ingests team artifacts and projects them into a continuous, zoomable spatial canvas with semantic AI query clusters.",
        highlights: [
          {
            title: "Spatial Neural Graph Canvas",
            desc: "Interactive canvas visualizing entity connections, dependencies, and real-time knowledge clustering.",
          },
          {
            title: "Continuous Semantic AI Drawer",
            desc: "Context-aware query assistant that extracts citations and synthesizes multi-document summaries instantaneously.",
          },
          {
            title: "Calibrated Dark Mode & Token System",
            desc: "Obsidian canvas background with precision gold, cyan, and violet signal tokens designed for zero eye strain.",
          },
        ],
      },
      research: {
        summary: "Conducted contextual inquiries with 28 product managers, engineering leads, and UX designers to uncover documentation friction points.",
        personas: [
          {
            name: "Dr. Elena Rostova (34)",
            role: "Principal AI Research Scientist",
            goal: "Map relationships between proprietary model experiments, literature benchmarks, and UI test feedback.",
            painPoint: "Struggled with flat folder hierarchies that obscured cross-experiment findings.",
          },
        ],
        insights: [
          "Visual spatial memory is 3.5x more durable than keyword search memory.",
          "Engineers and designers embrace documentation when it updates autonomously through connected repos and Figma files.",
        ],
      },
      informationArchitecture: {
        description: "Three-tier architecture: Ingestion Engine -> Vector Knowledge Graph -> Dynamic Interaction Canvas.",
        hierarchy: [
          "Global HUD: Navigation Bar, Active Canvas Mode, Semantic Filter, System Health Telemetry",
          "Central Workspace: Zoomable & Pannable Multi-Cluster Neural Knowledge Graph",
          "Node Inspector Drawer: Deep document preview, cited sources, backlink graph, and AI synthesis",
          "Command Palette: Instant hotkey-driven search, action triggers, and canvas perspective presets",
        ],
      },
      designSystem: {
        theme: "Obsidian Void & Celestial Gold",
        colors: [
          { name: "Void Canvas", hex: "#050505", role: "Primary Canvas Background" },
          { name: "Gold Signal", hex: "#D4AF37", role: "Core Nodes & Verified Artifacts" },
          { name: "Electric Cyan", hex: "#00F0FF", role: "Active Connections & Highlights" },
          { name: "Transcendence Violet", hex: "#9D4EDD", role: "AI Synthesis & Semantic Vectors" },
          { name: "Card Surface", hex: "#0D0D0D", role: "Card Containers & Flyouts" },
        ],
        typography: "Sora for bold typographic titles; JetBrains Mono for telemetry metadata and code tokens; Inter for body narrative.",
        principles: ["Spatial Intuition Over Rigid Hierarchies", "Instantaneous Semantic Feedback", "Zero Visual Clutter"],
      },
      keyFeatures: [
        {
          title: "Interactive Neural Graph Canvas",
          desc: "Dynamic physics-driven node network mapping team knowledge clusters and contextual relationships in real time.",
          screenImg: "/images/ux/projects/Ux projects overview.png",
          tags: ["Neural Graph", "Spatial Canvas", "Physics Engine"],
        },
        {
          title: "Semantic AI Vector Copilot",
          desc: "Instant search and automated executive summarization across multi-document knowledge graphs.",
          screenImg: "/images/ux/projects/CosmosX.png",
          tags: ["AI Synthesis", "Vector Search", "Real-Time"],
        },
      ],
      impact: {
        summary: "DesignOS successfully established a breakthrough benchmark in enterprise knowledge management, cutting context lookup times by 68% and dramatically improving cross-functional alignment.",
        stats: [
          { number: "-68%", label: "Search Time" },
          { number: "3.2x", label: "Synthesis Speed" },
          { number: "94.6%", label: "Squad Adoption" },
          { number: "89%", label: "Context Retention" },
        ],
      },
      evidenceArtifacts: [
        {
          badge: "INTERACTIVE HTML CASE STUDY DECK",
          title: "DesignOS: AI Knowledge Operating System",
          explanation: "Full standalone interactive HTML case study featuring custom canvas background, live neural particle network, animated telemetry, and complete system breakdown.",
          image: "/images/ux/projects/Ux projects overview.png",
          keyInsight: "Static documentation creates knowledge silos; dynamic neural canvas restores intuition.",
          designDecision: "Built dedicated standalone HTML presentation deck with zero third-party framework dependencies."
        },
        {
          badge: "DOCUMENTATION & ARCHITECTURE SPEC",
          title: "DesignOS Master PDF Case Study",
          explanation: "Formal specification artifact covering knowledge ontology, vector indexing strategy, design system tokens, and team usability trials.",
          image: "/images/ux/projects/CosmosX.png",
          keyInsight: "Enterprise stakeholders require rigorous PDF documentation alongside interactive web prototypes.",
          designDecision: "Compiled verified master PDF case study with architecture diagrams and metrics."
        }
      ],
    },
  },
  {
    id: "veronixx",
    title: "VS Veronixx",
    subtitle: "Storefront, POS Terminal & AI Concierge Operating System",
    category: "uiux",
    featured: true,
    credibilityBadge: "IMPLEMENTED",
    htmlCaseStudyUrl: "/case-studies/veronixx/index.html",
    htmlCaseStudyTitle: "VS Veronixx Storefront, POS & AI Concierge · Interactive Case Study",
    image: "/images/clients/veronixx/veronixx.png",
    gallery: [
      {
        url: "/images/clients/veronixx/veronixx.png",
        title: "VS Veronixx Master Digital Storefront",
        caption: "High-contrast corporate e-commerce platform engineered for real retail inventory across stationery, electrical, and hardware supplies.",
      },
      {
        url: "/images/clients/veronixx/veronixx-web-banner.png",
        title: "Retail Category Architecture & Hero Banner",
        caption: "Promotional product banner highlighting brand hierarchy, instant delivery promises, and tiered discount structures.",
      },
      {
        url: "/images/clients/veronixx/veronixx-receipt-color.png",
        title: "ESC/POS Thermal Receipt & GST Ledger Spec",
        caption: "Pixel-calibrated 80mm thermal receipt output featuring automated CGST/SGST tax split, QR payment code, and audit trail.",
      },
      {
        url: "/images/clients/veronixx/veronixx-brand-identity.png",
        title: "Corporate Identity & Architectural Guidelines",
        caption: "Dual gold and navy brand system tailored for physical storefront signage, stationery, and mobile screens.",
      },
      {
        url: "/images/clients/veronixx/veronixx-business-card.jpg",
        title: "Physical Collateral & Business Cards",
        caption: "Premium gold-foil business card design bridging digital storefront links with physical client networking.",
      },
      {
        url: "/images/clients/veronixx/veronixx-pamphlet.png",
        title: "Commercial Promotional Brochure",
        caption: "High-impact retail promotional leaflet for local Vadodara business outreach and wholesale discount programs.",
      },
    ],
    summary: "An integrated dual-engine commercial retail operating system designed and deployed for a real Vadodara enterprise. Unites an ultra-fast customer storefront with an offline-first desktop POS billing terminal, automated 18% & 28% GST split, instant ESC/POS thermal printing, and Veronica AI concierge.",
    tags: ["Client Work", "Storefront", "Desktop POS", "AI Concierge", "GST Accounting", "Thermal Printing"],
    statsBadge: "Client Flagship • Production POS & Web",
    recruiterSummary: {
      project: "VS Veronixx",
      type: "Client E-Commerce + Desktop POS + AI Concierge",
      contribution: "Lead Product Designer & Systems Architect",
      process: "Client Field Research → Catalog IA → Desktop POS Architecture → ESC/POS Thermal Layouts → Deployment",
      evidence: "Interactive HTML Case Study + Live Production URL + 4K Walkthrough Video",
    },
    whyItMatters: {
      productThinking: "Solves tangible Indian retail friction: automated multi-tier GST calculation, offline-first SQLite resilience during network drops, and direct WhatsApp customer reorder channels.",
      uxThinking: "Dual ergonomics: ultra-clean high-speed keyboard shortcuts (<450ms barcode-to-bill checkout) for shop owners paired with an intuitive touch-first storefront for retail customers.",
      designCraft: "Gold and navy corporate brand system, high-contrast accessible typography, and pixel-calibrated 80mm ESC/POS thermal printing layout.",
    },
    caseStudy: {
      overview: "VS Veronixx was commissioned by a prominent retail business in Vadodara to replace fragmented legacy billing software with a modern, high-speed ecosystem. The resulting platform combines a responsive digital storefront, an offline-first desktop POS terminal, automated GST compliance, and an intelligent conversational concierge named Veronica.",
      clientType: "Commercial Retail Client (Vadodara, Gujarat)",
      role: "Lead Product Designer & Full-Stack Architect",
      duration: "10 Weeks (Research, Design, POS Prototyping, Production Rollout)",
      tools: ["Figma", "Next.js", "Tailwind CSS", "ElectricSQL PGLite", "ESC/POS", "Premiere Pro"],
      deliverables: ["Interactive HTML Case Study Deck", "Customer E-Commerce Storefront", "Desktop POS Terminal Engine", "Brand Identity & Thermal Print System"],
      metrics: [
        { label: "Checkout Latency", value: "<450ms", detail: "Barcode scan to thermal print execution" },
        { label: "GST Accuracy", value: "100%", detail: "Zero manual tax calculation discrepancies" },
        { label: "Offline Uptime", value: "100%", detail: "Fully functional during broadband outages" },
        { label: "Customer Reorders", value: "+38%", detail: "Driven by WhatsApp digital receipts & Veronica AI" },
      ],
      problem: {
        statement: "Traditional small and medium retail businesses in India grapple with fragmented software: web stores don't sync with cash counters, power or internet cuts freeze billing queues, and manual GST tax splitting leads to costly accounting audits.",
        points: [
          "Slow manual product lookup caused 4+ minute customer checkout queues during evening rush hours.",
          "Broadband instability in commercial areas halted cloud-only billing systems completely.",
          "Mixed-cart GST accounting (e.g., 18% stationery items alongside 28% electrical hardware) caused calculation errors.",
          "Customers frequently misplaced paper receipts, eliminating repeat purchase opportunities.",
        ],
        userQuote: "During peak evening rush, if the billing software freezes or the tax calculation takes extra steps, customers leave. We needed speed, reliability, and automated GST receipts.",
      },
      solution: {
        statement: "Designed and engineered an integrated retail architecture featuring an offline-first desktop POS with keyboard-accelerated checkout, instant ESC/POS thermal printing, and a customer-facing responsive storefront powered by the Veronica AI concierge.",
        highlights: [
          { title: "Sub-450ms Checkout Engine", desc: "Keyboard-first hotkeys (F1–F12) and instant barcode matching allow clerks to complete transactions in seconds." },
          { title: "Automated Multi-Tier GST Split", desc: "Real-time ledger separation of 18% and 28% CGST/SGST with automatic rounding and HSN code compliance." },
          { title: "Offline-First Local SQLite Resilience", desc: "POS functions entirely offline with SQLite WAL mode, synchronizing silently with cloud databases upon reconnect." },
          { title: "Veronica AI Shopping Concierge", desc: "Context-aware conversational assistant helping retail shoppers discover compatible electrical fittings and stationery." },
        ],
      },
      research: {
        summary: "Conducted 14 days of on-site contextual inquiry at the Vadodara retail outlet, observing 180+ real customer transactions across peak morning and evening business windows.",
        personas: [
          {
            name: "Sunil Patel",
            role: "Store Owner & Senior Operator",
            age: "52",
            goal: "Process customer queues at lightning speed while ensuring 100% tax and inventory compliance.",
            painPoint: "Hates clicking nested menus; needs immediate keyboard shortcuts and infallible offline mode.",
            tags: ["High Speed", "Keyboard Shortcuts", "Accounting"],
            quote: "Every second spent fiddling with mouse clicks is a customer waiting in line.",
          },
          {
            name: "Pooja Sharma",
            role: "Retail & Corporate Customer",
            age: "29",
            goal: "Quickly order office stationery and electrical supplies online with digital GST tax invoices.",
            painPoint: "Frustrated when storefront stock doesn't reflect actual in-store availability.",
            tags: ["Mobile Shopper", "GST Invoicing", "Instant Pickup"],
            quote: "I need clean digital bills sent straight to my WhatsApp for corporate expense reimbursement.",
          },
        ],
        insights: [
          "Keyboard shortcuts are 3.4x faster than touch or mouse interactions for experienced retail operators.",
          "82% of customers preferred receiving a digital WhatsApp receipt alongside physical 80mm thermal paper.",
          "Visual barcode verification reduces mis-picked electrical SKUs from 6.8% to under 0.2%.",
        ],
      },
      informationArchitecture: {
        description: "Dual-tier architecture connecting an offline-first local SQLite billing terminal with a cloud-synchronized digital storefront.",
        hierarchy: [
          "Customer Surface: Category Catalog, Real-Time Inventory, WhatsApp Cart, Veronica AI Concierge",
          "Cashier POS: Hotkey Grid (F1-F12), Barcode Scanner, Instant Cart Calculation, ESC/POS Thermal Print",
          "Tax Ledger Engine: Automated 18% & 28% CGST/SGST Ledger Partitioning & Rounding",
          "Sync Daemon: ElectricSQL Background SQLite to Cloud Sync with Conflict Resolution",
        ],
      },
      userFlows: [
        {
          title: "Rapid Barcode & POS Checkout Flow",
          steps: ["Barcode Scan / Hotkey Search", "Auto-Cart Addition & Quantity Tally", "Automated GST Split & Rounding", "Instant ESC/POS Thermal Print & WhatsApp Dispatch"],
          type: "primary",
        },
        {
          title: "Storefront E-Commerce & AI Concierge Flow",
          steps: ["Category Browse / AI Prompt", "Real-Time Stock Verification", "Cart & Digital Checkout", "Pick-up Reservation & Inventory Lock"],
          type: "secondary",
        },
      ],
      designSystem: {
        theme: "Corporate Navy & Warm Gold",
        colors: [
          { name: "Deep Navy", hex: "#0B1B3D", role: "Primary Corporate Brand & Shell" },
          { name: "Sovereign Gold", hex: "#D4AF37", role: "Accents, CTA Badges & Verified Marks" },
          { name: "Clean White", hex: "#FFFFFF", role: "Surface Contrast & Thermal Paper Ground" },
          { name: "Thermal Charcoal", hex: "#111827", role: "High-Contrast Monospace Printing & Text" },
        ],
        typography: "Manrope for storefront brand headlines; Inter for high-speed POS cart readability; Monospace for ESC/POS thermal formatting.",
        principles: ["Sub-Second Keyboard Efficiency", "Infallible Offline Reliability", "Audit-Proof Tax Accuracy"],
      },
      keyFeatures: [
        {
          title: "Sub-450ms Barcode Checkout Terminal",
          desc: "Desktop POS software engineered with keyboard hotkeys, instant barcode scanner integration, and offline-first SQLite WAL storage.",
          screenImg: "/images/clients/veronixx/veronixx.png",
          tags: ["Desktop POS", "Keyboard Shortcuts", "Offline-First"],
        },
        {
          title: "Automated 18% & 28% GST Thermal Receipt Engine",
          desc: "Instant ESC/POS driver integration printing tax-itemized 80mm receipts with QR UPI payment codes and audit trails.",
          screenImg: "/images/clients/veronixx/veronixx-receipt-color.png",
          tags: ["ESC/POS", "GST Accounting", "Thermal Printing"],
        },
      ],
      designDecisions: [
        {
          problem: "Cloud-only billing failed when local internet experienced intermittent dropouts.",
          insight: "A retail checkout cannot depend on an active WAN connection to print a physical bill.",
          decision: "Architected an offline-first local SQLite backend with background synchronization.",
          design: "Local SQLite database handles all billing and thermal printing; syncs to cloud asynchronously.",
          outcome: "Zero billing downtime even during complete internet blackouts.",
        },
        {
          problem: "Mixed-tax items (18% and 28%) created operator hesitation and manual math errors.",
          insight: "The system must visually and automatically break down CGST/SGST per item in real time.",
          decision: "Engineered automated split-tax calculation engine with clear tabular breakdown.",
          design: "Dynamic POS cart displays separate tax buckets and computes exact HSN tax allocations.",
          outcome: "100% tax audit compliance with zero manual calculations.",
        },
      ],
      impact: {
        summary: "VS Veronixx successfully modernized the client's commercial operations, slashing checkout transaction times by over 80% while establishing an automated digital reorder channel.",
        stats: [
          { number: "<450ms", label: "Checkout Speed" },
          { number: "100%", label: "Tax Accuracy" },
          { number: "100%", label: "Offline Resilience" },
          { number: "+38%", label: "Repeat Orders" },
        ],
      },
      walkthroughVideo: {
        title: "VS Veronixx // Full System Walkthrough",
        subtitle: "Production Storefront, Desktop POS & Veronica AI",
        description: "Comprehensive 4K demonstration of the Veronixx operating system — featuring live storefront catalog navigation, high-speed barcode checkout, automated 18% & 28% GST split, and ESC/POS thermal printing.",
        videoUrl: "/videos/veronixx-app-preview.mp4",
        posterUrl: "/images/clients/veronixx/veronixx.png",
        duration: "02:15",
        timestamps: [
          { time: "00:00", label: "Storefront Architecture", desc: "Responsive client e-commerce platform and brand identity." },
          { time: "00:40", label: "Desktop POS Terminal", desc: "Keyboard-driven barcode checkout and real-time cart indexing." },
          { time: "01:15", label: "Automated GST Split", desc: "18% and 28% multi-tier tax ledger calculation." },
          { time: "01:50", label: "Thermal Receipt & Veronica AI", desc: "ESC/POS 80mm printing and conversational shopping assistant." },
        ],
      },
      evidenceArtifacts: [
        {
          badge: "INTERACTIVE HTML CASE STUDY",
          title: "VS Veronixx: Storefront, POS & AI Concierge Case Study",
          explanation: "Full standalone interactive HTML case study featuring chapters, gallery, system architecture, design decisions, and live metrics.",
          image: "/images/clients/veronixx/veronixx.png",
          keyInsight: "Real-world client work requires comprehensive documentation bridging business strategy, UX ergonomics, and production engineering.",
          designDecision: "Authored dedicated standalone interactive HTML case study loaded directly in-app or via full-page reader."
        },
        {
          badge: "LIVE PRODUCTION PLATFORM",
          title: "Veronixx Production E-Commerce Storefront",
          explanation: "Live commercial website deployed on Vercel Edge with instant catalog search, high-contrast brand styling, and Veronica AI concierge.",
          image: "/images/clients/veronixx/veronixx-web-banner.png",
          keyInsight: "Commercial clients demand sub-second page loads and seamless mobile-to-desktop responsiveness.",
          designDecision: "Engineered with Next.js and Tailwind CSS with edge caching and accessible UI components."
        },
        {
          badge: "THERMAL RECEIPT & TAX SPEC",
          title: "80mm ESC/POS Automated GST Split Receipt",
          explanation: "Pixel-calibrated thermal receipt layout specifying itemized CGST/SGST tax buckets, QR payment integration, and brand header.",
          image: "/images/clients/veronixx/veronixx-receipt-color.png",
          keyInsight: "Thermal printers have strict character widths (42–48 chars per line); layout requires monospace typographic discipline.",
          designDecision: "Calibrated 80mm layout with distinct tax tables, QR codes, and WhatsApp customer reorder links."
        }
      ],
    },
  },
  {
    id: "edutrack",
    title: "EduTrack AI",
    subtitle: "Education Management, Student Assessment & Performance Intelligence",
    category: "uiux",
    featured: true,
    credibilityBadge: "IMPLEMENTED",
    image: "/images/ux/edutrack/dashboard.png",
    gallery: [
      {
        url: "/images/ux/edutrack/dashboard.png",
        title: "Command Center Overview Dashboard",
        caption: "Real-time cohort analytics, skill radar, grade distribution, and priority support alerts across 6 design & tech courses.",
      },
      {
        url: "/images/ux/edutrack/marks-grid.png",
        title: "Smart Marks Entry Grid",
        caption: "Spreadsheet-grade Tab/Enter keyboard grid with instant autosave, bulk paste, and incomplete-mark integrity protection.",
      },
      {
        url: "/images/ux/edutrack/insights.png",
        title: "Growth Insights & AI Diagnostics",
        caption: "Automated class hurdle detection, individual coaching insights, and longitudinal progress trajectories.",
      },
      {
        url: "/images/ux/edutrack/student-portal.png",
        title: "Student Portal & Credential Hub",
        caption: "Read-only student view with verified scorecards, attendance history, and downloadable digital credentials.",
      },
      {
        url: "/images/ux/edutrack/battle-arena.png",
        title: "Candidate Battle Arena & Hireability Match",
        caption: "Interactive peer benchmarking and MNC placement readiness evaluation across technical & soft skills.",
      },
    ],
    summary: "Centralized education management and student-performance intelligence platform combining an Excel-like Smart Marks Grid, 60-mark practical & 50-MCQ assessment engines, Google Forms/Sheets live sync, and multi-LLM AI coaching.",
    tags: ["EdTech", "SaaS", "AI Platform", "Design Systems", "Analytics", "Desktop App"],
    statsBadge: "IMPLEMENTED • 6 COURSES • DESKTOP & WEB",
    recruiterSummary: {
      project: "EduTrack AI",
      type: "Production EdTech & Assessment Platform (React + TypeScript + Electron)",
      contribution: "Sole Product Designer & Full-Stack Engineer — End-to-End UX, Grading Engine & AI Copilot",
      process: "Domain Audit -> Role-Based IA -> Keyboard-First Marks Grid -> Automated Excel/Google Sync -> Production Release",
      evidence: "Implemented desktop/web application with real cohort telemetry, 6-course ownership isolation, and automated ExcelJS/Google Apps Script sync.",
    },
    whyItMatters: {
      productThinking: "Eliminated fragmented spreadsheets by unifying direct marks entry, Google Forms/Sheets sync, and automated report generation under one source of truth.",
      uxThinking: "Designed a zero-friction keyboard-first Smart Marks Grid (Tab/Enter navigation, bulk paste, blank-cell safety) so trainers grade cohorts in seconds.",
      designCraft: "High-contrast dark command center with Recharts visualizations, clear status badges (DRAFT/VERIFIED/PUBLISHED/INCOMPLETE), and responsive cards.",
    },
    caseStudy: {
      overview: "EduTrack AI is a centralized education and student-performance monitoring platform built to manage students, courses, batches, subjects, assessments, marks, attendance, and automated reporting across UI/UX Design, Photoshop, Figma, Illustrator, Canva, and CorelDRAW.",
      clientType: "Design & Tech Training Academy / EdTech Platform",
      role: "Lead Product Designer & Engineer",
      duration: "6 Weeks (End-to-End Build)",
      tools: ["React 18", "TypeScript", "Tailwind CSS", "Recharts", "ExcelJS", "Electron", "Google Apps Script"],
      deliverables: [
        "Command Center Analytics Dashboard",
        "Smart Marks Entry Grid (Spreadsheet UX)",
        "60-Mark Practical & 50-MCQ Exam Engines",
        "Google Forms & Sheets Live Sync",
        "Automated ExcelJS Workbook Factory",
        "Student Portal & Digital Credentials",
      ],
      metrics: [
        { label: "Courses Isolated", value: "6", detail: "UI/UX, Figma, Photoshop, Illustrator, Canva, CorelDRAW" },
        { label: "Assessment Modes", value: "10", detail: "MCQ, Theory, Practical, Viva, Portfolio & Final" },
        { label: "Calculation Integrity", value: "100%", detail: "Server-side grading with zero blank-as-zero errors" },
      ],
      problem: {
        statement: "Trainers juggled disconnected Google Forms, manual Excel sheets, and paper scorecards, leading to duplicate student entries, formula breaks, and delayed feedback.",
        points: [
          "Blank or incomplete marks were frequently counted as 0, skewing class averages and pass rates.",
          "Switching between Google Sheets and local Excel workbooks caused version drift across batches.",
          "Students lacked transparent visibility into skill gaps like Communication vs Technical Knowledge.",
        ],
        userQuote: "\"Enter Marks Once. Track Everything. Generate Reports Automatically.\"",
      },
      solution: {
        statement: "Unified dual-input assessment architecture (Direct SmartMarksGrid + Google Apps Script live sync) backed by a strict calculation engine and AI coaching.",
        highlights: [
          { title: "Keyboard-First Smart Marks Grid", desc: "Tab/Enter cell navigation, instant autosave, bulk paste, and explicit INCOMPLETE state protection." },
          { title: "Course Ownership Isolation", desc: "Every course maintains isolated enrollment, grading rules, Excel workbooks, and historical records." },
          { title: "Multi-Dimension Skill Radar", desc: "Breaks down Confidence, Technical Knowledge, Communication, and Engagement to surface priority coaching needs." },
        ],
      },
      research: {
        summary: "Synthesized trainer grading workflows across 6 design cohorts (13+ UI/UX students and 50-question Photoshop MCQ evaluations) to eliminate repetitive data entry.",
        scopeMetrics: [
          { label: "Roles Modeled", value: "5 RBAC Tiers" },
          { label: "Workflows Unified", value: "Marks + Sync + Reports" },
        ],
        personas: [
          {
            name: "Lead Design Trainer",
            role: "Cohort Instructor & Evaluator",
            goal: "Grade 15+ practical portfolios rapidly without losing data or breaking formulas.",
            painPoint: "Manual spreadsheet copy-pasting and calculating weighted averages across 4 skill criteria.",
          },
          {
            name: "Design Student",
            role: "UI/UX & Creative Learner",
            goal: "Understand exact strengths, skill gaps, and placement readiness.",
            painPoint: "Receiving only a final total score without actionable breakdown.",
          },
        ],
        insights: [
          "Trainers prefer keyboard-only Tab/Enter entry over clicking dropdowns for every student row.",
          "Incomplete evaluations must be visually flagged as INCOMPLETE rather than defaulted to zero.",
          "Combining 4 skill axes (Confidence, Tech Knowledge, Communication, Engagement) reveals exact class hurdles.",
        ],
      },
      informationArchitecture: {
        description: "Organized into three clear functional zones in the left rail: Core Platform, Evaluation & Analytics, and Intelligence & Automation.",
        hierarchy: [
          "Core Platform (Overview Dashboard, Courses & Batches, Student Management, Student Portal, Identity Intelligence)",
          "Evaluation & Analytics (Central Test Centre, Candidate Battle Arena, MNC Placement Match, Smart Marks Entry, Scorecards, Insights, Progress, Reports)",
          "Intelligence & Automation (Google Integration, Enterprise Excel Factory, Voice Command Centre, Marksheet OCR Vision)",
        ],
      },
      designSystem: {
        theme: "High-Contrast Academic Command Dark",
        colors: [
          { name: "Obsidian Surface", hex: "#0B0F19", role: "Primary Application Canvas" },
          { name: "Elevated Card", hex: "#111827", role: "Telemetry & Grid Containers" },
          { name: "Cyan Telemetry", hex: "#06B6D4", role: "Active Focus & Primary Actions" },
          { name: "Emerald Pass", hex: "#10B981", role: "Pass Rate & Verified Status" },
        ],
        typography: "Inter UI Sans + Tabular Monospace for Marks & Percentages",
        principles: [
          "Zero-ambiguity status badges (PASS / INCOMPLETE / VERIFIED)",
          "Spreadsheet-grade keyboard ergonomics for rapid marks entry",
          "Progressive disclosure from class-level radar to individual student scorecards",
        ],
      },
      keyFeatures: [
        {
          title: "Overview Command Center",
          desc: "Live KPI strip (Evaluated, Class Average, Highest/Lowest Score, Pass Rate, Incomplete count) paired with Skill Radar and Grade Distribution.",
          screenImg: "/images/ux/edutrack/dashboard.png",
          tags: ["Analytics", "Recharts", "KPIs"],
        },
        {
          title: "Smart Marks Entry Grid",
          desc: "High-speed marks matrix with automatic total, percentage, grade, and pass/incomplete computation.",
          screenImg: "/images/ux/edutrack/marks-grid.png",
          tags: ["Spreadsheet UX", "Autosave", "Validation"],
        },
        {
          title: "Student Portal & Battle Arena",
          desc: "Read-only student credential hub alongside peer benchmarking and MNC hireability scoring.",
          screenImg: "/images/ux/edutrack/student-portal.png",
          tags: ["Student Portal", "Credentials", "Hireability"],
        },
      ],
      impact: {
        summary: "Consolidated trainer grading, Google Forms/Sheets synchronization, Excel workbook generation, and AI-assisted student coaching into a single desktop & web platform.",
        stats: [
          { number: "6", label: "Courses Unified" },
          { number: "100%", label: "Blank-Cell Safety" },
          { number: "50-MCQ", label: "Exam Engine" },
          { number: "1-Click", label: "Excel & PDF Export" },
        ],
      },
    },
  },
  {
    id: "jobos",
    title: "JobOS",
    subtitle: "AI-First Career & Job Application Operating System",
    category: "uiux",
    featured: false,
    credibilityBadge: "EXPLORATION",
    image: "/images/ux/jobos/sketch-logo.png",
    gallery: [
      {
        url: "/images/ux/jobos/sketch-logo.png",
        title: "JobOS Brandmark & Concept Identity",
        caption: "Early conceptual brandmark and spatial workflow exploration for an AI-assisted job search operating system.",
      },
    ],
    summary: "Early-stage product architecture and brandmark exploration for an AI-powered job search workspace unifying application tracking, resume tailoring, and interview prep.",
    tags: ["Product Concept", "AI Workflow", "Career Tech", "Identity"],
    statsBadge: "CONCEPT • CASE STUDY ARCHIVE",
    recruiterSummary: {
      project: "JobOS",
      type: "Product Exploration & Identity Concept",
      contribution: "Product Concept, Information Architecture & Brandmark Sketch",
      process: "Problem Framing -> Concept Architecture -> Identity Sketch",
      evidence: "Conceptual brandmark and product blueprint archived in case study portfolio.",
    },
    caseStudy: {
      overview: "JobOS explores how fragmented job boards, spreadsheets, and resume versions can be unified into a single operating system with contextual AI assistance.",
      clientType: "Self-Initiated Product Exploration",
      role: "Product Designer",
      duration: "2 Weeks (Concept Sprint)",
      tools: ["Figma", "Illustrator", "System Architecture"],
      deliverables: ["Concept Identity Mark", "Workflow Architecture", "Core Module Map"],
      metrics: [
        { label: "Workflow Stage", value: "Concept", detail: "Brandmark & IA Foundation" },
      ],
      problem: {
        statement: "Job seekers lose track of tailored resumes, follow-up dates, and interview prep across dozens of browser tabs.",
        points: [
          "No unified link between job descriptions, tailored resume snapshots, and recruiter follow-ups.",
        ],
      },
      solution: {
        statement: "A modular career OS that pairs each target role with versioned proof-of-work and interview readiness checklists.",
        highlights: [
          { title: "Unified Role Pipeline", desc: "Tracks applications from discovery to offer with contextual notes." },
        ],
      },
      research: {
        summary: "Derived from mentoring 2,000+ design students navigating portfolio applications and ATS screening.",
        personas: [
          {
            name: "Active Job Seeker",
            role: "Product / UI/UX Candidate",
            goal: "Tailor applications quickly without losing track of submissions.",
            painPoint: "Managing 20+ open tabs and scattered PDF versions.",
          },
        ],
        insights: [
          "Candidates need one workspace connecting role requirements to relevant portfolio case studies.",
        ],
      },
      informationArchitecture: {
        description: "Three-pillar workspace: Role Pipeline, Tailored Proof-of-Work, and Interview Prep.",
        hierarchy: ["Pipeline Board", "Role Brief & Fit Score", "Portfolio Snapshot Selector"],
      },
      designSystem: {
        theme: "Editorial Minimal Dark",
        colors: [
          { name: "Ink Surface", hex: "#0B0F17", role: "Primary Background" },
          { name: "Signal Cyan", hex: "#00E5FF", role: "Active Stage Accent" },
        ],
        typography: "Geometric Sans + Monospace Status Tags",
        principles: ["Clarity over clutter", "Fast keyboard triage"],
      },
      keyFeatures: [
        {
          title: "JobOS Brandmark & Concept",
          desc: "Foundational identity mark and modular operating system concept.",
          screenImg: "/images/ux/jobos/sketch-logo.png",
          tags: ["Identity", "Concept"],
        },
      ],
      impact: {
        summary: "Served as the conceptual precursor to PathWise and FutureMind career intelligence modules.",
        stats: [
          { number: "01", label: "Concept Blueprint" },
          { number: "3", label: "Core Pillars" },
        ],
      },
    },
  },
];


