"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Layers,
  Film,
  Sparkles,
  Briefcase,
  Cpu,
  Award,
  Palette,
  BookOpen,
  Compass,
} from "lucide-react";
import { CREATIVE_CATEGORIES } from "@/data/gallery/categories";

const FEATURED_UX_FLAGSHIPS = [
  {
    id: "deepastro",
    num: "01",
    title: "DeepAstro AI Life Platform",
    role: "Lead Product Designer • AI & Systems",
    badge: "16 Boards • SUS 91.4",
    summary: "Structured complex Vedic astrological telemetry into a modern AI cosmic workspace.",
    image: "/images/ux/deepastro/DeepAstro-page-01.png",
  },
  {
    id: "tradex",
    num: "02",
    title: "TradeX Pro Financial Terminal",
    role: "Fintech UX • Data Visualization",
    badge: "10 Screens • Modular Tiles",
    summary: "High-frequency quantitative trading terminal with live order depth and smart tiles.",
    image: "/images/ux/tradex/case-study-preview.png",
  },
  {
    id: "securex",
    num: "03",
    title: "SecureX Zero-Trust Security",
    role: "Cybersecurity UX • SOC Dashboards",
    badge: "Zero-Trust • Tokens",
    summary: "Attack path topology graphs reducing SecOps alert fatigue and speeding triage.",
    image: "/images/ux/projects/secureX.png",
  },
  {
    id: "veronixx",
    num: "04",
    title: "VS Veronixx Storefront & POS",
    role: "Systems Architect • Client Flagship",
    badge: "Production POS & Web",
    summary: "Commercial retail ecosystem uniting web e-commerce, offline SQLite POS, and AI concierge.",
    image: "/images/clients/veronixx/veronixx.png",
  },
];

