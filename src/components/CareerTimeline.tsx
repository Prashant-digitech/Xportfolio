"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Briefcase, GraduationCap, Award, Users, Calendar, 
  ChevronDown, ChevronUp, ArrowRight, CheckCircle2, Sparkles, ExternalLink, Compass
} from "lucide-react";
import { ProfileData } from "@/app/page";

interface Milestone {
  id: string;
  period: string;
  title: string;
  organization: string;
  roleType: "employment" | "teaching" | "education" | "certifications" | "projects";
  badge: string;
  badgeColor: string;
  summary: string;
  details: {
    responsibilities: string[];
    skillsUsed: string[];
    deliverables: string[];
  };
  highlight?: string;
}

const MILESTONES: Milestone[] = [
  {
    id: "lead-product-designer",
    period: "2025 – Present",
    title: "Lead Product Designer & Systems Architect",
    organization: "Independent Practice & Product Flagships",
    roleType: "projects",
    badge: "PRODUCT SYSTEMS & CASE STUDIES",
    badgeColor: "border-[#00E5FF]/40 text-[#00E5FF] bg-[#00E5FF]/10",
    summary: "Architecting multi-device UX architectures, tokenized design systems, and frontend implementations across AI, FinTech, and knowledge systems.",
    details: {
      responsibilities: [
        "Architecting design systems with tokenized typography, spacing, and multi-device elevation.",
        "Documenting UX heuristics, SUS usability reviews, and WCAG 2.2 AA accessibility audits.",
        "Building responsive Next.js/TypeScript implementations matching Figma component rules."
      ],
      skillsUsed: ["Figma Design Tokens", "UX Heuristics", "Design Systems", "Next.js", "TypeScript", "Tailwind CSS"],
      deliverables: ["DeepAstro AI Life Platform (16-Board Deck)", "TradeX Pro Case Study", "FutureMind Career OS", "PresentX & CosmosX"]
    },
    highlight: "12 documented UI/UX studies with multi-board process documentation and tokenized systems."
  },
  {
    id: "senior-ux-consultant",
    period: "2023 – 2025",
    title: "Visual & UI/UX Consultant (Freelance / Client Delivery)",
    organization: "Commercial Clients & Strategic Brands",
    roleType: "employment",
    badge: "FREELANCE & CLIENT DELIVERY",
    badgeColor: "border-gold/40 text-gold bg-gold/10",
    summary: "Designed and delivered production client software, retail checkout ecosystems, corporate pitch decks, and brand marketing collateral.",
    details: {
      responsibilities: [
        "Designed and built the Veronixx storefront web experience and offline SQLite ESC/POS checkout console.",
        "Authored 26-page executive portfolio & pitch presentations and commercial visual systems.",
        "Produced theatrical movie posters, photo retouching, and cross-channel campaign collateral."
      ],
      skillsUsed: ["Offline-first UX", "POS Ergonomics", "Presentation Design", "Photoshop", "Illustrator", "Premiere Pro"],
      deliverables: ["VS Veronixx Storefront & POS", "26-Slide Executive Deck", "112-Artwork Creative Archives"]
    },
    highlight: "Delivered live client commerce and complete visual collateral packages."
  },
  {
    id: "ducat-mentor",
    period: "2022 – 2024",
    title: "IT Consultant & Design Mentor",
    organization: "Ducat Pvt. Ltd. (Vikaspuri, Delhi)",
    roleType: "teaching",
    badge: "TEACHING · 2,000+ MENTORED",
    badgeColor: "border-emerald-500/40 text-emerald-400 bg-emerald-500/10",
    summary: "Instructed design and digital infrastructure cohorts on UI/UX workflows, Figma auto-layout, Adobe Creative Cloud, and portfolio execution.",
    details: {
      responsibilities: [
        "Mentored 2,000+ design students across practical hands-on UX research, wireframing, color theory, and typography.",
        "Conducted structured portfolio reviews, visual critiques, and responsive design system labs.",
        "Guided learners transitioning from graphic design tools into product thinking and web execution."
      ],
      skillsUsed: ["Design Pedagogy", "Figma Auto-Layout", "Adobe CC", "UX Heuristics", "Portfolio Critique"],
      deliverables: ["2,000+ Mentored Design Learners", "Structured Cohort Curriculum", "Hands-On Labs"]
    },
    highlight: "Verified employment & teaching milestone (IT Consultant, Ducat Pvt. Ltd., Delhi)."
  },
  {
    id: "arena-web-cert",
    period: "2021 – 2022",
    title: "Professional Certification in Web Design & Digital Media",
    organization: "Arena Animation Institute",
    roleType: "certifications",
    badge: "TECHNICAL CERTIFICATION",
    badgeColor: "border-purple-500/40 text-purple-400 bg-purple-500/10",
    summary: "Intensive training in responsive web architecture, motion design, digital matte painting, and post-production video editing.",
    details: {
      responsibilities: [
        "Trained in multi-layer photographic compositing, lighting match, and cinematic color workflows.",
        "Built responsive layouts with semantic HTML, CSS, JavaScript, and Bootstrap.",
        "Produced showreels and brand graphic identity packs."
      ],
      skillsUsed: ["Photoshop", "Illustrator", "After Effects", "Premiere Pro", "HTML/CSS", "JavaScript"],
      deliverables: ["Graphic Production Archive", "4K Video Showreels", "Brand Identity Guidelines"]
    }
  },
  {
    id: "cisco-ccna",
    period: "2018 – 2019",
    title: "CCNA Routing & Switching Certification",
    organization: "Cisco Networking Academy",
    roleType: "certifications",
    badge: "SYSTEMS CERTIFICATION",
    badgeColor: "border-cyan-500/40 text-cyan-400 bg-cyan-500/10",
    summary: "Technical training in enterprise networking architecture, routing protocols, telemetry, and systemic reliability.",
    details: {
      responsibilities: [
        "Configured switches, routers, VLAN segmentation, and IP routing tables.",
        "Studied packet transmission latency, fault-tolerant topologies, and data integrity."
      ],
      skillsUsed: ["Networking Topologies", "Packet Telemetry", "Systems Engineering", "TCP/IP"],
      deliverables: ["Cisco CCNA Credential"]
    }
  },
  {
    id: "mtech-vtu",
    period: "2010 – 2012",
    title: "Master of Technology (MTech) in Production Management",
    organization: "Visvesvaraya Technological University (VTU) · Gogte Institute of Technology",
    roleType: "education",
    badge: "UNIVERSITY EDUCATION · SILVER MEDALIST",
    badgeColor: "border-[#FFD700]/50 text-[#FFD700] bg-[#FFD700]/10",
    summary: "Graduated as University Silver Medalist and 2nd Rank in Department. Studied ergonomics, quantitative systems, and quality management.",
    details: {
      responsibilities: [
        "Researched quantitative ergonomics, statistical process control, and human-machine systems.",
        "Ranked 2nd in Department at Gogte Institute of Technology; University Silver Medalist (VTU)."
      ],
      skillsUsed: ["Ergonomic Modeling", "Quantitative Analysis", "Optimization Methods", "Human Factors"],
      deliverables: ["VTU MTech Degree & Silver Medal"]
    },
    highlight: "Academic degree (kept explicitly separate from commercial design employment)."
  },
  {
    id: "be-mechanical",
    period: "2003 – 2007",
    title: "Bachelor of Engineering (BE) in Mechanical Engineering",
    organization: "Visvesvaraya Technological University (VTU)",
    roleType: "education",
    badge: "UNIVERSITY EDUCATION · ENGINEERING",
    badgeColor: "border-slate-400/40 text-slate-300 bg-slate-400/10",
    summary: "Four-year undergraduate engineering degree building structural mathematics, CAD drafting, and analytical problem decomposition.",
    details: {
      responsibilities: [
        "Coursework in engineering mathematics, computer-aided drafting (CAD), and systems design.",
        "Built analytical rigor for decomposing multi-variable problems."
      ],
      skillsUsed: ["CAD Systems", "Mathematical Analysis", "Structural Thinking"],
      deliverables: ["Bachelor of Engineering (BE) Degree"]
    }
  }
];

