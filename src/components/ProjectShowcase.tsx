"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ProfileData } from "@/app/page";
import { 
  Play, Video, FileText, Image as ImageIcon, ChevronLeft, ChevronRight, 
  ExternalLink, Layers, Film, PenTool, Sparkles, Filter, Presentation,
  BookOpen, Star, ArrowRight, Pause, Volume2, Maximize2, X, Music, CheckCircle, Sliders,
  Search, RotateCcw, ArrowUpDown, Tag
} from "lucide-react";
import { uxProjectsList, UXProject } from "@/data/uxProjects";
import UXCaseStudyModal from "@/components/UXCaseStudyModal";
import InAppCaseStudyViewer from "@/components/InAppCaseStudyViewer";
import ShowreelModal from "@/components/ShowreelModal";
import FlyInCard from "@/components/motion/FlyInCard";
import StarLightningCard from "@/components/motion/StarLightningCard";
import CinematicSwiper from "@/components/motion/CinematicSwiper";

interface ShowcaseProject {
  title: string;
  category: "uiux" | "web" | "mobile" | "graphics" | "video" | "ai" | "ppt";
  description: string;
  img: string;
  caseStudy: string;
  figmaUrl: string;
  uxProjectId?: string;
  statsBadge?: string;
  videoUrl?: string;
  tags?: string[];
  num?: string;
  role?: string;
  year?: string;
  valueProposition?: string;
}

interface ProjectShowcaseProps {
  profile: ProfileData;
}

