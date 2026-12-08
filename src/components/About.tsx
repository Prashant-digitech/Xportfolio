"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Phone, Mail, MapPin, Calendar, Download, Layers, Film, PenTool,
  Award, BookOpen, Cpu, Lightbulb, Target, Users, RefreshCw, Handshake,
  CheckCircle, ArrowUpRight, Sparkles, FileText, ExternalLink, Code2, Palette,
  Eye, Maximize2, X, Compass
} from "lucide-react";

import { ProfileData } from "@/app/page";
import { useMagnetic, useTilt, useCountUp } from "@/hooks/useAnimations";
import { motion, AnimatePresence } from "framer-motion";

interface AboutProps {
  profile: ProfileData;
}

type BioLens = "director" | "product" | "technologist";

export default function About({ profile }: AboutProps) {
  const resumeBtn = useMagnetic<HTMLAnchorElement>();
  const portraitTilt = useTilt();
  const [activeLens, setActiveLens] = useState<BioLens>("director");
  const [activeToolCategory, setActiveToolCategory] = useState<"all" | "design" | "video" | "code">("all");
  const [showInfographicModal, setShowInfographicModal] = useState<boolean>(false);

  const quickMetrics = [
    { title: "Projects Shipped", count: 50, suffix: "+", detail: "UX, Mobile, Brand & Video", icon: <Layers className="w-4 h-4 text-neon-blue" /> },
    { title: "Certifications", count: 10, suffix: "+", detail: "Arena, Cisco, C/C++, CAD", icon: <Award className="w-4 h-4 text-[#D4AF37]" /> },
    { title: "Experience", count: 3, suffix: "+ Yrs", detail: "Design systems & leadership", icon: <Sparkles className="w-4 h-4 text-[#FF6B00]" /> },
    { title: "Cohort Instruction", count: 500, suffix: "+", detail: "Ducat Vikaspuri cohorts", icon: <Users className="w-4 h-4 text-emerald-400" /> },
    { title: "Milestone Standard", count: 100, suffix: "%", detail: "Target milestone commitment", icon: <CheckCircle className="w-4 h-4 text-[#00F0FF]" /> },
  ];

  const lensData = {
    director: {
      badge: "Creative Direction & Aesthetics",
      title: "Visual Storyteller & Brand Architect",
      narrative: [
        `${profile.name} unites artistic intuition with rigorous commercial impact. He crafts cinema-grade visual identities, typography hierarchies, and luxury dark-mode aesthetics that command immediate authority and emotional engagement.`,
        "From theatrical film posters and multi-track motion showreels to corporate branding systems, his work translates raw creative vision into unforgettable brand experiences that elevate perceived value and conversion."
      ],
      highlights: [
        "Artistic Direction & Color Grading (Rec.709 & Film Emulation)",
        "Theatrical Typography & CMYK Print Identity Systems",
        "Kinetic Motion Design & Multi-Track Audio Synchronization"
      ],
      tagColor: "border-[#FF6B00]/40 text-[#FF6B00] bg-[#FF6B00]/10"
    },
    product: {
      badge: "Product Design & Design Systems",
      title: "Systems Thinker & Friction Eliminator",
      narrative: [
        "Designing complex, multi-device applications across FinTech, Cybersecurity, and AI. Prashant transforms chaotic operational flows into intuitive, scalable interfaces grounded in Nielsen Norman UX heuristics.",
        "He builds tokenized design systems in Figma with auto-layout strictness, WCAG 2.1 AA color contrast compliance, and sub-100ms micro-interactions that drastically lower cognitive overload and boost user retention."
      ],
      highlights: [
        "WCAG 2.1 AA Accessible Color Palettes & Contrast Strictness",
        "Scalable Tokenized Figma Systems (Typography, Spacing, Elevation)",
        "Quantitative User Journey Mapping & Heuristic Usability Audits"
      ],
      tagColor: "border-[#00F0FF]/40 text-[#00F0FF] bg-[#00F0FF]/10"
    },
    technologist: {
      badge: "Engineering Mindset & Implementation",
      title: "Mechanical Foundation & Creative Technologist",
      narrative: [
        "With a Master of Technology (MTech) in Production Management and a Bachelor of Engineering in Mechanical Engineering, Prashant approaches UX design with structural mathematical discipline.",
        "He bridges the gap between design and production code, architecting clean React/Next.js component trees, responsive CSS layouts, and algorithmic AI workflows that eliminate designer-to-developer friction."
      ],
      highlights: [
        "C/C++, HTML/CSS, React & Next.js Implementation Fluency",
        "Algorithmic Problem Solving & Production System Discipline",
        "Zero-Drift Asset Handshakes with Modern Engineering Teams"
      ],
      tagColor: "border-[#D4AF37]/40 text-[#F5BA42] bg-[#D4AF37]/10"
    }
  };

  const tools = [
    { name: "Figma", acronym: "Fi", category: "design", level: "Mastery", color: "text-[#1ABC9C] border-[#1ABC9C]/40 bg-[#052c24]/50" },
    { name: "Photoshop", acronym: "Ps", category: "design", level: "Mastery", color: "text-[#00f0ff] border-[#00f0ff]/40 bg-[#001d3d]/50" },
    { name: "Illustrator", acronym: "Ai", category: "design", level: "Mastery", color: "text-[#ff9f1c] border-[#ff9f1c]/40 bg-[#2c1a04]/50" },
    { name: "Canva", acronym: "Ca", category: "design", level: "Expert", color: "text-[#00c4cc] border-[#00c4cc]/40 bg-[#002729]/50" },
    { name: "Premiere Pro", acronym: "Pr", category: "video", level: "Mastery", color: "text-[#ea00d9] border-[#ea00d9]/40 bg-[#210029]/50" },
    { name: "After Effects", acronym: "Ae", category: "video", level: "Expert", color: "text-[#9d4edd] border-[#9d4edd]/40 bg-[#1d003d]/50" },
    { name: "React JS", acronym: "Re", category: "code", level: "Advanced", color: "text-[#61dafb] border-[#61dafb]/40 bg-[#0b2434]/50" },
    { name: "Next.js", acronym: "Nx", category: "code", level: "Advanced", color: "text-slate-200 border-white/40 bg-white/10" },
    { name: "Tailwind CSS", acronym: "Tw", category: "code", level: "Mastery", color: "text-[#38bdf8] border-[#38bdf8]/40 bg-[#0e2a3b]/50" },
    { name: "Bootstrap", acronym: "Bs", category: "code", level: "Expert", color: "text-[#7952b3] border-[#7952b3]/40 bg-[#191026]/50" },
    { name: "WordPress", acronym: "Wp", category: "code", level: "Expert", color: "text-[#21759b] border-[#21759b]/40 bg-[#071921]/50" },
    { name: "C/C++", acronym: "C++", category: "code", level: "Advanced", color: "text-[#f34b7d] border-[#f34b7d]/40 bg-[#280c14]/50" },
  ];

  const filteredTools = activeToolCategory === "all" 
    ? tools 
    : tools.filter(t => t.category === activeToolCategory);

  const education = [
    {
      title: "Professional Certification in Web Design & Dev",
      institution: "Arena Animation Institute",
      period: "2021–2022",
    },
    {
      title: "CCNA Routing & Switching Certification",
      institution: "Cisco Networking Academy",
      period: "2018–2019",
    },
    {
      title: "C/C++ Programming Certification",
      institution: "Professional Course",
      period: "2014",
    },
    {
      title: "MTech in Production Management",
      institution: "VTU",
      period: "2010–2012",
    },
    {
      title: "Advanced Diploma in CADD PRO-E",
      institution: "CAD Center",
      period: "2009–2010",
    },
    {
      title: "BE in Mechanical Engineering",
      institution: "VTU",
      period: "2003–2007",
    },
  ];

  const skills = ["HTML5", "CSS3 / SCSS", "JavaScript", "PHP", "React JS", "Next.js", "Bootstrap", "Tailwind CSS", "C/C++", "WordPress CMS", "Design Systems", "WCAG AA"];

  const achievements = [
    { rank: "Silver Medal", detail: "VTU MTech Academic Achievement" },
    { rank: "2nd Rank", detail: "Gogte Institute of Technology" },
    { rank: "500+ Rank", detail: "PGCET Academic Entrance Exam" },
    { rank: "780+ Rank", detail: "GCET Gujarat State Level Entrance" },
  ];

  const drives = [
    { title: "CREATIVITY", desc: "I turn raw ideas into creative, high-converting digital solutions.", icon: <Lightbulb className="w-5 h-5 text-[#D4AF37]" /> },
    { title: "FOCUS", desc: "Obsessive attention to micro-interactions, layout rhythm, and clarity.", icon: <Target className="w-5 h-5 text-[#D4AF37]" /> },
    { title: "USER FIRST", desc: "Intuitive workflows designed to eliminate user friction and hesitation.", icon: <Users className="w-5 h-5 text-[#D4AF37]" /> },
    { title: "STAY UPDATED", desc: "Continuous refinement across modern design systems, AI tools, and frontend engineering stacks.", icon: <RefreshCw className="w-5 h-5 text-[#D4AF37]" /> },
    { title: "COLLABORATION", desc: "Crystal-clear cross-functional communication and transparent execution.", icon: <Handshake className="w-5 h-5 text-[#D4AF37]" /> },
  ];

  const evolutionSteps = [
    { step: "01", discipline: "Graphic Design", context: "Visual hierarchy, composition & typography foundations" },
    { step: "02", discipline: "Brand Identity", context: "Semiotics, brand systems, packaging & vector architecture" },
    { step: "03", discipline: "Motion & VFX", context: "Kinetic timing, video editing, compositing & sound synchronization" },
    { step: "04", discipline: "UI/UX Design", context: "Information architecture, wireframes, user testing & accessibility" },
    { step: "05", discipline: "Product Systems", context: "Scalable Figma design tokens, auto-layout strictness & cross-platform consistency" },
    { step: "06", discipline: "AI Product Design", context: "Agent workflows, telemetry dashboards & modern AI interface heuristics" },
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-[#FAFAF7] dark:bg-[#06070A] border-t border-gray-200 dark:border-[#2A3441]/70 text-[#0A0F1D] dark:text-[#F8FAFC] transition-colors duration-300">
      {/* Background gradients */}
      <div className="absolute top-[30%] right-[5%] w-[350px] h-[350px] rounded-full bg-[#003882]/5 dark:bg-[#00E5FF]/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[5%] w-[350px] h-[350px] rounded-full bg-[#003882]/5 dark:bg-[#3B82F6]/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-[#003882] dark:text-[#00E5FF] px-3.5 py-1 rounded-full bg-[#003882]/10 dark:bg-[#00E5FF]/10 border border-[#003882]/20 dark:border-[#00E5FF]/20">
            PROFILE &amp; PHILOSOPHY
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight mt-4 text-[#0A0F1D] dark:text-[#F8FAFC] uppercase">
            WHO I AM &amp; <span className="text-[#003882] dark:text-[#00E5FF]">HOW I THINK</span>
          </h2>
          <div className="w-16 h-[2px] bg-[#003882] dark:bg-[#00E5FF] mt-4 shadow-[0_0_12px_rgba(0,56,130,0.3)] dark:shadow-[0_0_12px_#00E5FF]" />
          <p className="text-[#1E293B] dark:text-[#CBD5E1] mt-4 max-w-2xl text-sm sm:text-base leading-relaxed">
            Senior Product &amp; UX Designer uniting aesthetic craftsmanship with structural engineering discipline. Master of Technology foundation bridging complex systems, user empathy, and production-grade delivery.
          </p>
        </div>

        {/* ── Multidisciplinary Evolution Flow (Req 23) ── */}
        <div className="mb-16 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#111827]/80 border border-gray-200 dark:border-[#2A3441] shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b border-gray-200 dark:border-[#2A3441]/70">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF]">
                CAREER TRAJECTORY &amp; DISCIPLINE PROGRESSION
              </span>
              <h3 className="text-base sm:text-lg font-black uppercase text-[#0A0F1D] dark:text-[#F8FAFC] mt-0.5">
                Multidisciplinary Evolution
              </h3>
            </div>
            <span className="text-[11px] font-mono text-[#1E293B] dark:text-[#CBD5E1]">
              Art Direction → Interaction → Product Engineering
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {evolutionSteps.map((ev, i) => (
              <div 
                key={ev.step} 
                className="p-3.5 rounded-xl bg-gray-50 dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-[#003882] dark:hover:border-[#00E5FF]/60 transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono font-bold text-[#003882] dark:text-[#00E5FF]">
                    {ev.step}
                  </span>
                  {i < evolutionSteps.length - 1 && (
                    <span className="text-[10px] text-[#1E293B] dark:text-[#CBD5E1] group-hover:text-[#003882] dark:group-hover:text-[#00E5FF] transition-colors hidden lg:inline">
                      →
                    </span>
                  )}
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-[#0A0F1D] dark:text-[#F8FAFC] group-hover:text-[#003882] dark:group-hover:text-[#00E5FF] transition-colors">
                    {ev.discipline}
                  </h4>
                  <p className="text-[10px] text-[#1E293B] dark:text-[#CBD5E1] mt-1 line-clamp-2 leading-snug">
                    {ev.context}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* INTERACTIVE QUICK-METRICS STRIP */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 mb-16">
          {quickMetrics.map((m, idx) => (
            <MetricCard key={idx} metric={m} />
          ))}
        </div>

        {/* Top Section Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left Block (4 cols) - Portrait & Basic Details */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 space-y-6"
          >
            <div 
              ref={portraitTilt.ref}
              onMouseMove={portraitTilt.handleMouseMove}
              onMouseLeave={portraitTilt.handleMouseLeave}
              style={portraitTilt.style}
              className="p-6 rounded-2xl glass-card dark-blue-gold-card shadow-2xl relative group overflow-hidden transition-transform duration-300 ease-out"
            >
              {/* Gold border decorative line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#D4AF37] via-[#FF6B00] to-transparent" />
              
              {/* Portrait Image */}
              <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden border border-black/10 dark:border-white/10 mb-6 bg-[#050C1A]">
                {/* Gold Circle halo background */}
                <div className="absolute inset-8 rounded-full border border-[#D4AF37]/40 shadow-[0_0_30px_rgba(212,175,55,0.3)] pointer-events-none z-0 animate-spin-slow" />
                <Image
                  src="/images/profile/pic.png"
                  alt="Prashant Portrait About"
                  fill
                  className="object-cover object-top relative z-10 brightness-[1.05] contrast-[1.05]"
                  sizes="(max-width: 768px) 100vw, 30vw"
                />
                
                {/* Handwritten Overlay */}
                <div className="absolute bottom-4 left-4 right-4 z-20 text-center">
                  <span className="font-signature text-3xl text-[#F5BA42] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] select-none">
                    {profile.name}
                  </span>
                </div>
              </div>

              {/* Basic Contact Info */}
              <div className="space-y-4 pt-4 border-t border-black/5 dark:border-white/5">
                <div className="flex items-center space-x-3 text-sm">
                  <div className="w-8 h-8 rounded-full bg-black/5 dark:bg-[#0d0d0d] border border-black/10 dark:border-white/10 flex items-center justify-center text-[#B8941F] dark:text-[#F5BA42]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-500 uppercase tracking-widest font-mono">Phone</span>
                    <a href={`tel:${profile.phone}`} className="font-medium text-slate-800 dark:text-gray-300 hover:text-[#B8941F] dark:hover:text-[#F5BA42] transition-colors duration-200">{profile.phone}</a>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-sm">
                  <div className="w-8 h-8 rounded-full bg-black/5 dark:bg-[#0d0d0d] border border-black/10 dark:border-white/10 flex items-center justify-center text-[#B8941F] dark:text-[#F5BA42]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-500 uppercase tracking-widest font-mono">Email</span>
                    <a href={`mailto:${profile.email}`} className="font-medium text-slate-800 dark:text-gray-300 hover:text-[#B8941F] dark:hover:text-[#F5BA42] transition-colors duration-200">{profile.email}</a>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-sm">
                  <div className="w-8 h-8 rounded-full bg-black/5 dark:bg-[#0d0d0d] border border-black/10 dark:border-white/10 flex items-center justify-center text-[#B8941F] dark:text-[#F5BA42]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-500 uppercase tracking-widest font-mono">Location</span>
                    <span className="font-medium text-slate-800 dark:text-gray-300">{profile.location}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-sm">
                  <div className="w-8 h-8 rounded-full bg-black/5 dark:bg-[#0d0d0d] border border-black/10 dark:border-white/10 flex items-center justify-center text-[#B8941F] dark:text-[#F5BA42]">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-500 uppercase tracking-widest font-mono">Date of Birth</span>
                    <span className="font-medium text-slate-800 dark:text-gray-300">{profile.dob}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Career & Teaching Infographic Card */}
            <div className="p-5 rounded-2xl glass-card dark-blue-gold-card border border-black/10 dark:border-white/10 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#B8941F] dark:text-[#F5BA42]">
                  CAREER INFOGRAPHIC
                </span>
                <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-bold">
                  Verified
                </span>
              </div>
              <div 
                onClick={() => setShowInfographicModal(true)}
                className="group/info relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-black/10 dark:border-white/10 bg-[#050C1A] cursor-pointer shadow-md hover:shadow-xl transition-all duration-300"
              >
                <Image
                  src="/images/evolution/prashant_about_me_infographic.png"
                  alt="Prashant Sisodhiya Career Infographic"
                  fill
                  className="object-cover transition-transform duration-500 group-hover/info:scale-105"
                  sizes="(max-width: 768px) 100vw, 30vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent group-hover/info:opacity-60 transition-opacity" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white">
                  <span className="text-xs font-bold truncate">Academic &amp; Career Map</span>
                  <Maximize2 className="w-4 h-4 text-[#F5BA42] shrink-0 ml-2" />
                </div>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-tight">
                Engineering foundations (MTech &amp; BE), Ducat India &amp; Red/White instruction, and design skills.
              </p>
              <button
                type="button"
                onClick={() => setShowInfographicModal(true)}
                className="w-full py-2 px-3 rounded-xl border border-[#D4AF37]/40 hover:border-[#D4AF37] text-[#B8941F] dark:text-[#F5BA42] hover:bg-[#D4AF37]/10 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Expand Full Infographic</span>
              </button>
            </div>
          </motion.div>

          {/* Center & Right Block Combo (8 cols) */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 space-y-6"
          >
            
            {/* Center: Interactive Biography with Lens Switcher */}
            <div className="p-6 sm:p-8 rounded-2xl glass-card dark-blue-gold-card border border-black/10 dark:border-white/10 relative shadow-xl">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#F5BA42] to-transparent" />
              
              {/* Lens Switcher Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#B8941F] dark:text-[#F5BA42] block">
                    Interactive Biography Lens
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#0a1128] dark:text-white mt-1">
                    {lensData[activeLens].title}
                  </h3>
                </div>

                {/* Switcher Buttons */}
                <div className="flex flex-wrap p-1 rounded-xl bg-black/5 dark:bg-black/40 border border-black/10 dark:border-white/10 shrink-0">
                  {[
                    { id: "director", label: "Creative Director", icon: <Palette className="w-3.5 h-3.5" /> },
                    { id: "product", label: "Product UX", icon: <Layers className="w-3.5 h-3.5" /> },
                    { id: "technologist", label: "Technologist", icon: <Code2 className="w-3.5 h-3.5" /> }
                  ].map((btn) => (
                    <button
                      key={btn.id}
                      onClick={() => setActiveLens(btn.id as BioLens)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-all cursor-pointer ${
                        activeLens === btn.id
                          ? "bg-[#D4AF37] text-black shadow-md font-extrabold"
                          : "text-slate-600 dark:text-slate-400 hover:text-black dark:hover:text-white"
                      }`}
                    >
                      {btn.icon}
                      <span className="hidden sm:inline">{btn.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Narrative Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLens}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-4"
                >
                  <div className="space-y-3 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                    {lensData[activeLens].narrative.map((pText, pIdx) => (
                      <p key={pIdx}>{pText}</p>
                    ))}
                  </div>

                  {/* Highlights Bullet List */}
                  <div className="p-4 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/5 dark:border-white/5 space-y-2 mt-4">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold block">
                      Core Focus & Domain Strengths:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-slate-800 dark:text-slate-200">
                      {lensData[activeLens].highlights.map((h, hIdx) => (
                        <div key={hIdx} className="flex items-start space-x-2">
                          <CheckCircle className="w-3.5 h-3.5 text-[#B8941F] dark:text-[#F5BA42] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Resume Download & Verification Badge */}
              <div className="pt-6 border-t border-black/5 dark:border-white/5 mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <a
                    ref={resumeBtn.ref}
                    onMouseMove={resumeBtn.handleMouseMove}
                    onMouseLeave={resumeBtn.handleMouseLeave}
                    style={resumeBtn.style}
                    href="/resume.pdf"
                    download
                    className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-xl border border-[#D4AF37]/50 hover:border-[#D4AF37] hover:text-white transition-all duration-300 text-[#B8941F] dark:text-[#F5BA42] bg-[#D4AF37]/10 font-bold uppercase tracking-wider text-xs cursor-pointer shadow-[0_0_15px_rgba(212,175,55,0.15)] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)]"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download CV (PDF)</span>
                  </a>

                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl border border-black/10 dark:border-white/10 hover:border-[#D4AF37] text-slate-600 dark:text-slate-400 hover:text-black dark:hover:text-white transition-colors"
                    title="Preview Resume"
                    aria-label="Preview Resume in new tab"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <Link
                    href="/journey"
                    className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl border border-[#003882]/30 dark:border-[#00E5FF]/35 bg-[#003882]/10 dark:bg-[#00E5FF]/10 text-[#003882] dark:text-[#00E5FF] hover:bg-[#003882] hover:text-white dark:hover:bg-[#00E5FF] dark:hover:text-[#06070A] font-bold uppercase tracking-wider text-xs transition-all"
                  >
                    <Compass className="w-4 h-4" aria-hidden="true" />
                    <span>My Journey</span>
                  </Link>
                </div>

                <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-bold">
                    ✓ ATS-Optimized
                  </span>
                  <span>PDF ~240 KB • Q3 2026</span>
                </div>
              </div>
            </div>

            {/* Right Side Part 2: Tools I Use with Filter Chips */}
            <div className="p-6 sm:p-8 rounded-2xl glass-card dark-blue-gold-card border border-black/10 dark:border-white/10 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
                    Tools & Stack Mastery
                  </h3>
                  <span className="text-[11px] text-slate-600 dark:text-slate-400">
                    Production-grade software proficiency across UX, motion, and code.
                  </span>
                </div>

                {/* Filter chips */}
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: "all", label: "All" },
                    { id: "design", label: "Design" },
                    { id: "video", label: "Video" },
                    { id: "code", label: "Code" },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveToolCategory(cat.id as any)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                        activeToolCategory === cat.id
                          ? "bg-[#D4AF37] text-black font-extrabold"
                          : "bg-black/5 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:text-black dark:hover:text-white"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {filteredTools.map((t, idx) => (
                  <motion.div
                    key={t.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2, delay: idx * 0.02 }}
                    className={`p-3 border rounded-xl font-bold flex flex-col justify-between shadow-sm transition-all duration-300 hover:scale-[1.03] ${t.color}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-black">{t.acronym}</span>
                      <span className="text-[9px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-black/40 text-slate-200">
                        {t.level}
                      </span>
                    </div>
                    <span className="text-xs text-slate-800 dark:text-slate-200 font-bold mt-2">
                      {t.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

          </motion.div>

        </div>

        {/* Section: What Drives Me banner */}
        <div className="mb-20">
          <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-center text-slate-500 dark:text-slate-400 mb-8">What Drives Me</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
            {drives.map((d, idx) => (
              <div key={idx} className="p-5 rounded-2xl glass-card dark-blue-gold-card border border-black/10 dark:border-white/10 hover:border-[#D4AF37]/50 flex flex-col items-center text-center space-y-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_5px_20px_rgba(212,175,55,0.1)]">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center shadow-inner">
                  {d.icon}
                </div>
                <h4 className="font-extrabold text-xs tracking-wider text-[#0a1128] dark:text-white">{d.title}</h4>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Timeline Section (Education, Skills, Achievements) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12 pt-12 border-t border-black/10 dark:border-white/10">
          
          {/* Education Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#B8941F] dark:text-[#F5BA42]">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold tracking-wider text-[#0a1128] dark:text-white">Education & Timeline</h3>
            </div>
            
            <div className="relative border-l border-black/15 dark:border-white/15 pl-6 ml-5 space-y-8">
              {education.map((edu, idx) => (
                <div key={idx} className="relative group">
                  {/* Bullet */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border border-[#D4AF37] bg-white dark:bg-[#050C1A] group-hover:bg-[#D4AF37] transition-colors duration-300 shadow-[0_0_8px_#D4AF37]" />
                  
                  <div className="p-5 rounded-2xl glass-card dark-blue-gold-card border border-black/10 dark:border-white/10 group-hover:border-[#D4AF37]/40 transition-all duration-300">
                    <span className="text-[10px] font-bold text-[#B8941F] dark:text-[#F5BA42] uppercase tracking-wider block mb-1 font-mono">{edu.period}</span>
                    <h4 className="font-extrabold text-sm text-[#0a1128] dark:text-white leading-snug group-hover:text-[#B8941F] dark:group-hover:text-[#F5BA42] transition-colors duration-300">{edu.title}</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{edu.institution}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Achievements & Programming Skills */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-12"
          >
            
            {/* Achievements */}
            <div>
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#B8941F] dark:text-[#F5BA42]">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold tracking-wider text-[#0a1128] dark:text-white">Key Achievements</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {achievements.map((a, idx) => (
                  <AchievementCounter key={idx} rank={a.rank} detail={a.detail} />
                ))}
              </div>
            </div>

            {/* Technical Programming Skills */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#B8941F] dark:text-[#F5BA42]">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold tracking-wider text-[#0a1128] dark:text-white">Technical Skills & Frameworks</h3>
              </div>

              <div className="p-6 rounded-2xl glass-card dark-blue-gold-card border border-black/10 dark:border-white/10 shadow-xl">
                <div className="flex flex-wrap gap-2.5">
                  {skills.map((skill, idx) => (
                    <motion.span 
                      key={idx}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.03 }}
                      className="px-3.5 py-1.5 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#D4AF37] hover:text-[#0a1128] dark:hover:text-white hover:bg-[#D4AF37]/10 transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>

          </motion.div>

        </div>

      </div>

      {/* Visual Infographic Lightbox Modal */}
      <AnimatePresence>
        {showInfographicModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowInfographicModal(false)}
            className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl border border-[#D4AF37]/40 bg-[#0A0F1D] p-4 sm:p-6 shadow-2xl custom-scrollbar"
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                <div>
                  <h4 className="text-base sm:text-lg font-black uppercase text-white tracking-wide">
                    Prashant Sisodhiya — Career &amp; Academic Infographic
                  </h4>
                  <span className="text-[11px] font-mono text-[#F5BA42]">
                    MTech Production Management · BE Mechanical · Ducat &amp; Red/White Instruction
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowInfographicModal(false)}
                  className="p-1.5 rounded-full bg-white/10 border border-white/20 text-gray-300 hover:text-white hover:border-[#D4AF37] transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-white/10 bg-black">
                <Image
                  src="/images/evolution/prashant_about_me_infographic.png"
                  alt="Prashant Sisodhiya Comprehensive Career Infographic"
                  fill
                  className="object-contain"
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  priority
                />
              </div>

              <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
                <span className="font-mono text-[11px]">
                  High-Fidelity 1920×1080 Official Infographic Sheet
                </span>
                <a
                  href="/images/evolution/prashant_about_me_infographic.png"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F5BA42] hover:underline font-bold"
                >
                  <span>Open Full Size in New Tab</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// Sub-component for interactive quick metrics
function MetricCard({ metric }: { metric: { title: string; count: number; suffix: string; detail: string; icon: React.ReactNode } }) {
  const { count, elementRef } = useCountUp(metric.count, 1500);

  return (
    <div 
      ref={elementRef}
      className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-[#003882] dark:hover:border-[#00E5FF]/60 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(0,56,130,0.1)] dark:hover:shadow-[0_8px_25px_rgba(0,229,255,0.12)]"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] font-mono text-[#1E293B] dark:text-[#94A3B8] uppercase tracking-widest font-bold">TELEMETRY</span>
        <div className="p-1.5 rounded-lg bg-gray-100 dark:bg-[#111827] border border-gray-200 dark:border-[#2A3441] group-hover:scale-110 transition-transform">
          {metric.icon}
        </div>
      </div>
      <div>
        <div className="text-2xl sm:text-3xl font-black text-[#0A0F1D] dark:text-[#F8FAFC] tracking-tight">
          {count}{metric.suffix}
        </div>
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#003882] dark:text-[#00E5FF] mt-0.5">
          {metric.title}
        </div>
        <div className="text-[10px] text-[#1E293B] dark:text-[#CBD5E1] mt-1 line-clamp-1">
          {metric.detail}
        </div>
      </div>
    </div>
  );
}

// Sub-component for key achievements number animations
function AchievementCounter({ rank, detail }: { rank: string; detail: string }) {
  const matches = rank.match(/\d+/);
  const num = matches ? parseInt(matches[0]) : null;
  const prefix = num ? rank.split(String(num))[0] : "";
  const suffix = num ? rank.split(String(num))[1] : rank;
  
  const { count, elementRef } = useCountUp(num || 0, 1500);

  return (
    <div ref={elementRef} className="p-6 rounded-2xl bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-[#003882] dark:hover:border-[#00E5FF]/50 transition-all duration-300 flex flex-col justify-between group shadow-sm">
      <span className="text-sm font-black uppercase text-[#003882] dark:text-[#00E5FF] tracking-widest font-mono">
        {num !== null ? `${prefix}${count}${suffix}` : rank}
      </span>
      <p className="text-xs text-[#1E293B] dark:text-[#CBD5E1] mt-2 leading-relaxed">{detail}</p>
      <div className="w-8 h-[2px] bg-gray-300 dark:bg-[#2A3441] mt-4 group-hover:w-16 group-hover:bg-[#003882] dark:group-hover:bg-[#00E5FF] transition-all duration-300" />
    </div>
  );
}
