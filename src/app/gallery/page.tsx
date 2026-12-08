"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { Palette, ArrowUpRight, Layers, Sparkles, Search } from "lucide-react";
import { CREATIVE_CATEGORIES } from "@/data/gallery/categories";
import Breadcrumbs from "@/components/Breadcrumbs";
import SmartProjectFinder from "@/components/SmartProjectFinder";
import FlyInCard from "@/components/motion/FlyInCard";
import StarLightningCard from "@/components/motion/StarLightningCard";
import { trackEvent } from "@/utils/telemetry";

const PortfolioConstellation = dynamic(
  () => import("@/components/PortfolioConstellation"),
  { ssr: false }
);

export default function AllGalleriesPage() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [query, setQuery] = useState("");

  const filteredCategories = CREATIVE_CATEGORIES.filter((c) => {
    const matchesTab =
      activeFilter === "all" ||
      (activeFilter === "print" && ["magazine", "flyers", "collateral", "illustrator"].includes(c.id)) ||
      (activeFilter === "brand" && ["branding", "logos", "decks", "illustrator"].includes(c.id)) ||
      (activeFilter === "visual" && ["posters", "manipulation", "digital-art", "retouching"].includes(c.id)) ||
      (activeFilter === "commercial" && ["advertising", "social"].includes(c.id));

    if (!matchesTab) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      c.title.toLowerCase().includes(q) ||
      c.subtitle.toLowerCase().includes(q) ||
      c.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  const totalWorks = CREATIVE_CATEGORIES.reduce((acc, c) => acc + c.items.length, 0);

  return (
    <div className="min-h-screen pt-20 pb-24 bg-[#FAFAF7] dark:bg-[#06070A] text-[#111318] dark:text-white font-sans overflow-x-clip">
      <Breadcrumbs items={[{ label: "Creative Galleries" }]} backHref="/" backLabel="Home" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-12">
        <header className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-[#003882]/20 dark:border-[#00E5FF]/30 bg-[#003882]/10 dark:bg-[#00E5FF]/10 text-xs font-mono font-bold tracking-widest text-[#003882] dark:text-[#00E5FF] uppercase">
            <Palette className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{CREATIVE_CATEGORIES.length} EXHIBITION ROOMS • {totalWorks}+ CURATED WORKS</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]">
            Creative Work{" "}
            <span className="text-[#003882] dark:text-[#00E5FF]">Directories</span>
          </h1>

          <p className="text-sm sm:text-base text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
            Every discipline organized into its own clean gallery route. Click any exhibition room to open all projects in that category with search, tool filters, and fullscreen inspection.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {[
              { id: "all", label: `All ${CREATIVE_CATEGORIES.length} Disciplines` },
              { id: "commercial", label: "Commercial & Social" },
              { id: "visual", label: "Posters, Matte & Art" },
              { id: "print", label: "Editorial & Print Flyers" },
              { id: "brand", label: "Brand, Logos & Decks" },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => {
                  setActiveFilter(f.id);
                  trackEvent("gallery_filter", f.label, "/gallery");
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeFilter === f.id
                    ? "bg-[#003882] text-white dark:bg-[#00E5FF] dark:text-[#06070A] shadow-md"
                    : "bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] text-[#1E293B] dark:text-[#CBD5E1] hover:border-[#003882] dark:hover:border-[#00E5FF]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="relative max-w-md mx-auto pt-2">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-0.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find a discipline (e.g. Posters, Branding, Social)..."
              aria-label="Filter disciplines"
              className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#111622] border border-gray-200 dark:border-[#2A3441] text-xs sm:text-sm focus:outline-none focus:border-[#00E5FF]"
            />
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredCategories.map((cat, idx) => (
            <FlyInCard key={cat.id} index={idx} className="h-full">
              <StarLightningCard accent="gold" className="h-full rounded-3xl">
                <Link
                  href={`/gallery/${cat.id}`}
                  className="group relative h-full rounded-3xl overflow-hidden bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-[#003882] dark:hover:border-[#00E5FF]/80 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0E17]">
                    <Image
                      src={cat.coverImage}
                      alt={`${cat.title} Cover`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono font-bold uppercase tracking-wider text-white flex items-center space-x-1.5">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cat.accent }} />
                      <span>{cat.discipline.split(" / ")[0]}</span>
                    </div>

                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#00E5FF]/90 text-[#06070A] text-[10px] font-mono font-extrabold uppercase tracking-wider shadow-md">
                      {cat.items.length} {cat.id === "decks" ? "SLIDES" : "WORKS"}
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex-grow flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest block mb-1">
                        {cat.discipline}
                      </span>
                      <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-white group-hover:text-[#003882] dark:group-hover:text-[#00E5FF] transition-colors flex items-center justify-between gap-2">
                        <span>{cat.title}</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </h2>
                      <p className="text-xs text-gray-600 dark:text-gray-300 mt-1.5 line-clamp-2 leading-relaxed">
                        {cat.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-gray-100 dark:border-white/10 flex items-center justify-between text-[11px] font-mono font-bold text-[#003882] dark:text-[#00E5FF] uppercase">
                      <span className="flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5" />
                        Open Dedicated Gallery
                      </span>
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              </StarLightningCard>
            </FlyInCard>
          ))}
        </div>

        <PortfolioConstellation />

        <SmartProjectFinder />
      </div>
    </div>
  );
}