interface CareerTimelineProps {
  profile: ProfileData;
}

export default function CareerTimeline({ profile }: CareerTimelineProps) {
  const [filter, setFilter] = useState<"all" | "employment" | "teaching" | "projects" | "certifications" | "education">("all");
  const [expandedId, setExpandedId] = useState<string | null>("lead-product-designer");

  const filteredMilestones = filter === "all" 
    ? MILESTONES 
    : MILESTONES.filter(m => m.roleType === filter);

  const toggleExpand = (id: string) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  return (
    <section id="career-timeline" className="relative py-24 sm:py-32 bg-[#FAFAF7] dark:bg-[#07090E] text-[#111318] dark:text-white transition-colors duration-300 overflow-hidden">
      <span id="timeline" className="sr-only" aria-hidden="true" />
      {/* Background ambient glow */}
      <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] bg-gold/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] bg-[#00E5FF]/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-[#003882] dark:text-[#00E5FF] px-3.5 py-1 rounded-full bg-[#003882]/10 dark:bg-[#00E5FF]/10 border border-[#003882]/20 dark:border-[#00E5FF]/20">
            CHRONOLOGICAL MILESTONES
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight mt-4 text-[#111318] dark:text-white uppercase">
            CAREER <span className="text-gradient-gold">TIMELINE</span>
          </h2>
          <div className="w-16 h-[2px] bg-gold mt-4 shadow-[0_0_12px_#D4AF37]" />
          <p className="text-[#4B5563] dark:text-slate-300 mt-4 max-w-2xl text-xs sm:text-sm md:text-base leading-relaxed">
            From university Silver Medalist engineering roots to mentoring 2,000+ designers and architecting enterprise AI life platforms.
          </p>

          <Link
            href="/journey"
            className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#003882]/10 dark:bg-[#00E5FF]/10 border border-[#003882]/30 dark:border-[#00E5FF]/40 text-xs font-mono font-bold uppercase tracking-wider text-[#003882] dark:text-[#00E5FF] hover:bg-[#003882] hover:text-white dark:hover:bg-[#00E5FF] dark:hover:text-[#06070A] transition-all"
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>Experience Full Interactive Career Journey</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          {/* Filter Pills Separating Employment, Teaching, Projects, Certs & Education */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {[
              { id: "all", label: "All Milestones (7)" },
              { id: "employment", label: "Employment & Consulting" },
              { id: "teaching", label: "Teaching (2,000+)" },
              { id: "projects", label: "Product & UX Works" },
              { id: "certifications", label: "Technical Certs" },
              { id: "education", label: "University Education" },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id as "all" | "employment" | "teaching" | "projects" | "certifications" | "education")}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  filter === f.id
                    ? "bg-[#003882] text-white dark:bg-[#00E5FF] dark:text-[#06070A] font-extrabold shadow-md scale-105"
                    : "bg-white dark:bg-[#131824] border border-gray-200 dark:border-[#2A3441] text-gray-600 dark:text-gray-300 hover:border-gold hover:text-gold"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Track & Cards */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Central Vertical Spine (Desktop center, Mobile left-6) */}
          <div className="absolute top-4 bottom-4 left-6 sm:left-8 md:left-1/2 md:-translate-x-1/2 w-[2px] bg-gradient-to-b from-gold via-[#00E5FF] to-gray-300 dark:to-gray-800" />

          <div className="space-y-8 sm:space-y-12">
            {filteredMilestones.map((m, idx) => {
              const isExpanded = expandedId === m.id;
              const isEven = idx % 2 === 0;

              return (
                <div 
                  key={m.id}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? "md:flex-row-reverse" : ""
                  } group`}
                >
                  
                  {/* Spine Node Marker */}
                  <div className="absolute left-6 sm:left-8 md:left-1/2 -translate-x-1/2 top-6 z-10 w-6 h-6 rounded-full bg-white dark:bg-[#07090E] border-2 border-gold flex items-center justify-center shadow-[0_0_12px_rgba(212,175,55,0.4)]">
                    <span className="w-2 h-2 rounded-full bg-gold" />
                  </div>

                  {/* Spacer for other column on desktop */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Card Container (pl-14 on mobile to clear left spine) */}
                  <div className={`w-full md:w-1/2 pl-14 sm:pl-16 md:pl-0 ${
                    isEven ? "md:pr-10" : "md:pl-10"
                  }`}>
                    <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#0F1420] border border-gray-200 dark:border-[#222A38] hover:border-gold/60 shadow-lg hover:shadow-2xl transition-all duration-300 space-y-4">
                      
                      {/* Top Meta: Badge and Period */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border ${m.badgeColor}`}>
                          {m.badge}
                        </span>
                        <span className="text-xs font-mono font-bold text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-gold" />
                          <span>{m.period}</span>
                        </span>
                      </div>

                      {/* Title & Organization */}
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-[#111318] dark:text-white leading-snug">
                          {m.title}
                        </h3>
                        <p className="text-xs font-medium text-[#003882] dark:text-[#00E5FF] mt-1 font-mono">
                          {m.organization}
                        </p>
                      </div>

                      {/* Brief Summary */}
                      <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                        {m.summary}
                      </p>

                      {/* Highlight Banner if present */}
                      {m.highlight && (
                        <div className="p-2.5 rounded-xl bg-gold/10 border border-gold/20 text-[11px] text-gray-800 dark:text-amber-200 font-medium flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-gold shrink-0" />
                          <span>{m.highlight}</span>
                        </div>
                      )}

                      {/* Expandable Details Button */}
                      <button
                        onClick={() => toggleExpand(m.id)}
                        className="w-full pt-2 flex items-center justify-between text-xs font-bold font-mono text-gray-500 hover:text-gold dark:text-gray-400 dark:hover:text-gold transition-colors cursor-pointer border-t border-gray-100 dark:border-white/5"
                        aria-expanded={isExpanded}
                      >
                        <span>{isExpanded ? "HIDE DETAILS" : "VIEW RESPONSIBILITIES & DELIVERABLES"}</span>
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>

                      {/* Expandable Drawer */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="space-y-3.5 pt-2 overflow-hidden text-xs"
                          >
                            {/* Responsibilities */}
                            <div>
                              <span className="font-mono text-[10px] uppercase font-bold text-gray-400 block mb-1.5">
                                Key Contributions:
                              </span>
                              <ul className="space-y-1.5 text-gray-600 dark:text-gray-300">
                                {m.details.responsibilities.map((r, rIdx) => (
                                  <li key={rIdx} className="flex items-start gap-2">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                                    <span>{r}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Skills Used */}
                            <div>
                              <span className="font-mono text-[10px] uppercase font-bold text-gray-400 block mb-1">
                                Tools &amp; Methods:
                              </span>
                              <div className="flex flex-wrap gap-1">
                                {m.details.skillsUsed.map((sk) => (
                                  <span key={sk} className="px-2 py-0.5 rounded bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-[10px] font-mono text-gray-700 dark:text-gray-300">
                                    {sk}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Deliverables */}
                            <div>
                              <span className="font-mono text-[10px] uppercase font-bold text-gray-400 block mb-1">
                                Tangible Deliverables:
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {m.details.deliverables.map((del, dIdx) => (
                                  <span key={dIdx} className="px-2.5 py-1 rounded-md bg-gold/10 border border-gold/20 text-[10px] font-bold text-[#B8941F] dark:text-amber-300">
                                    {del}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