export default function HomeDirectoryHub() {
  // Helper to grab genuine cover images and item counts from CREATIVE_CATEGORIES
  const getCat = (id: string) => CREATIVE_CATEGORIES.find((c) => c.id === id);

  const primaryDisciplines = [
    {
      title: "Movie Posters & Theatrical Keyart",
      href: "/gallery/posters",
      tag: "Cinema Keyart",
      count: `${getCat("posters")?.items.length || 0} Posters`,
      desc: "Original theatrical one-sheets, chiaroscuro character lighting, and studio billing blocks.",
      image: getCat("posters")?.coverImage || "/images/graphics/my-work/magazine.png",
      accentBorder: "hover:border-red-500/70",
      badgeColor: "text-red-500 bg-red-500/10 border-red-500/30",
    },
    {
      title: "Photo Manipulation & Matte Art",
      href: "/gallery/manipulation",
      tag: "16-Bit Composites",
      count: `${(getCat("manipulation")?.items.length || 0) + (getCat("digital-art")?.items.length || 0)} Works`,
      desc: "Surreal compositing, volumetric color grading, multi-exposure matte environments.",
      image: getCat("manipulation")?.coverImage || "/images/graphics/my-work/magazine1.png",
      accentBorder: "hover:border-purple-500/70",
      badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30",
    },
    {
      title: "Social Media & Commercial Ads",
      href: "/gallery/social",
      tag: "Performance Creatives",
      count: `${(getCat("social")?.items.length || 0) + (getCat("advertising")?.items.length || 0)} Creatives`,
      desc: "High-CTR carousels, campaign grids, YouTube master thumbnails, and commercial keyart.",
      image: getCat("social")?.coverImage || "/images/graphics/my-work/magazine2.png",
      accentBorder: "hover:border-cyan-500/70",
      badgeColor: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30",
    },
    {
      title: "Brand Identity, Logos & Vectors",
      href: "/gallery/branding",
      tag: "Identity Systems",
      count: `${(getCat("branding")?.items.length || 0) + (getCat("logos")?.items.length || 0) + (getCat("illustrator")?.items.length || 0)} Assets`,
      desc: "Corporate guidelines, geometric wordmarks, tri-fold print collateral, and design tokens.",
      image: getCat("branding")?.coverImage || "/images/illustrator/portfolio-cover.png",
      accentBorder: "hover:border-amber-500/70",
      badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/30",
    },
    {
      title: "Motion Graphics, Film & VFX Lab",
      href: "/motion",
      tag: "4K Video & Editing",
      count: "10+ Showreels",
      desc: "Commercial brand spots, movie trailer cuts, 3D CGI tracking, and speed-ramped films.",
      image: "/images/ux/projects/CosmosX.png",
      accentBorder: "hover:border-pink-500/70",
      badgeColor: "text-pink-400 bg-pink-500/10 border-pink-500/30",
    },
    {
      title: "68-Work Graphic & Print Vault",
      href: "/photoshop",
      tag: "Complete Print Archive",
      count: "68 Deliverables",
      desc: "Dedicated search console featuring commercial flyers (scrollable), editorials, and RAW retouching.",
      image: getCat("flyers")?.coverImage || "/images/graphics/my-work/flyer.png",
      accentBorder: "hover:border-emerald-500/70",
      badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
    },
  ];

  return (
    <div className="bg-[#FAFAF7] dark:bg-[#06070A] text-[#111318] dark:text-white font-sans">
      {/* ── SECTION 1: SELECTED UI/UX FLAGSHIPS (LEAN 4-CARD SHOWCASE) ── */}
      <section
        id="work"
        className="py-20 sm:py-24 border-t border-gray-200 dark:border-[#2A3441]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#003882]/10 dark:bg-[#00E5FF]/10 border border-[#003882]/20 dark:border-[#00E5FF]/30 text-[#003882] dark:text-[#00E5FF] text-xs font-mono font-bold uppercase tracking-widest">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Selected Product Work • Top Flagships</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-white">
                UI/UX <span className="text-[#003882] dark:text-[#00E5FF]">Case Studies</span>
              </h2>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                Click any product card to jump straight into its interactive deep-dive case study—problem, research, architecture, Before/After UI, and measurable outcomes.
              </p>
            </div>

            <Link
              href="/ux"
              className="px-5 py-3 rounded-xl bg-[#003882] hover:bg-[#002B66] dark:bg-[#00E5FF] dark:hover:bg-[#00C8E0] text-white dark:text-[#06070A] font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-md transition-all shrink-0"
            >
              <span>All 11 UX Case Studies &amp; Labs</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {FEATURED_UX_FLAGSHIPS.map((proj, idx) => (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <Link
                  href={`/ux?project=${proj.id}`}
                  className="group h-full rounded-3xl overflow-hidden bg-white dark:bg-[#0D111A] border border-gray-200 dark:border-[#2A3441] hover:border-[#003882] dark:hover:border-[#00E5FF] shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0E17]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none" />

                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold text-[#00E5FF] uppercase">
                      #{proj.num} Flagship
                    </div>
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold text-[#F5BA42] uppercase">
                      {proj.badge}
                    </div>
                  </div>

                  <div className="p-6 flex-grow flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#003882] dark:text-[#00E5FF] block mb-1">
                        {proj.role}
                      </span>
                      <h3 className="text-xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-white group-hover:text-[#003882] dark:group-hover:text-[#00E5FF] transition-colors flex items-center justify-between gap-2">
                        <span>{proj.title}</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-1.5 leading-relaxed">
                        {proj.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-gray-100 dark:border-white/10 flex items-center justify-between text-xs font-mono font-bold text-[#003882] dark:text-[#00E5FF] uppercase">
                      <span className="flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" />
                        Open Case Study Page
                      </span>
                      <span>View →</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 2: DISCIPLINE PORTALS (CLICK ANY SECTION TO OPEN ITS PROJECTS) ── */}
      <section
        id="creative-gallery"
        className="py-20 sm:py-24 border-t border-gray-200 dark:border-[#2A3441] bg-gray-50/70 dark:bg-[#080A10]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-mono font-bold uppercase tracking-widest">
                <Palette className="w-3.5 h-3.5" />
                <span>Dedicated Galleries • Zero Homepage Clutter</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-white">
                Explore by <span className="text-gradient-gold">Discipline</span>
              </h2>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                Every project lives cleanly in its own dedicated gallery route. Pick any card below to inspect every project in that category with filters and full-res lightbox.
              </p>
            </div>

            <Link
              href="/gallery"
              className="px-5 py-3 rounded-xl border border-gray-300 dark:border-[#2A3441] bg-white dark:bg-[#111622] hover:border-[#00E5FF] font-extrabold text-xs uppercase tracking-wider text-[#0A0F1D] dark:text-white inline-flex items-center gap-2 shadow-sm transition-all shrink-0"
            >
              <Layers className="w-4 h-4 text-[#00E5FF]" />
              <span>Browse All {CREATIVE_CATEGORIES.length} Rooms</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Primary 6 Discipline Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {primaryDisciplines.map((item, idx) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <Link
                  href={item.href}
                  className={`group h-full rounded-3xl overflow-hidden bg-white dark:bg-[#0D111A] border border-gray-200 dark:border-[#2A3441] ${item.accentBorder} shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0E17]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                    <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-full border text-[10px] font-mono font-bold uppercase backdrop-blur-md ${item.badgeColor}`}>
                      {item.tag}
                    </div>
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/80 border border-white/15 text-[10px] font-mono font-extrabold text-white uppercase">
                      {item.count}
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex-grow flex flex-col justify-between space-y-3">
                    <div>
                      <h3 className="text-lg font-black uppercase tracking-tight text-[#0A0F1D] dark:text-white group-hover:text-[#003882] dark:group-hover:text-[#00E5FF] transition-colors flex items-center justify-between gap-2">
                        <span>{item.title}</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0 opacity-70 group-hover:opacity-100" />
                      </h3>
                      <p className="text-xs text-gray-600 dark:text-gray-300 mt-1.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-gray-100 dark:border-white/10 text-[11px] font-mono font-bold uppercase text-[#003882] dark:text-[#00E5FF] flex items-center justify-between">
                      <span>Open Dedicated Gallery</span>
                      <span>Explore →</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Compact Complete 13-Category Directory Pills (Zero Lost Projects) */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0D111A] border border-gray-200 dark:border-[#2A3441] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#00E5FF]" />
                Direct Links to All {CREATIVE_CATEGORIES.length} Curated Categories
              </span>
              <span className="text-[11px] font-mono text-gray-400">
                Click any discipline to view its full gallery
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {CREATIVE_CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/gallery/${cat.id}`}
                  className="px-3.5 py-2 rounded-xl bg-gray-50 dark:bg-[#131824] border border-gray-200 dark:border-[#2A3441] hover:border-[#003882] dark:hover:border-[#00E5FF] text-xs font-bold text-[#0A0F1D] dark:text-gray-200 hover:text-[#003882] dark:hover:text-[#00E5FF] flex items-center gap-2 transition-all shadow-sm"
                >
                  <span>{cat.title}</span>
                  <span className="px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/10 text-[10px] font-mono text-gray-500 dark:text-gray-400">
                    {cat.items.length}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: EXPERIENCE, SKILLS & AI EXPERIMENTS PORTALS ── */}
      <section className="py-20 border-t border-gray-200 dark:border-[#2A3441]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* About, Timeline & Skill Constellation Portal */}
          <Link
            href="/about"
            className="group p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0D111A] border border-gray-200 dark:border-[#2A3441] hover:border-[#00E5FF] shadow-md hover:shadow-2xl transition-all flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs font-mono font-bold uppercase">
                <Award className="w-3.5 h-3.5" />
                <span>3+ Years • MTech Silver Medal • 10+ Certs</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-white group-hover:text-[#00E5FF] transition-colors flex items-center justify-between">
                <span>About, Career Timeline &amp; Skills</span>
                <ArrowUpRight className="w-5 h-5 shrink-0" />
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                Explore the interactive 8-group Skill Constellation, verified career milestones, teaching &amp; mentorship history (500+ students), and official certifications.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Career Timeline", "Skill Constellation", "Certifications", "Client Trust"].map((tag) => (
                <span key={tag} className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-white/5 text-[11px] font-mono font-bold text-gray-600 dark:text-gray-300">
                  {tag}
                </span>
              ))}
            </div>
          </Link>

          {/* AI Lab, Client Websites & Executive Deck Portal */}
          <Link
            href="/experiments"
            className="group p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0D111A] border border-gray-200 dark:border-[#2A3441] hover:border-[#D4AF37] shadow-md hover:shadow-2xl transition-all flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-mono font-bold uppercase">
                <Cpu className="w-3.5 h-3.5" />
                <span>R&amp;D • Client Web • 26-Slide Deck</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-white group-hover:text-[#D4AF37] transition-colors flex items-center justify-between">
                <span>AI Lab, Live Client Web &amp; Decks</span>
                <ArrowUpRight className="w-5 h-5 shrink-0" />
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                Test live AI prompt workflows, browse deployed client ecosystems (Veronixx POS &amp; web), explore the 26-slide Canva Executive Deck, and inspect the 2020–2026 Design Evolution.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Live AI Lab", "Client Websites", "26-Slide Deck", "2020→2026 Evolution"].map((tag) => (
                <span key={tag} className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-white/5 text-[11px] font-mono font-bold text-gray-600 dark:text-gray-300">
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