export default function ProjectShowcase({ profile }: ProjectShowcaseProps) {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortOption, setSortOption] = useState<"curated" | "recent" | "complexity">("curated");
  const [activeCinemaIdx, setActiveCinemaIdx] = useState<number>(0);
  const [pptSlideIdx, setPptSlideIdx] = useState<number>(0);
  const [showreelTab, setShowreelTab] = useState<"showreel" | "bts" | "motion">("showreel");
  const [selectedUXProject, setSelectedUXProject] = useState<UXProject | null>(null);
  const [initialModalTab, setInitialModalTab] = useState<"overview" | "deck" | "walkthrough" | "research" | "architecture" | "flows" | "system" | "gallery" | "decisions" | "impact">("overview");
  const [inAppViewerState, setInAppViewerState] = useState<{
    isOpen: boolean;
    url: string;
    title: string;
    subtitle?: string;
  }>({
    isOpen: false,
    url: "",
    title: "",
    subtitle: ""
  });
  const [selectedVideoProject, setSelectedVideoProject] = useState<ShowcaseProject | null>(null);
  const [showreelModalOpen, setShowreelModalOpen] = useState<boolean>(false);
  const [selectedShowreelId, setSelectedShowreelId] = useState<string>("portfolio-showreel");
  const [isPlayingShowreel, setIsPlayingShowreel] = useState<boolean>(true);
  const [showreelChapter, setShowreelChapter] = useState<number>(0);

  // Deep linking: read ?project=<id> on initial mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const projId = params.get("project");
      if (projId) {
        const match = uxProjectsList.find((p) => p.id.toLowerCase() === projId.toLowerCase());
        if (match) {
          setSelectedUXProject(match);
        }
      }
    }
  }, []);

  useEffect(() => {
    if (showreelModalOpen || selectedVideoProject) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setShowreelModalOpen(false);
          setSelectedVideoProject(null);
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [showreelModalOpen, selectedVideoProject]);

  // Cinematic Featured Projects (Canonical Order 01-05+)
  const featuredProjects = [
    {
      id: "deepastro",
      title: "DeepAstro AI Life Intelligence",
      desc: "An AI-powered Vedic astrology platform blending ancient cosmic wisdom with modern generative intelligence. Provides personalized life optimization roadmaps, planetary alignments, and evidence-based guidance.",
      accent: "#00F0FF",
      spec: "01 • FLAGSHIP • UI/UX • AI LIFE PLATFORM • MULTI-DEVICE",
      challenge: "Traditional Vedic astrology is intimidating and hard to decipher, while modern horoscope apps deliver superficial, generic predictions without architectural depth or personalized context.",
      impact: "18 synthesized domain insights, 16-board master case-study deck, Target SUS Benchmark • 91.4, and Cosmic Glassmorphism design system.",
      img: "/images/ux/deepastro/DeepAstro-page-01.png",
      uxProjectId: "deepastro",
    },
    {
      id: "tradex",
      title: "TradeX Pro Financial Terminal",
      desc: "Enterprise-grade quantitative crypto & algorithmic trading terminal. Features sub-second execution speeds, live order book depth, and customizable modular smart-tile workspaces.",
      accent: "#00F5A0",
      spec: "02 • SECOND FLAGSHIP • FINTECH UX • QUANT TRADING • DARK MODE",
      challenge: "High-frequency traders faced severe cognitive overload and latency friction across fragmented, rigid legacy trading software.",
      impact: "Authentic 10-screen trading terminal architecture, live order depth workspace, sub-second execution logic, and dark mode interface.",
      img: "/images/ux/tradex/case-study-preview.png",
      uxProjectId: "tradex",
    },
    {
      id: "securex",
      title: "SecureX Zero-Trust Security",
      desc: "Next-gen Security Operations Center (SOC) dashboard. Delivers attack path topology graphs, automated entity threat clustering, and one-click incident containment.",
      accent: "#EF4444",
      spec: "03 • SELECTED CASE STUDY • CYBERSECURITY UX • SOC DASHBOARD",
      challenge: "SecOps teams suffered severe alert fatigue, with redundant security warnings slowing critical incident triage.",
      impact: "Zero-Trust attack path topology graphs, automated threat clustering, and accelerated incident containment workflows.",
      img: "/images/ux/projects/secureX.png",
      uxProjectId: "securex",
    },
    {
      id: "futuremind",
      title: "FutureMind AI Career Operating System",
      desc: "An AI career navigation platform featuring dynamic mountain elevation roadmaps, AI Career Coach drawer, skill intelligence modules, and live mentor connection.",
      accent: "#2563EB",
      spec: "04 • AUTHENTIC PREVIEW • EDTECH UX • AI CAREER OS",
      challenge: "Tech career growth is fragmented across disjointed tutorials, static video courses, and unhelpful job boards, creating imposter syndrome and stalled progress.",
      impact: "Authentic career navigation framework, 10-slide case study overview, mountain elevation roadmap UX, and AI career guidance interface.",
      img: "/images/ux/futuremind/overview-case-study.png",
      uxProjectId: "futuremind",
    },
    {
      id: "presentx",
      title: "PresentX AI Slide Operating System",
      desc: "An intelligent presentation builder that transforms structured narratives and research into brand-aligned executive decks with design system tokens and dynamic canvas telemetry.",
      accent: "#F5BA42",
      spec: "05 • AI GENERATIVE UX • DYNAMIC CANVAS • DESIGN TOKENS",
      challenge: "Professionals spend 70% of presentation preparation time on manual slide formatting, creating brand drift and cognitive fatigue.",
      impact: "Cut deck build time by 70% while ensuring 100% token consistency across typography and color palettes.",
      img: "/images/ux/projects/presentX.png",
      uxProjectId: "presentx",
    },
    {
      id: "cosmosx",
      title: "CosmosX Planetary Telemetry",
      desc: "Deep space mission control dashboard with 3D orbital trajectory simulation, real-time planetary sensor arrays, spacecraft sub-system telemetry, and communication link status.",
      accent: "#38BDF8",
      spec: "06 • DEEP TECH UX • 3D ORBIT TELEMETRY • MISSION CONTROL",
      challenge: "Aerospace telemetry was siloed in monochrome text logs, slowing anomaly triage during critical orbital insertion windows.",
      impact: "Designed real-time 3D orbital trajectory simulation, Sub-80ms Sync Target, and accelerated anomaly triage workflows.",
      img: "/images/ux/projects/CosmosX.png",
      uxProjectId: "cosmosx",
    },
    {
      id: "cureiq",
      title: "CureIQ Clinical Intelligence",
      desc: "AI-assisted clinical diagnostics and empathetic patient health portal. Features differential diagnosis summaries, longitudinal biomarker trendlines, and automated treatment protocols.",
      accent: "#06B6D4",
      spec: "07 • HEALTHCARE UX • AI DIAGNOSTICS • WCAG AA COMPLIANCE",
      challenge: "Clinicians face EHR documentation burnout while patients struggle to comprehend complex clinical lab results.",
      impact: "Clinical AI Concept • WCAG AA Compliance designed to reduce EHR documentation burnout through progressive disclosure and empathetic patient translations.",
      img: "/images/ux/projects/CureIQ.png",
      uxProjectId: "cureiq",
    },
    {
      id: "pathwise",
      title: "PathWise AI Career Elevation Roadmap",
      desc: "Adaptive career navigation and gamified skill mastery architecture featuring visual mountain elevation roadmaps, mentor critique drawers, and portfolio proof-of-work challenges.",
      accent: "#FF6B00",
      spec: "08 • AUTHENTIC 9-BOARD DECK • EDTECH UX • GAMIFIED ROADMAP",
      challenge: "Online courses suffer 88% drop-off because theoretical video playlists lack tangible milestone feedback.",
      impact: "9 verified master deck boards, gamified mountain progression framework, and structured portfolio milestone pathways.",
      img: "/images/ux/pathwise/boards/page1.png",
      uxProjectId: "pathwise",
    },
    {
      id: "designos",
      title: "DesignOS Knowledge Operating System",
      desc: "Interactive AI knowledge operating system featuring dynamic neural graph canvas, semantic telemetry, and cross-platform design tokens.",
      accent: "#D4AF37",
      spec: "09 • STANDALONE HTML DECK • AI KNOWLEDGE OS • NEURAL CANVAS",
      challenge: "Enterprise product teams waste 25% of working hours searching through fragmented documentation silos.",
      impact: "Cut context lookup times by 68%, 3.2x faster research synthesis, and 94.6% voluntary team adoption.",
      img: "/images/ux/projects/Ux projects overview.png",
      uxProjectId: "designos",
    },
  ];

  // Slide Deck Slides (Section 21)
  const pptSlides = [
    { title: "AI Integration in Corporate Workflows", sub: "Slide 1: Executive Summary", points: ["Leveraging custom LLM prompt architectures to automate research tasks", "Reducing creative collateral times by 40% using diffusion runs", "Aligning design system components directly to TypeScript repositories"] },
    { title: "Design Systems ROI Analysis", sub: "Slide 2: Strategic Impact", points: ["Reducing time-to-market for new screens from weeks to days", "Ensuring consistency across Web, Mobile, and Marketing touchpoints", "Reducing code debt using tokenized typography and spacing systems"] },
    { title: "Cinematic Storytelling & Brand Value", sub: "Slide 3: Video Showreels", points: ["Storyboarding visual timelines to boost customer retention", "Dynamic color grading matching core brand guidelines", "Integrating kinetic motion templates into web assets"] }
  ];

  // Projects Grid (Canonical Order 01-05 + Extended)
  const projects: ShowcaseProject[] = [
    // 01: DEEPASTRO (Flagship)
    { 
      num: "01",
      title: "DeepAstro AI Life Platform", 
      category: "uiux", 
      description: "Comprehensive AI life intelligence system featuring cosmic dashboard, Kundli charts, and mobile companion app.", 
      img: "/images/ux/deepastro/DeepAstro-page-01.png", 
      caseStudy: "Explore Case Study", 
      figmaUrl: "#work",
      uxProjectId: "deepastro",
      statsBadge: "AUTHENTIC ARTIFACT • 16 BOARDS",
      role: "Lead Product Designer · UX · UI · Systems",
      year: "2026",
      valueProposition: "Structured complex astrological mathematics into a lucid, modern AI cosmic workspace."
    },
    // 02: TRADEX (Second Flagship)
    { 
      num: "02",
      title: "TradeX Pro Financial Terminal", 
      category: "uiux", 
      description: "High-frequency financial terminal with dynamic smart-tiles, candlestick charts, and instant order execution.", 
      img: "/images/ux/tradex/case-study-preview.png", 
      caseStudy: "Explore Case Study", 
      figmaUrl: "#work",
      uxProjectId: "tradex",
      statsBadge: "AUTHENTIC ARTIFACT • 10 SCREENS",
      role: "Fintech UX · Design System · Data Viz",
      year: "2026",
      valueProposition: "High-frequency quantitative trading terminal with live order depth and modular tile workspaces."
    },
    // 03: SECUREX
    { 
      num: "03",
      title: "SecureX Zero-Trust Security", 
      category: "uiux", 
      description: "Zero-Trust enterprise cybersecurity dashboard with threat vector correlation and one-click quarantine.", 
      img: "/images/ux/projects/secureX.png", 
      caseStudy: "Explore Case Study", 
      figmaUrl: "#work",
      uxProjectId: "securex",
      statsBadge: "CASE STUDY • ZERO-TRUST",
      role: "Cybersecurity UX · SOC Dashboards · Tokens",
      year: "2026",
      valueProposition: "Zero-Trust attack path topology graphs cutting SecOps alert fatigue and accelerating containment."
    },
    // 04: FUTUREMIND
    { 
      num: "04",
      title: "FutureMind AI Career OS", 
      category: "uiux", 
      description: "AI-guided tech career roadmap with mountain elevation progress curves, AI Career Coach, and skill intelligence.", 
      img: "/images/ux/futuremind/overview-case-study.png", 
      caseStudy: "Explore Case Study", 
      figmaUrl: "#work",
      uxProjectId: "futuremind",
      statsBadge: "AUTHENTIC ARTIFACT • OVERVIEW",
      role: "EdTech UX · AI Guidance · Gamification",
      year: "2026",
      valueProposition: "Mountain elevation milestone roadmaps and AI Career Coach for focused technical progression."
    },
    // 05: PRESENTX
    { 
      num: "05",
      title: "PresentX AI Slide System", 
      category: "uiux", 
      description: "Intelligent presentation builder with dynamic canvas telemetry, design tokens, and automated layout engine.", 
      img: "/images/ux/projects/presentX.png", 
      caseStudy: "Explore Case Study", 
      figmaUrl: "#work",
      uxProjectId: "presentx",
      statsBadge: "Dynamic AI Canvas • Tokens",
      role: "Generative AI UX · Dynamic Canvas · Tokens",
      year: "2026",
      valueProposition: "Intelligent presentation builder transforming structured research into branded decks in minutes."
    },
    // 06: COSMOSX (Extended)
    { 
      num: "06",
      title: "CosmosX Orbit Mission Control", 
      category: "uiux", 
      description: "3D planetary trajectory visualizer and aerospace sensor telemetry operations dashboard.", 
      img: "/images/ux/projects/CosmosX.png", 
      caseStudy: "Explore Case Study", 
      figmaUrl: "#work",
      uxProjectId: "cosmosx",
      statsBadge: "Orbital Telemetry • Real-time Sync",
      role: "Deep Tech UX · 3D WebGL · Telemetry",
      year: "2026",
      valueProposition: "Interactive 3D orbital trajectory simulation and Sub-80ms Sync Target operations concept."
    },
    // 07: CUREIQ (Extended)
    { 
      num: "07",
      title: "CureIQ Clinical Intelligence", 
      category: "uiux", 
      description: "AI-powered clinical diagnostic hub with biomarker trendlines and empathetic patient care pathways.", 
      img: "/images/ux/projects/CureIQ.png", 
      caseStudy: "Explore Case Study", 
      figmaUrl: "#work",
      uxProjectId: "cureiq",
      statsBadge: "Clinical AI Concept • WCAG AA Compliance",
      role: "Healthcare UX · AI Diagnostics · WCAG AA",
      year: "2026",
      valueProposition: "Clinical AI Concept • WCAG AA Compliance designed to reduce physician documentation burden and clarify patient care pathways."
    },
    // 08: PATHWISE (Extended)
    { 
      num: "08",
      title: "PathWise Skill Roadmap", 
      category: "uiux", 
      description: "Gamified career elevation roadmap with verified portfolio challenges, 9 master deck boards, and senior mentorship reviews.", 
      img: "/images/ux/pathwise/boards/page1.png", 
      caseStudy: "Explore Case Study", 
      figmaUrl: "/case-studies/pathwise/index.html",
      uxProjectId: "pathwise",
      statsBadge: "9-Board Deck • Gamified",
      role: "Product Design · Gamified UX · Mentorship",
      year: "2026",
      valueProposition: "Gamified career roadmap with verified portfolio challenges and senior mentorship reviews."
    },
    // 09: DESIGNOS (AI Knowledge OS)
    { 
      num: "09",
      title: "DesignOS Knowledge OS", 
      category: "uiux", 
      description: "Interactive AI knowledge operating system featuring dynamic neural graph canvas, semantic telemetry, and cross-platform design tokens.", 
      img: "/images/ux/projects/Ux projects overview.png", 
      caseStudy: "Explore Interactive Deck", 
      figmaUrl: "/case-studies/designos/index.html",
      uxProjectId: "designos",
      statsBadge: "HTML Case Study • AI Engine",
      role: "Lead Product Designer & Systems Architect",
      year: "2026",
      valueProposition: "Interactive AI knowledge OS with neural canvas, design tokens, and real-time synthesis."
    },
    // 10: VS VERONIXX (Client Production Flagship)
    { 
      num: "10",
      title: "VS Veronixx Storefront & POS", 
      category: "uiux", 
      description: "Dual-engine commercial retail operating ecosystem: e-commerce storefront, offline-first desktop POS, automated GST thermal receipts, and Veronica AI concierge.", 
      img: "/images/clients/veronixx/veronixx.png", 
      caseStudy: "Explore Interactive Case Study", 
      figmaUrl: "/case-studies/veronixx/index.html",
      uxProjectId: "veronixx",
      statsBadge: "Client Flagship • Production POS & Web",
      role: "Lead Product Designer & Systems Architect",
      year: "2026",
      valueProposition: "Real-world client retail ecosystem uniting responsive web commerce, offline-first SQLite POS billing, and AI customer concierge."
    },
    // 11: Soul Journey Mobile
    { 
      num: "11",
      title: "Soul Journey Mobile Experience", 
      category: "mobile", 
      description: "Tactile mobile journey modal with atmospheric astral portal aesthetics and authentic Vedic chart calculations.", 
      img: "/images/ux/deepastro-soultrace-card.jpg", 
      caseStudy: "Explore Case Study", 
      figmaUrl: "#work",
      uxProjectId: "deepastro",
      statsBadge: "Mobile UX • Touch Targets",
      role: "Mobile App UX · Touch Micro-interactions",
      year: "2026",
      valueProposition: "Tactile modal journey with atmospheric astral portal aesthetics and authentic chart calculations."
    },
    // 12: EduTrack AI
    {
      num: "12",
      title: "EduTrack AI",
      category: "uiux",
      description: "Centralized education management and student-performance intelligence platform combining a keyboard-first Smart Marks Grid, 60-mark practical & 50-MCQ engines, and live Google/Excel sync.",
      img: "/images/ux/edutrack/dashboard.png",
      caseStudy: "Explore Case Study",
      figmaUrl: "#work",
      uxProjectId: "edutrack",
      statsBadge: "Implemented • 6 Courses • Desktop & Web",
      role: "Lead Product Designer & Full-Stack Engineer",
      year: "2026",
      valueProposition: "Unifies trainer marks entry, automated ExcelJS/Google Sheets sync, and multi-dimension skill diagnostics."
    },
    // 13: JobOS
    {
      num: "13",
      title: "JobOS",
      category: "uiux",
      description: "AI-first career and job application operating system uniting role tracking, tailored proof-of-work snapshots, and interview readiness.",
      img: "/images/ux/jobos/sketch-logo.png",
      caseStudy: "Explore Concept",
      figmaUrl: "#work",
      uxProjectId: "jobos",
      statsBadge: "Product Concept • Case Study Archive",
      role: "Product Designer & Identity Architect",
      year: "2025",
      valueProposition: "Streamlines fragmented job applications by connecting role briefs directly to versioned portfolio proof."
    },

    // Real Graphics Design Works from Desktop
    { 
      title: "Surreal Photo Manipulation", 
      category: "graphics", 
      description: "Atmospheric digital composite combining multi-source lighting, surreal environmental layers, and precision texture blending.", 
      img: "/images/graphics/photo manipulation.png", 
      caseStudy: "Inspect Artwork", 
      figmaUrl: "#photo-manipulation",
      statsBadge: "Matte Painting • Compositing",
      role: "Digital Matte Painting · Compositing",
      year: "2025"
    },
    { 
      title: "Imagination to Reality", 
      category: "graphics", 
      description: "High-concept conceptual artwork exploring surreal dreamscapes, spatial depth, and cinematic color illumination.", 
      img: "/images/graphics/imagination to reality.png", 
      caseStudy: "Inspect Artwork", 
      figmaUrl: "#photo-manipulation",
      statsBadge: "Creative Visual Art",
      role: "Art Direction · Conceptual Art",
      year: "2025"
    },
    { 
      title: "Cinematic Movie Poster", 
      category: "graphics", 
      description: "Theatrical movie poster design featuring tailored typography composition, dramatic character keying, and atmospheric embers.", 
      img: "/images/graphics/movie poster.png", 
      caseStudy: "Inspect Poster", 
      figmaUrl: "#movie-posters",
      statsBadge: "Theatrical Print • High Res",
      role: "Poster Design · Theatrical Keyart",
      year: "2025"
    },
    { 
      title: "Brand Identity & Guidelines", 
      category: "graphics", 
      description: "Comprehensive corporate brand kit including typography hierarchy, color palette definitions, and business stationery.", 
      img: "/images/graphics/branding.png", 
      caseStudy: "View Brand Kit", 
      figmaUrl: "#brand-identity",
      statsBadge: "Full Brand System",
      role: "Brand Identity · Guidelines",
      year: "2025"
    },
    { 
      title: "Modern Brand Identity Collaterals", 
      category: "graphics", 
      description: "Secondary brand extension showcasing packaging mockups, logo variations, and high-impact vector iconography.", 
      img: "/images/graphics/branding2.png", 
      caseStudy: "View Collateral", 
      figmaUrl: "#brand-identity",
      statsBadge: "Vector & Packaging",
      role: "Visual Design · Packaging Systems",
      year: "2025"
    },
    { 
      title: "Editorial Magazine Cover", 
      category: "graphics", 
      description: "Modern publication cover layout with bold editorial typography, structured column grids, and refined photo treatment.", 
      img: "/images/graphics/magazine book cover.png", 
      caseStudy: "View Cover", 
      figmaUrl: "/photoshop?cat=editorial",
      statsBadge: "Editorial Typography",
      role: "Editorial Design · Publication Layout",
      year: "2025"
    },
    { 
      title: "Social Media Campaign Creatives", 
      category: "graphics", 
      description: "High-converting social advertising pack crafted for Instagram, LinkedIn, and Facebook marketing campaigns.", 
      img: "/images/graphics/social creatives.png", 
      caseStudy: "View Campaign", 
      figmaUrl: "#social-media",
      statsBadge: "Ad Creatives • High CTR",
      role: "Social Media Design · Ad Creatives",
      year: "2025"
    },
    { 
      title: "Commercial Marketing Flyer", 
      category: "graphics", 
      description: "Print-ready promotional flyer featuring dynamic geometry, vibrant color blocking, and clear call-to-action flow.", 
      img: "/images/graphics/flyerdesign.png", 
      caseStudy: "View Flyer", 
      figmaUrl: "#brand-identity",
      statsBadge: "Print Ready • CMYK",
      role: "Graphic Design · Print Collateral",
      year: "2025"
    },
    { 
      title: "Luxury Event Invitation", 
      category: "graphics", 
      description: "Bespoke invitation card typography with gold foil accents, tactile minimalist border, and luxury layout aesthetics.", 
      img: "/images/graphics/invitation card.png", 
      caseStudy: "View Invitation", 
      figmaUrl: "#brand-identity",
      statsBadge: "Gold Foil Finish",
      role: "Graphic Design · Bespoke Stationery",
      year: "2025"
    },
    { 
      title: "Photoshop 21-Artwork Gallery", 
      category: "graphics", 
      description: "Interactive showcase of 21 custom Photoshop art manipulations, composites, and digital retouching works.", 
      img: "/photoshop/page1.png", 
      caseStudy: "Explore 21 Artworks", 
      figmaUrl: "/photoshop",
      statsBadge: "21 Artworks • Digital Matte",
      role: "Visual Design · Digital Art Vault",
      year: "2025"
    },

    // Video Showreel & Commercials
    { 
      title: "Portfolio Showreel 4K", 
      category: "video", 
      description: "Flagship master showreel compiling dynamic pacing edits, multi-track audio synchronization, visual transitions, 3D space tracking, and cinema-grade color grading.", 
      img: "/images/portfolio_showreel_thumbnail.png", 
      caseStudy: "Launch Showreel", 
      figmaUrl: "#work",
      statsBadge: "4K Master • Speed Ramping",
      videoUrl: "/videos/portfolio_showreel.mp4",
      tags: ["Premiere Pro", "After Effects", "Color Grading", "Sound Design"],
      role: "Video Editing · Motion Graphics",
      year: "2026"
    },
    { 
      title: "Brand Showreel 4K", 
      category: "video", 
      description: "High-concept futuristic brand commercial for PRASOLAR featuring autonomous electric vehicle tracking, clean energy smart-grid telemetry graphics, dynamic camera sweeps, and cinema-grade color science.", 
      img: "/images/brand_showreel_thumbnail.png", 
      caseStudy: "Launch Showreel", 
      figmaUrl: "#work",
      statsBadge: "4K Brand Film • 3D VFX",
      videoUrl: "/videos/brand_showreel.mp4",
      tags: ["Premiere Pro", "After Effects", "3D Camera Tracking", "Sound Design"],
      role: "Cinematic Direction · Motion VFX",
      year: "2026"
    },
    { 
      title: "Travel Showreel 4K", 
      category: "video", 
      description: "High-impact cinematic travel showreel featuring atmospheric color grading, speed ramping, rhythmic match cuts, drone footage stabilization, and spatial acoustic design.", 
      img: "/images/travel_showreel_thumbnail.png", 
      caseStudy: "Launch Showreel", 
      figmaUrl: "#work",
      statsBadge: "4K Cinema • Speed Ramping",
      videoUrl: "/videos/travel_showreel.mp4",
      tags: ["Premiere Pro", "DaVinci Resolve", "Drone Stabilization", "Atmospheric LUTs"],
      role: "Cinematography · Color Grading",
      year: "2026"
    },
    { 
      title: "Witch — 4K Movie Trailer", 
      category: "video", 
      description: "Atmospheric dark fantasy cinematic teaser featuring suspense-driven rhythm cuts, high-impact sound design, dramatic color grading, and Hollywood-grade title motion sequence.", 
      img: "/images/witch_trailer_thumbnail.png", 
      caseStudy: "Launch Trailer", 
      figmaUrl: "#work", 
      statsBadge: "4K Dark Fantasy • Sound Design", 
      videoUrl: "/videos/witch_trailer.mp4", 
      tags: ["Premiere Pro", "After Effects", "VFX Compositing", "Spatial Audio"], 
      role: "Trailer Direction · Sound Design", 
      year: "2026" 
    },
    { 
      title: "Avatar: Rise of the Dragon — 4K Movie Trailer", 
      category: "video", 
      description: "Epic sci-fi action movie trailer mashup featuring cinematic 3D CGI compositing, volumetric Pandora atmosphere, dynamic helicopter tracking, Dragon creature animation, and Hollywood sound design.", 
      img: "/images/avatar_trailer_thumbnail.png", 
      caseStudy: "Launch Trailer", 
      figmaUrl: "#work", 
      statsBadge: "Sci-Fi 4K • Hollywood Trailer", 
      videoUrl: "/videos/avatar_trailer.mp4", 
      tags: ["Premiere Pro", "After Effects", "VFX Compositing", "Spatial Audio", "DaVinci Resolve"], 
      role: "VFX Compositor · Trailer Editor", 
      year: "2026" 
    },
    { 
      title: "VFX & CGI Showreel 4K", 
      category: "video", 
      description: "Comprehensive visual effects showreel detailing 3D camera tracking, green screen keying, particle simulations, atmospheric lighting, and digital matte painting composites.", 
      img: "/images/vfx_showreel_thumbnail.png", 
      caseStudy: "Launch VFX Reel", 
      figmaUrl: "#work", 
      statsBadge: "4K VFX • Compositing Breakdown", 
      videoUrl: "/videos/vfx_showreel.mp4", 
      tags: ["After Effects", "Photoshop", "CGI Tracking", "Matte Painting"], 
      role: "VFX Compositing · 3D Tracking", 
      year: "2026" 
    },
    { 
      title: "Commercial Video Showreel", 
      category: "video", 
      description: "High-energy commercial advertisement compilation featuring rhythmic 140 BPM pacing, custom glitch alpha transitions, kinetic typography, and sub-bass sound design.", 
      img: "/images/video_showreel_thumbnail.png", 
      caseStudy: "Launch Commercial Reel", 
      figmaUrl: "#work", 
      statsBadge: "Commercial • Kinetic Motion", 
      videoUrl: "/videos/video-showreel.mp4", 
      tags: ["Premiere Pro", "After Effects", "Soundly", "DaVinci Resolve"], 
      role: "Commercial Editing · Sound Design", 
      year: "2026" 
    },
    { 
      title: "Motion Graphics & Brand Showreel", 
      category: "video", 
      description: "Multi-disciplinary graphic design and branding showreel featuring vector icon animation, corporate visual systems, dynamic packaging, and kinetic brand collateral.", 
      img: "/images/graphics_showreel_thumbnail.jpg", 
      caseStudy: "Launch Motion Reel", 
      figmaUrl: "#work", 
      statsBadge: "Brand Identity • 4K Motion", 
      videoUrl: "/videos/graphics_showreel.mp4", 
      tags: ["Illustrator", "Photoshop", "After Effects", "Cinema 4D"], 
      role: "Motion Design · Brand Identity", 
      year: "2026" 
    },
    { 
      title: "Veronixx Web & POS Platform Preview", 
      category: "video", 
      description: "Full production platform walkthrough showcasing real-time inventory, offline POS billing, and automated GST receipt printing.", 
      img: "/images/clients/veronixx/veronixx.png", 
      caseStudy: "Watch App Preview", 
      figmaUrl: "/case-studies/veronixx/index.html",
      uxProjectId: "veronixx",
      statsBadge: "Full App Preview • Production",
      videoUrl: "/videos/veronixx-app-preview.mp4",
      tags: ["Next.js", "Client App", "POS Billing", "Production"],
      role: "Product Walkthrough · Screen Capture",
      year: "2025"
    },
    { 
      title: "Veronixx Grand Opening // Commercial Launch Video", 
      category: "video", 
      description: "Dynamic promotional launch video celebrating the grand opening of Veronixx retail store and digital commerce platform with energetic cuts and typography motion.", 
      img: "/images/veronixx_grand_opening.png", 
      caseStudy: "Watch Commercial", 
      figmaUrl: "/case-studies/veronixx/index.html",
      uxProjectId: "veronixx",
      statsBadge: "Commercial Launch • Retail Client",
      videoUrl: "/videos/veronixx_grand_opening.mp4",
      tags: ["Premiere Pro", "After Effects", "Color Grading", "Commercial"],
      role: "Commercial Director · Video Editor",
      year: "2026"
    },
    { 
      title: "Executive Master Deck (26 Pages)", 
      category: "ppt", 
      description: "Complete 26-page widescreen (16:9) presentation deck designed in Canva and exported in high-res PDF. Covers DeepAstro, TradeX, FutureMind, and Figma Lab.", 
      img: "/canva-deck/slide-01.png", 
      caseStudy: "Explore 26 Slides", 
      figmaUrl: "#canva-deck",
      statsBadge: "CANVA DECK • 26 PAGES",
      role: "Presentation Design · Canva Master",
      year: "2026"
    }
  ];

  const handleNextCinema = () => {
    setActiveCinemaIdx((prev) => (prev + 1) % featuredProjects.length);
  };

  const handlePrevCinema = () => {
    setActiveCinemaIdx((prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length);
  };

  const handleOpenCaseStudy = (
    uxId?: string,
    tab: "overview" | "deck" | "walkthrough" | "research" | "architecture" | "flows" | "system" | "gallery" | "decisions" | "impact" = "overview"
  ) => {
    if (!uxId) return;
    const match = uxProjectsList.find((p) => p.id === uxId);
    if (match) {
      setInitialModalTab(tab);
      setSelectedUXProject(match);
      if (typeof window !== "undefined") {
        const url = new URL(window.location.href);
        url.searchParams.set("project", uxId);
        window.history.pushState(null, "", url.toString());
      }
    }
  };

  const handleCloseCaseStudy = () => {
    setSelectedUXProject(null);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.delete("project");
      window.history.pushState(null, "", url.pathname + (url.search ? url.search : ""));
    }
  };

  const handleSelectUXProject = (proj: UXProject) => {
    setSelectedUXProject(proj);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("project", proj.id);
      window.history.pushState(null, "", url.toString());
    }
  };

  // Advanced Filtering and Sorting Engine (Phase 8)
  const filteredProjects = projects
    .filter((p) => {
      // 1. Category filter
      if (activeFilter !== "all" && p.category !== activeFilter) {
        return false;
      }
      // 2. Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = p.title.toLowerCase().includes(q);
        const matchesDesc = p.description.toLowerCase().includes(q);
        const matchesVal = (p.valueProposition || "").toLowerCase().includes(q);
        const matchesRole = (p.role || "").toLowerCase().includes(q);
        const matchesYear = (p.year || "").toLowerCase().includes(q);
        const matchesTags = p.tags ? p.tags.some((t) => t.toLowerCase().includes(q)) : false;
        if (!matchesTitle && !matchesDesc && !matchesVal && !matchesRole && !matchesTags && !matchesYear) {
          return false;
        }
      }
      return true;
    })
    .sort((a, b) => {
      if (sortOption === "recent") {
        const yearA = parseInt(a.year || "2025", 10);
        const yearB = parseInt(b.year || "2025", 10);
        return yearB - yearA;
      }
      if (sortOption === "complexity") {
        const getWeight = (item: ShowcaseProject) => {
          let score = 0;
          if (item.uxProjectId === "deepastro") score += 100;
          else if (item.uxProjectId === "tradex") score += 90;
          else if (item.uxProjectId === "securex") score += 80;
          else if (item.uxProjectId === "futuremind") score += 70;
          else if (item.uxProjectId === "presentx") score += 60;
          else if (item.uxProjectId) score += 40;
          if (item.statsBadge?.includes("16") || item.statsBadge?.includes("26")) score += 20;
          if (item.videoUrl) score += 15;
          return score;
        };
        return getWeight(b) - getWeight(a);
      }
      return 0; // curated order
    });


  const getShowcaseMeta = (p: ShowcaseProject) => {
    const isPortraitOrContain = p.img.includes("witch.png") || p.img.includes("page1.png");
    const categoryLabel =
      p.category === "graphics" ? "VISUAL & BRAND" :
      p.category === "video" ? "MOTION & FILM" :
      p.category === "ppt" ? "EXECUTIVE DECK" :
      p.category === "mobile" ? "MOBILE APP" : "PRODUCT & UX";

    const lowerTitle = p.title.toLowerCase();
    const cinemaBadge =
      lowerTitle.includes("witch") ? "4K TEASER" :
      lowerTitle.includes("vfx") ? "4K VFX REEL" :
      lowerTitle.includes("commercial") ? "COMMERCIAL REEL" :
      lowerTitle.includes("graphics") ? "MOTION GRAPHICS" :
      lowerTitle.includes("brand") ? "4K BRAND FILM" :
      lowerTitle.includes("travel") ? "4K CINEMA" :
      lowerTitle.includes("veronixx") ? "PRODUCTION APP" : "4K MASTER";

    const videoCta =
      lowerTitle.includes("witch") || lowerTitle.includes("trailer") ? "PLAY 4K TRAILER →" :
      lowerTitle.includes("vfx") ? "PLAY VFX REEL →" :
      lowerTitle.includes("commercial") ? "PLAY COMMERCIAL REEL →" :
      lowerTitle.includes("graphics") ? "PLAY MOTION REEL →" :
      lowerTitle.includes("brand") ? "PLAY BRAND FILM →" :
      lowerTitle.includes("travel") ? "PLAY TRAVEL FILM →" :
      lowerTitle.includes("veronixx") ? "WATCH APP WALKTHROUGH →" :
      lowerTitle.includes("showreel") ? "PLAY MASTER SHOWREEL →" : "WATCH VIDEO →";

    return { isPortraitOrContain, categoryLabel, cinemaBadge, videoCta };
  };

  const openShowcaseVideo = (p: ShowcaseProject) => {
    const lowerTitle = p.title.toLowerCase();
    if (lowerTitle.includes("witch") || lowerTitle.includes("trailer")) {
      setSelectedShowreelId("witch-trailer");
      setShowreelModalOpen(true);
    } else if (lowerTitle.includes("vfx")) {
      setSelectedShowreelId("vfx-showreel");
      setShowreelModalOpen(true);
    } else if (lowerTitle.includes("commercial") || (lowerTitle.includes("video") && lowerTitle.includes("showreel"))) {
      setSelectedShowreelId("video-showreel");
      setShowreelModalOpen(true);
    } else if (lowerTitle.includes("graphics")) {
      setSelectedShowreelId("graphics-showreel");
      setShowreelModalOpen(true);
    } else if (lowerTitle.includes("brand")) {
      setSelectedShowreelId("brand-showreel");
      setShowreelModalOpen(true);
    } else if (lowerTitle.includes("travel")) {
      setSelectedShowreelId("travel-showreel");
      setShowreelModalOpen(true);
    } else if (lowerTitle.includes("portfolio")) {
      setSelectedShowreelId("portfolio-showreel");
      setShowreelModalOpen(true);
    } else if (p.videoUrl) {
      setSelectedVideoProject(p);
    }
  };

  const handleOpenShowcaseProject = (p: ShowcaseProject) => {
    if (p.category === "video") {
      openShowcaseVideo(p);
    } else if (p.uxProjectId) {
      handleOpenCaseStudy(p.uxProjectId);
    } else if (p.figmaUrl.startsWith("#")) {
      const targetId = p.figmaUrl.replace("#", "");
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.history.pushState(null, "", p.figmaUrl);
      }
    } else if (p.figmaUrl.startsWith("/")) {
      if (p.figmaUrl.endsWith(".html")) {
        window.location.assign(p.figmaUrl);
      } else {
        router.push(p.figmaUrl);
      }
    }
  };

  const renderShowcaseSlideCard = (p: ShowcaseProject, isActive: boolean) => {
    const { isPortraitOrContain, categoryLabel, cinemaBadge, videoCta } = getShowcaseMeta(p);
    const ctaText =
      p.category === "video"
        ? videoCta
        : p.uxProjectId
          ? "VIEW CASE STUDY →"
          : p.category === "graphics"
            ? "VIEW GALLERY →"
            : p.category === "ppt"
              ? "EXPLORE DECK →"
              : "EXPLORE PROJECT →";

    return (
      <StarLightningCard
        accent="cyan"
        activeFlash={isActive}
        className="h-full rounded-2xl"
      >
        <article className="group relative h-full rounded-2xl overflow-hidden bg-white dark:bg-[#0D111A] border border-gray-200/90 dark:border-[#222A38] hover:border-[#003882]/70 dark:hover:border-[#00E5FF]/60 shadow-lg flex flex-col focus-within:ring-2 focus-within:ring-[#00E5FF]">
          <div className="relative aspect-[16/10] w-full bg-[#070B14] overflow-hidden">
            {isPortraitOrContain ? (
              <>
                <div
                  className="absolute inset-0 bg-cover bg-center blur-md opacity-25 scale-110 pointer-events-none"
                  style={{ backgroundImage: `url(${p.img})` }}
                />
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  className="object-contain z-10 p-1.5 transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 85vw, 480px"
                />
              </>
            ) : (
              <Image
                src={p.img}
                alt={p.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 85vw, 480px"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent z-10 pointer-events-none" />

            <div className="absolute top-3 inset-x-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
              <span className="shrink-0 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold text-cyan-300 uppercase">
                {p.num ? `${p.num} • ` : ""}{categoryLabel}
              </span>
              {p.statsBadge && (
                <span className="min-w-0 truncate px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-[10px] font-mono font-semibold text-[#F5BA42] uppercase">
                  {p.category === "video" ? cinemaBadge : p.statsBadge}
                </span>
              )}
            </div>

            {p.category === "video" && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                <div className="w-12 h-12 rounded-full bg-black/65 border border-white/25 text-[#F5BA42] backdrop-blur-md flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.8)] group-hover:scale-110 group-hover:border-[#00E5FF] group-hover:text-[#00E5FF] transition-all duration-300">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>
              </div>
            )}
          </div>

          <div className="p-5 flex-grow flex flex-col justify-between space-y-3">
            <div>
              <h4 className="font-bold text-lg text-[#111318] dark:text-white tracking-tight mb-1.5 group-hover:text-[#003882] dark:group-hover:text-[#00E5FF] transition-colors leading-snug line-clamp-1">
                <button
                  type="button"
                  onClick={() => handleOpenShowcaseProject(p)}
                  aria-label={`Open ${p.title}`}
                  className="text-left after:absolute after:inset-0 after:z-10 cursor-pointer focus:outline-none"
                >
                  {p.title}
                </button>
              </h4>
              <p className="text-xs text-[#4B5563] dark:text-[#94A3B8] leading-relaxed line-clamp-2">
                {p.valueProposition || p.description}
              </p>
            </div>

            <div className="pt-3 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-[11px] font-mono font-bold text-[#003882] dark:text-[#00E5FF] uppercase">
              <span className="truncate pr-2 text-[#667085] dark:text-gray-400 font-normal">
                {p.year || "2026"}
              </span>
              <span className="shrink-0">{ctaText}</span>
            </div>
          </div>
        </article>
      </StarLightningCard>
    );
  };

  return (
    <section id="work" className="relative py-24 bg-[#FAFAF7] dark:bg-[#090A0E] text-[#111318] dark:text-white transition-colors duration-250 overflow-x-clip">
      <div className="absolute top-[10%] left-[-10%] w-[350px] h-[350px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-visible">
        
        {/* SECTION 15: SELECTED WORK (Master Prompt 12) */}
        <div className="mb-24">
          <div className="flex flex-col items-center text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.4em] text-[#B8941F] dark:text-gold-light">Flagship Products &amp; Systems</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mt-2 text-[#111318] dark:text-white">
              SELECTED <span className="text-gradient-gold">WORK</span>
            </h2>
            <div className="w-16 h-[2px] bg-[#D4AF37] mt-4 shadow-[0_0_8px_#D4A017]" />
            <p className="text-[#374151] dark:text-[#D1D5DB] mt-4 max-w-2xl text-xs sm:text-sm md:text-base leading-relaxed font-medium">
              A selection of products, systems and experiences designed across AI, UX, product and visual design.
            </p>
          </div>

          {/* Cinematic Slider Display */}
          <div className="relative border-[1.5px] border-[#D4AF37] dark:border-[#D4AF37]/50 rounded-2xl bg-white dark:bg-[#0F1118] text-[#111318] dark:text-white p-6 sm:p-8 md:p-10 shadow-lg dark:shadow-2xl overflow-hidden min-h-[420px]">
            {/* Corner glowing line */}
            <div 
              className="absolute top-0 left-0 w-full h-[2px] transition-all duration-500"
              style={{ backgroundColor: featuredProjects[activeCinemaIdx].accent }}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Content Panel (7 cols) */}
              <div className="lg:col-span-7 space-y-4">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#B8941F] dark:text-[#F5BA42] block">
                  {featuredProjects[activeCinemaIdx].spec}
                </span>
                
                <h3 className="text-2xl sm:text-3xl font-black text-[#111318] dark:text-white uppercase tracking-wider">
                  {featuredProjects[activeCinemaIdx].title}
                </h3>
                
                <p className="text-xs sm:text-sm text-[#4B5563] dark:text-slate-300 leading-relaxed">
                  {featuredProjects[activeCinemaIdx].desc}
                </p>

                {/* Specs / Challenge & Impact */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-black/10 dark:border-white/10 pt-4 text-xs">
                  <div>
                    <span className="text-[9px] uppercase font-mono font-bold text-[#B8941F] dark:text-slate-400 block mb-1">Challenge</span>
                    <p className="text-[#374151] dark:text-slate-300 leading-relaxed">{featuredProjects[activeCinemaIdx].challenge}</p>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-mono font-bold text-[#B8941F] dark:text-slate-400 block mb-1">Impact</span>
                    <p className="text-[#374151] dark:text-slate-300 leading-relaxed">{featuredProjects[activeCinemaIdx].impact}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-4">
                  <button 
                    onClick={() => handleOpenCaseStudy(featuredProjects[activeCinemaIdx].uxProjectId)}
                    className="btn-primary"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Read Complete Case Study</span>
                  </button>
                  {(() => {
                    const currentId = featuredProjects[activeCinemaIdx].uxProjectId;
                    const uxProj = uxProjectsList.find(u => u.id === currentId);
                    if (uxProj?.htmlCaseStudyUrl) {
                      return (
                        <button
                          onClick={() => {
                            setInAppViewerState({
                              isOpen: true,
                              url: uxProj.htmlCaseStudyUrl!,
                              title: uxProj.title,
                              subtitle: uxProj.subtitle
                            });
                          }}
                          className="px-4 py-2.5 rounded-lg border border-cyan-400 bg-cyan-500/20 hover:bg-cyan-500 hover:text-black text-cyan-300 text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] cursor-pointer"
                          title="Open interactive case study deck directly inside app"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Interactive HTML Deck</span>
                        </button>
                      );
                    }
                    if (uxProj?.pdfUrl) {
                      return (
                        <a
                          href={uxProj.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2.5 rounded-lg border border-amber-400 bg-amber-500/20 hover:bg-amber-500 hover:text-black text-amber-300 text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-[0_0_15px_rgba(245,158,11,0.25)] cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Verified PDF Case Study</span>
                        </a>
                      );
                    }
                    return null;
                  })()}
                  {featuredProjects[activeCinemaIdx].id === "deepastro" && (
                    <button 
                      onClick={() => handleOpenCaseStudy("deepastro", "deck")}
                      className="px-4 py-2.5 rounded-lg border border-[#D4AF37] bg-[#D4AF37]/15 hover:bg-[#D4AF37] hover:text-black text-[#D4AF37] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>View 10-Slide Deck</span>
                    </button>
                  )}
                  <a 
                    href="#canva-deck"
                    className="px-4 py-2.5 rounded-lg border border-[#6366F1]/50 bg-[#6366F1]/15 hover:bg-[#6366F1] hover:text-white text-[#818CF8] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Executive 26-Page Deck</span>
                  </a>
                  <a 
                    href="#figma-lab"
                    className="btn-secondary"
                  >
                    <span>Inspect Figma Lab</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Graphic Mockup Panel (5 cols) with Real Image */}
              <div className="lg:col-span-5 flex justify-center items-center">
                <div 
                  onClick={() => handleOpenCaseStudy(featuredProjects[activeCinemaIdx].uxProjectId)}
                  className="w-full aspect-[16/10] rounded-xl border-[1.5px] relative overflow-hidden transition-all duration-500 group cursor-pointer shadow-2xl border-[#D4AF37]/60 hover:border-[#F5BA42]"
                >
                  <Image
                    src={featuredProjects[activeCinemaIdx].img}
                    alt={featuredProjects[activeCinemaIdx].title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity" />
                  
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                    <span className="font-bold truncate text-[11px] uppercase tracking-wider text-[#F5BA42]">
                      {featuredProjects[activeCinemaIdx].title}
                    </span>
                    <span className="px-2.5 py-0.5 rounded bg-black/80 backdrop-blur-md text-[10px] font-mono border border-[#D4AF37]/40 text-[#F5BA42]">
                      Click to Open
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Slider Navigation arrows */}
            <div className="absolute bottom-4 right-4 flex space-x-2">
              <button 
                onClick={handlePrevCinema}
                className="p-2 border border-[#D4AF37]/40 hover:border-[#F5BA42] hover:text-[#F5BA42] rounded-lg text-gray-300 cursor-pointer bg-black/70 transition-colors"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button 
                onClick={handleNextCinema}
                className="p-2 border border-[#D4AF37]/40 hover:border-[#F5BA42] hover:text-[#F5BA42] rounded-lg text-gray-300 cursor-pointer bg-black/70 transition-colors"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* SECTION 16: PROJECT FILTER SYSTEM & MASONRY */}
        <div className="mb-24 overflow-visible">
          <div className="flex flex-col items-center text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.4em] text-[#B8941F] dark:text-gold-light">Instant Filter Vector</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mt-2 text-[#111318] dark:text-white">
              PROJECTS <span className="text-gradient-gold">SHOWCASE</span>
            </h2>
            <div className="w-16 h-[2px] bg-[#D4AF37] mt-4 shadow-[0_0_8px_#D4A017]" />
            <p className="text-[#4B5563] dark:text-[#D1D5DB] mt-4 max-w-xl text-xs sm:text-sm md:text-base leading-relaxed">
              Explore Prashant&apos;s work across UI/UX, mobile apps, video editing, presentations, and AI workflows.
            </p>
          </div>

          {/* Category Filter Pills & Search / Sort Tooling (Phase 8 Discovery Engine) */}
          <div className="mb-8 space-y-4">
            {/* Category tabs */}
            <div className="flex flex-wrap justify-center gap-2 border-b border-gray-200 dark:border-[#2A3441] pb-4">
              {[
                { id: "all", label: "All Works" },
                { id: "uiux", label: "Product & UX" },
                { id: "mobile", label: "Mobile Apps" },
                { id: "graphics", label: "Graphics & Brand" },
                { id: "video", label: "Motion & Film" },
                { id: "ppt", label: "Executive Decks" }
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`px-4 py-2 rounded-xl text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    activeFilter === cat.id 
                      ? "bg-[#003882] text-white dark:bg-[#00E5FF] dark:text-[#06070A] font-extrabold shadow-md scale-105" 
                      : "bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] text-[#1E293B] dark:text-[#CBD5E1] hover:border-[#003882] dark:hover:border-[#00E5FF] hover:text-[#003882] dark:hover:text-[#F8FAFC]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search Input, Sort Selector & Filter Info */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 max-w-4xl mx-auto px-2">
              {/* Search input with clear button */}
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects, tools, keywords..."
                  className="w-full pl-9 pr-8 py-2 rounded-xl text-xs bg-white dark:bg-[#131824] border border-gray-200 dark:border-[#2A3441] text-[#111318] dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-[#003882] dark:focus:border-[#00E5FF] transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-white p-0.5"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Sort Selector & Active Tag Indicator */}
              <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
                <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                  <ArrowUpDown className="w-3.5 h-3.5 text-gold" />
                  <span className="hidden md:inline font-mono text-[11px] uppercase">Sort:</span>
                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value as any)}
                    className="bg-white dark:bg-[#131824] border border-gray-200 dark:border-[#2A3441] text-[#111318] dark:text-white text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-[#003882] dark:focus:border-[#00E5FF] cursor-pointer"
                  >
                    <option value="curated">Curated Order</option>
                    <option value="recent">Recent First (2026)</option>
                    <option value="complexity">Highest Complexity</option>
                  </select>
                </div>

                <span className="text-[11px] font-mono text-gray-500 dark:text-gray-400 px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10">
                  {filteredProjects.length} {filteredProjects.length === 1 ? "work" : "works"}
                </span>

                {(activeFilter !== "all" || searchQuery.trim() !== "" || sortOption !== "curated") && (
                  <button
                    onClick={() => {
                      setActiveFilter("all");
                      setSearchQuery("");
                      setSortOption("curated");
                    }}
                    className="flex items-center gap-1 text-[11px] font-mono text-gold hover:text-gold-light px-2.5 py-1 rounded-lg border border-gold/30 hover:border-gold bg-gold/10 transition-colors"
                    title="Reset all filters"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Featured Case Studies 3D Coverflow Swiper */}
          {filteredProjects.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center justify-between gap-2 mb-4 px-1">
                <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF]">
                  Featured Case Studies • 3D Coverflow
                </span>
                <span className="text-[11px] font-mono text-gray-500 dark:text-gray-400">
                  Showing {Math.min(filteredProjects.length, 12)} of {filteredProjects.length}
                </span>
              </div>
              <CinematicSwiper
                key={`${activeFilter}-${sortOption}-${filteredProjects.length}-${filteredProjects[0]?.title ?? "empty"}`}
                items={filteredProjects.slice(0, 16)}
                keyExtractor={(p) => p.title}
                variant="coverflow"
                ariaLabel="UI/UX Case Studies 3D Carousel"
                renderSlide={(p, _idx, isActive) => renderShowcaseSlideCard(p, isActive)}
              />
            </div>
          )}

          {/* Filtered Grid Display (Master Prompt 13 Card System) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 overflow-visible py-4">
            {filteredProjects.map((p, idx) => {
              const { isPortraitOrContain, categoryLabel, cinemaBadge, videoCta } = getShowcaseMeta(p);

              return (
                <FlyInCard key={p.title} index={idx} className="h-full">
                  <StarLightningCard accent="cyan" className="h-full rounded-2xl">
                    <div className="group relative h-full p-6 rounded-2xl transition-all duration-300 ease-out flex flex-col justify-between bg-white dark:bg-[#0D111A] border border-gray-200/90 dark:border-[#222A38] hover:border-[#003882]/70 dark:hover:border-[#00E5FF]/60 shadow-sm hover:shadow-xl dark:shadow-[0_4px_20px_rgba(0,0,0,0.5)] dark:hover:shadow-[0_12px_36px_rgba(0,229,255,0.08)] overflow-hidden">
                      {/* Top delicate gradient highlight on hover */}
                      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#003882]/40 dark:via-[#00E5FF]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                      <div>
                        {/* Top Metadata Row: Number & Category & Badge */}
                        <div className="flex items-center justify-between mb-3 text-[10px] font-mono">
                          <div className="flex items-center space-x-2">
                            {p.num && (
                              <span className="w-6 h-6 rounded-md bg-[#003882]/10 dark:bg-[#00E5FF]/10 border border-[#003882]/30 dark:border-[#00E5FF]/30 text-[#003882] dark:text-[#00E5FF] font-black flex items-center justify-center">
                                {p.num}
                              </span>
                            )}
                            <span className="text-[#003882] dark:text-[#00E5FF] uppercase tracking-wider font-bold">
                              {categoryLabel}
                            </span>
                          </div>
                          {p.statsBadge && (
                            <span className="px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-[9px] font-mono text-[#667085] dark:text-[#CBD5E1] font-semibold whitespace-nowrap">
                              {p.statsBadge}
                            </span>
                          )}
                        </div>

                        {/* Project Name */}
                        <h4 className="font-bold text-lg text-[#111318] dark:text-white tracking-tight mb-2 group-hover:text-[#003882] dark:group-hover:text-[#00E5FF] transition-colors leading-snug line-clamp-1">
                          {p.title}
                        </h4>

                        {/* One-Line Problem / Value */}
                        <p className="text-xs text-[#4B5563] dark:text-[#94A3B8] leading-relaxed mb-4 line-clamp-2 min-h-[2.5rem]">
                          {p.valueProposition || p.description}
                        </p>

                        {/* Visual Image Box (16:10 preview ratio with smart containment) */}
                        <button
                          type="button"
                          onClick={() => handleOpenShowcaseProject(p)}
                          aria-label={`Open ${p.title}`}
                          className="w-full aspect-[16/10] rounded-xl bg-[#070B14] border border-gray-200/80 dark:border-white/10 flex items-center justify-center mb-4 relative z-30 overflow-hidden group cursor-pointer shadow-inner text-left"
                        >
                          {isPortraitOrContain ? (
                            <>
                              <div
                                className="absolute inset-0 bg-cover bg-center blur-md opacity-25 scale-110 pointer-events-none"
                                style={{ backgroundImage: `url(${p.img})` }}
                              />
                              <Image
                                src={p.img}
                                alt={p.title}
                                fill
                                className="object-contain z-10 p-1.5 transition-transform duration-500 group-hover:scale-105"
                                sizes="(max-width: 768px) 100vw, 33vw"
                              />
                            </>
                          ) : (
                            <Image
                              src={p.img}
                              alt={p.title}
                              fill
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                              sizes="(max-width: 768px) 100vw, 33vw"
                            />
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity z-10 pointer-events-none" />

                          {/* Cinema Badge Overlay for Video Items */}
                          {p.category === "video" && (
                            <>
                              <div className="absolute top-2.5 left-2.5 z-20 flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-[9px] font-mono font-bold text-[#F5BA42] shadow-sm pointer-events-none">
                                <Film className="w-2.5 h-2.5 text-[#F5BA42]" />
                                <span>{cinemaBadge}</span>
                              </div>
                              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                                <div className="w-12 h-12 rounded-full bg-black/65 border border-white/25 text-[#F5BA42] backdrop-blur-md flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.8)] group-hover:scale-110 group-hover:border-[#00E5FF] group-hover:text-[#00E5FF] group-hover:shadow-[0_0_25px_rgba(0,229,255,0.4)] transition-all duration-300">
                                  <Play className="w-5 h-5 fill-current ml-0.5" />
                                </div>
                              </div>
                            </>
                          )}
                        </button>

                        {/* Role & Year Specification */}
                        <div className="text-[10px] font-mono text-[#667085] dark:text-gray-400 mb-3 flex items-center justify-between border-t border-black/5 dark:border-white/5 pt-2.5">
                          <span className="truncate pr-2">{p.role || (p.category === "graphics" ? "Visual Design · Art Direction" : p.category === "video" ? "Motion Design · Video Editing" : p.category === "ppt" ? "Presentation Design · Decks" : "Product Design · UX · UI")}</span>
                          <span className="shrink-0 font-bold text-[#003882] dark:text-[#00E5FF]">{p.year || "2026"}</span>
                        </div>
                      </div>

                      {/* CTA Button */}
                      <div className="relative z-30 border-t border-black/10 dark:border-white/10 pt-4">
                        {p.category === "video" ? (
                          <button
                            type="button"
                            onClick={() => openShowcaseVideo(p)}
                            className="w-full py-2.5 rounded-lg border border-[#003882]/30 dark:border-[#00E5FF]/30 bg-[#003882]/5 dark:bg-[#00E5FF]/10 hover:bg-[#003882] dark:hover:bg-[#00E5FF] text-[#003882] dark:text-[#00E5FF] hover:text-white dark:hover:text-black flex items-center justify-center space-x-2 text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            <span>{videoCta}</span>
                          </button>
                        ) : p.uxProjectId ? (
                          <div className="space-y-1.5">
                            <button
                              type="button"
                              onClick={() => handleOpenCaseStudy(p.uxProjectId)}
                              className="w-full py-2.5 rounded-lg border border-[#003882]/30 dark:border-[#00E5FF]/30 bg-[#003882]/5 dark:bg-[#00E5FF]/10 hover:bg-[#003882] dark:hover:bg-[#00E5FF] text-[#003882] dark:text-[#00E5FF] hover:text-white dark:hover:text-black flex items-center justify-center space-x-2 text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>VIEW CASE STUDY →</span>
                            </button>
                            {(() => {
                              const uxProj = uxProjectsList.find(u => u.id === p.uxProjectId);
                              if (!uxProj) return null;
                              if (!uxProj.htmlCaseStudyUrl && !uxProj.pdfUrl) return null;
                              return (
                                <div className="flex gap-1.5 pt-0.5">
                                  {uxProj.htmlCaseStudyUrl && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setInAppViewerState({
                                          isOpen: true,
                                          url: uxProj.htmlCaseStudyUrl!,
                                          title: uxProj.title,
                                          subtitle: uxProj.subtitle
                                        });
                                      }}
                                      className="flex-1 py-1 px-1.5 rounded-md border border-cyan-500/40 bg-cyan-50 dark:bg-cyan-950/40 hover:bg-cyan-600 dark:hover:bg-cyan-900/60 text-cyan-700 dark:text-cyan-300 hover:text-white text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-all cursor-pointer"
                                      title="Open interactive HTML deck directly inside app"
                                    >
                                      <Sparkles className="w-2.5 h-2.5 text-cyan-500 dark:text-cyan-400" />
                                      <span>HTML Deck</span>
                                    </button>
                                  )}
                                  {uxProj.pdfUrl && (
                                    <a
                                      href={uxProj.pdfUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex-1 py-1 px-1.5 rounded-md border border-amber-500/40 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-600 dark:hover:bg-amber-900/60 text-amber-700 dark:text-amber-300 hover:text-white text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-all"
                                      title="Open verified PDF case study"
                                    >
                                      <FileText className="w-2.5 h-2.5 text-amber-500 dark:text-amber-400" />
                                      <span>PDF Spec</span>
                                      <ExternalLink className="w-2.5 h-2.5 opacity-70" />
                                    </a>
                                  )}
                                </div>
                              );
                            })()}
                          </div>
                        ) : p.figmaUrl.startsWith("#") ? (
                          <button
                            type="button"
                            onClick={() => handleOpenShowcaseProject(p)}
                            className="w-full py-2.5 rounded-lg border border-[#003882]/30 dark:border-[#00E5FF]/30 bg-[#003882]/5 dark:bg-[#00E5FF]/10 hover:bg-[#003882] dark:hover:bg-[#00E5FF] text-[#003882] dark:text-[#00E5FF] hover:text-white dark:hover:text-black flex items-center justify-center space-x-2 text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer"
                          >
                            <span>{p.category === "graphics" ? "EXPLORE SECTION & GALLERY →" : "EXPLORE PROJECT →"}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        ) : p.figmaUrl.startsWith("/") ? (
                          <a
                            href={p.figmaUrl}
                            className="w-full py-2.5 rounded-lg border border-[#003882]/30 dark:border-[#00E5FF]/30 bg-[#003882]/5 dark:bg-[#00E5FF]/10 hover:bg-[#003882] dark:hover:bg-[#00E5FF] text-[#003882] dark:text-[#00E5FF] hover:text-white dark:hover:text-black flex items-center justify-center space-x-2 text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer"
                          >
                            <span>{p.category === "graphics" ? "VIEW GALLERY →" : p.category === "ppt" ? "EXPLORE DECK →" : "EXPLORE PROJECT →"}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <a
                            href={p.figmaUrl}
                            className="w-full py-2.5 rounded-lg border border-[#003882]/30 dark:border-[#00E5FF]/30 bg-[#003882]/5 dark:bg-[#00E5FF]/10 hover:bg-[#003882] dark:hover:bg-[#00E5FF] text-[#003882] dark:text-[#00E5FF] hover:text-white dark:hover:text-black flex items-center justify-center space-x-2 text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer"
                          >
                            <span>{p.category === "graphics" ? "VIEW GALLERY →" : p.category === "ppt" ? "EXPLORE DECK →" : "EXPLORE PROJECT →"}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </StarLightningCard>
                </FlyInCard>
              );
            })}

            {/* Empty State Fallback */}
            {filteredProjects.length === 0 && (
              <div className="col-span-1 md:col-span-2 lg:col-span-3 py-16 text-center space-y-4 bg-white dark:bg-[#0D111A] rounded-2xl border border-dashed border-gray-300 dark:border-[#2A3441] p-8">
                <div className="w-12 h-12 mx-auto rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                  <Search className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-[#111318] dark:text-white">
                  No matching projects found
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 max-w-md mx-auto">
                  We could not find any projects matching &ldquo;{searchQuery}&rdquo; in the selected category.
                </p>
                <button
                  onClick={() => {
                    setActiveFilter("all");
                    setSearchQuery("");
                    setSortOption("curated");
                  }}
                  className="px-4 py-2 rounded-xl bg-[#003882] text-white dark:bg-[#00E5FF] dark:text-black text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 hover:scale-105 transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset All Filters</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* GATEWAY TO DEDICATED VISUAL & MOTION LABS (Master Prompt 08, 23, 26) */}
        <div className="mb-24 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Visual Systems Gateway */}
          <div className="p-8 rounded-2xl border-[1.5px] border-[#D4AF37]/50 bg-white dark:bg-[#0F1118] shadow-xl flex flex-col justify-between group hover:border-[#F5BA42] transition-all duration-300">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#B8941F] dark:text-[#D4AF37]">
                  LEVEL 05 • VISUAL CRAFT
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] animate-pulse" />
              </div>
              <h3 className="text-2xl font-black text-[#111318] dark:text-white uppercase tracking-wider mb-2 group-hover:text-[#B8941F] dark:group-hover:text-[#F5BA42] transition-colors">
                Visual Systems &amp; Brand Lab
              </h3>
              <p className="text-xs text-[#4B5563] dark:text-gray-300 leading-relaxed mb-6">
                Explore brand identity guidelines, geometric logo construction (Concept → Sketch → Construction → Application), theatrical print keyart, and the 21-artwork Photoshop vault.
              </p>
            </div>
            <a 
              href="#visual"
              className="btn-secondary w-full flex items-center justify-center space-x-2 text-xs font-bold uppercase tracking-wider"
            >
              <span>Explore Visual Systems</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Card 2: Motion Lab Gateway */}
          <div className="p-8 rounded-2xl border-[1.5px] border-[#D4AF37]/50 bg-white dark:bg-[#0F1118] shadow-xl flex flex-col justify-between group hover:border-[#00F0FF] transition-all duration-300">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00F0FF]">
                  LEVEL 06 • MOTION &amp; FILM
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#00F0FF] animate-pulse" />
              </div>
              <h3 className="text-2xl font-black text-[#111318] dark:text-white uppercase tracking-wider mb-2 group-hover:text-[#00F0FF] transition-colors">
                Motion / Film Lab
              </h3>
              <p className="text-xs text-[#4B5563] dark:text-gray-300 leading-relaxed mb-6">
                Experience 4K showreels, speed ramping, Rec.709 color grading, multi-track audio balancing, and commercial brand films with full video player controls.
              </p>
            </div>
            <a 
              href="#motion"
              className="btn-primary w-full flex items-center justify-center space-x-2 text-xs font-bold uppercase tracking-wider"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Launch Motion Lab</span>
            </a>
          </div>
        </div>

        {/* SECTION 21: PRESENTATION DESIGN STUDIO */}
        <div>
          <div className="flex flex-col items-center text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.4em] text-[#D4AF37]">Presentation Design Studio</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mt-2 text-[#0a1128] dark:text-white">
              PRESENTATION <span className="text-gradient-orange">STUDIO</span>
            </h2>
            <div className="w-16 h-[2px] bg-[#FF6B00] mt-4 shadow-[0_0_8px_#FF6B00]" />
            <p className="text-slate-600 dark:text-slate-400 mt-4 max-w-xl text-xs sm:text-sm md:text-base leading-relaxed">
              Interactive Slide Deck Studio. Click arrows to toggle corporate presentation slides and pitch layouts.
            </p>
          </div>

          <div className="relative border-[1.5px] border-[#D4AF37]/50 rounded-2xl bg-white dark:bg-gradient-to-br dark:from-[#0D1B38] dark:to-[#050C1A] p-6 sm:p-8 md:p-10 shadow-2xl overflow-hidden min-h-[350px]">
            <div className="absolute top-4 left-6 text-[9px] font-mono text-slate-400 uppercase tracking-widest font-bold">
              SLIDE_DECK_FRAME // SHEET_0{pptSlideIdx + 1}_OF_03
            </div>

            <div className="my-auto flex flex-col justify-center items-center py-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={pptSlideIdx}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="w-full max-w-[600px] border border-[#D4AF37]/40 bg-[#F4F8FF] dark:bg-[#0B1736]/60 rounded-2xl p-6 relative shadow-[0_0_20px_rgba(212,175,55,0.15)] text-center"
                >
                  <span className="text-[9px] font-mono text-[#F5BA42] uppercase tracking-widest block mb-1">
                    {pptSlides[pptSlideIdx].sub}
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-[#111318] dark:text-white uppercase tracking-wider mb-6">
                    {pptSlides[pptSlideIdx].title}
                  </h3>
                  
                  <div className="space-y-3 text-left max-w-md mx-auto">
                    {pptSlides[pptSlideIdx].points.map((p, pIdx) => (
                      <div key={pIdx} className="flex items-start space-x-2.5 text-xs text-[#374151] dark:text-slate-200">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B00] mt-1.5 shrink-0" />
                        <p className="leading-relaxed">{p}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="absolute bottom-4 right-6 flex space-x-2">
              <button 
                onClick={() => setPptSlideIdx((prev) => (prev - 1 + 3) % 3)}
                className="p-1.5 border border-[#D4AF37]/40 hover:border-[#F5BA42] hover:text-[#F5BA42] rounded-lg text-gray-300 cursor-pointer bg-black/70 transition-colors"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setPptSlideIdx((prev) => (prev + 1) % 3)}
                className="p-1.5 border border-[#D4AF37]/40 hover:border-[#F5BA42] hover:text-[#F5BA42] rounded-lg text-gray-300 cursor-pointer bg-black/70 transition-colors"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Case Study Modal Triggered from Project Showcase with Continuous Browsing */}
      <AnimatePresence>
        {selectedUXProject && (() => {
          const currentUXIdx = uxProjectsList.findIndex((p) => p.id === selectedUXProject.id);
          const totalUX = uxProjectsList.length;
          const prevUX = totalUX > 0 ? uxProjectsList[(currentUXIdx - 1 + totalUX) % totalUX] : undefined;
          const nextUX = totalUX > 0 ? uxProjectsList[(currentUXIdx + 1) % totalUX] : undefined;
          return (
            <UXCaseStudyModal
              project={selectedUXProject}
              onClose={handleCloseCaseStudy}
              onPrevProject={prevUX ? () => handleSelectUXProject(prevUX) : undefined}
              onNextProject={nextUX ? () => handleSelectUXProject(nextUX) : undefined}
              prevProjectTitle={prevUX?.title}
              nextProjectTitle={nextUX?.title}
              initialTab={initialModalTab}
            />
          );
        })()}
      </AnimatePresence>

      {/* In-App Interactive HTML Deck Fullscreen Reader */}
      <InAppCaseStudyViewer
        isOpen={inAppViewerState.isOpen}
        onClose={() => setInAppViewerState((prev) => ({ ...prev, isOpen: false }))}
        caseStudyUrl={inAppViewerState.url}
        projectTitle={inAppViewerState.title}
        subtitle={inAppViewerState.subtitle}
      />

      {/* High-Definition 4K Responsive Showreel Cinema Overlay */}
      <ShowreelModal
        isOpen={showreelModalOpen}
        initialReelId={selectedShowreelId}
        onClose={() => setShowreelModalOpen(false)}
      />

      {/* INDIVIDUAL VIDEO PROJECT PLAYER MODAL */}
      <AnimatePresence>
        {selectedVideoProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-4xl bg-[#090D18] border border-[#D4AF37]/40 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between bg-[#050C1A]">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#FF6B00]/15 border border-[#FF6B00]/30 text-[#FF6B00]">
                    <Video className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#F5BA42] font-bold uppercase tracking-wider block">
                      {selectedVideoProject.statsBadge || "Cinematic Video Production"}
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-white uppercase tracking-wider">
                      {selectedVideoProject.title}
                    </h3>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedVideoProject(null)}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-colors cursor-pointer"
                  aria-label="Close video player modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Video Player */}
              <div className="relative w-full aspect-[16/9] bg-black">
                {selectedVideoProject.videoUrl ? (
                  <video
                    src={selectedVideoProject.videoUrl}
                    controls
                    autoPlay
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="relative w-full h-full">
                    <Image
                      src={selectedVideoProject.img}
                      alt={selectedVideoProject.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Footer Details & Tags */}
              <div className="p-5 bg-[#050C1A] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                  {selectedVideoProject.description}
                </p>
                {selectedVideoProject.tags && selectedVideoProject.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 shrink-0">
                    {selectedVideoProject.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-[#F5BA42] font-bold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
