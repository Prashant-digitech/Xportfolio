"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Film,
  Sparkles,
  Layers,
  Share2,
  Bookmark,
  ArrowUpRight,
  Maximize2,
  ZoomIn,
  Eye,
  SlidersHorizontal,
  FolderOpen,
  Palette,
  ExternalLink,
  Flame,
  CheckCircle2,
  FileText
} from "lucide-react";
import { CREATIVE_CATEGORIES } from "@/data/gallery/categories";
import { GalleryCategory, GalleryItem } from "@/data/gallery/types";
import CinematicCategoryGalleryModal from "@/components/CinematicCategoryGalleryModal";
import FlyerScrollOverlay from "@/components/FlyerScrollOverlay";

interface DisciplineSectionsProps {
  onOpenCategory?: (category: GalleryCategory, itemIndex?: number) => void;
}

export default function DisciplineSections({ onOpenCategory }: DisciplineSectionsProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory | null>(null);
  const [galleryModalOpen, setGalleryModalOpen] = useState<boolean>(false);
  const [modalItemIndex, setModalItemIndex] = useState<number>(0);
  const [flyerOverlayOpen, setFlyerOverlayOpen] = useState<boolean>(false);

  // Helper to find category by id
  const getCategory = (catId: string): GalleryCategory | undefined => {
    return CREATIVE_CATEGORIES.find((c) => c.id === catId);
  };

  const handleOpenDisciplineModal = (catId: string, itemIdx = 0) => {
    const cat = getCategory(catId);
    if (cat) {
      if (onOpenCategory) {
        onOpenCategory(cat, itemIdx);
      } else {
        setSelectedCategory(cat);
        setModalItemIndex(itemIdx);
        setGalleryModalOpen(true);
      }
    }
  };

  const handleOpenItem = (catId: string, itemId: string) => {
    const cat = getCategory(catId);
    if (cat) {
      const idx = cat.items.findIndex((it) => it.id === itemId);
      handleOpenDisciplineModal(catId, idx >= 0 ? idx : 0);
    }
  };

  // Section Refs for Scroll In-View triggers
  const postersRef = useRef<HTMLElement>(null);
  const manipRef = useRef<HTMLElement>(null);
  const socialRef = useRef<HTMLElement>(null);
  const brandRef = useRef<HTMLElement>(null);

  const postersInView = useInView(postersRef, { once: true, margin: "-60px" });
  const manipInView = useInView(manipRef, { once: true, margin: "-60px" });
  const socialInView = useInView(socialRef, { once: true, margin: "-60px" });
  const brandInView = useInView(brandRef, { once: true, margin: "-60px" });

  // Categories references
  const postersCat = getCategory("posters");
  const manipCat = getCategory("manipulation");
  const digitalArtCat = getCategory("digital-art");
  const socialCat = getCategory("social");
  const advertisingCat = getCategory("advertising");
  const brandCat = getCategory("branding");
  const logosCat = getCategory("logos");

  return (
    <div className="relative bg-[#FAFAF7] dark:bg-[#06070A] text-[#111318] dark:text-white transition-colors duration-300 font-sans">
      
      {/* ────────────────────────────────────────────────────────────
          01. DEDICATED SECTION: MOVIE POSTERS & THEATRICAL KEYART
          ID: #movie-posters
      ──────────────────────────────────────────────────────────── */}
      <section
        id="movie-posters"
        ref={postersRef}
        className="py-20 sm:py-28 relative border-t border-gray-200 dark:border-[#2A3441] overflow-hidden"
      >
        {/* Subtle Ambient Light Glow */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#FF4500]/5 dark:bg-[#FF4500]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 right-0 w-80 h-80 bg-[#00E5FF]/5 dark:bg-[#00E5FF]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 border-b border-gray-200 dark:border-white/10 pb-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-mono font-bold tracking-widest uppercase">
                <Film className="w-3.5 h-3.5" />
                <span>THEATRICAL CINEMA • KEYART &amp; BILLING BLOCKS</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]">
                Movie Posters &amp;{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-amber-500 to-amber-300">
                  Theatrical Keyart
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
                Theatrical cinema one-sheets crafted with bespoke title typography, chiaroscuro lighting, floating atmospheric embers, character keying, and standard studio billing blocks.
              </p>
            </div>

            {/* Quick Action Controls */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={() => handleOpenDisciplineModal("posters", 0)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-lg shadow-red-500/20 hover:scale-105 transition-all cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Open Posters Gallery ({postersCat?.items.length || 9} Works)</span>
              </button>
              <Link
                href="/photoshop?cat=posters"
                className="px-4 py-2.5 rounded-xl bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-red-500 text-[#1E293B] dark:text-[#CBD5E1] hover:text-red-500 font-bold text-xs uppercase tracking-wider flex items-center space-x-1.5 transition-colors"
              >
                <span>Photoshop Vault</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Curated Grid of Theatrical Posters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {(postersCat?.items || []).slice(0, 8).map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={postersInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                onClick={() => handleOpenItem("posters", item.id)}
                className="group relative rounded-2xl overflow-hidden bg-white dark:bg-[#111622] border border-gray-200 dark:border-[#222B3B] hover:border-red-500/80 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col cursor-pointer"
              >
                {/* Poster Aspect Ratio (2:3 or 16:10 Portrait Format) */}
                <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#0A0D14]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-500 ease-out brightness-[0.95] contrast-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                  {/* Top Corner Badge */}
                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-md border border-white/20 text-[9px] font-mono font-bold uppercase tracking-wider text-amber-400">
                    {item.specs ? item.specs.split("•")[0]?.trim() : "27×40 ONE-SHEET"}
                  </div>

                  {/* Hover Inspect Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="px-3.5 py-1.5 rounded-lg bg-black/80 border border-red-500 text-white font-extrabold text-[11px] uppercase tracking-wider flex items-center space-x-1.5 shadow-xl scale-95 group-hover:scale-100 transition-transform">
                      <ZoomIn className="w-3.5 h-3.5 text-red-400" />
                      <span>Inspect Poster</span>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 flex-grow flex flex-col justify-between space-y-2">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-red-500 dark:text-red-400 uppercase tracking-widest block mb-1">
                      {item.role || "THEATRICAL POSTER ART"}
                    </span>
                    <h3 className="font-black text-sm sm:text-base text-[#0A0F1D] dark:text-white uppercase tracking-tight group-hover:text-red-500 transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#1E293B] dark:text-[#94A3B8] line-clamp-2 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-gray-100 dark:border-white/10 flex items-center justify-between text-[11px] font-bold text-red-500">
                    <span>VIEW HIGH-RES ONE-SHEET</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Section Action Prompt */}
          <div className="mt-10 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-red-500/10 via-amber-500/5 to-transparent border border-red-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3 text-center sm:text-left">
              <Film className="w-5 h-5 text-red-500 shrink-0 hidden sm:block" />
              <p className="text-xs sm:text-sm text-[#1E293B] dark:text-[#E2E8F0] font-semibold">
                Producing an indie film, documentary, or commercial release? Commission bespoke theatrical one-sheets, studio billing blocks, and festival promotional keyart.
              </p>
            </div>
            <a
              href="#contact"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white text-xs font-black uppercase tracking-wider shrink-0 transition-transform hover:scale-105 shadow-md flex items-center justify-center space-x-1.5 text-center"
            >
              <span>Commission Keyart</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>

        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────
          02. DEDICATED SECTION: PHOTO MANIPULATION & SURREAL MATTE ART
          ID: #photo-manipulation
      ──────────────────────────────────────────────────────────── */}
      <section
        id="photo-manipulation"
        ref={manipRef}
        className="py-20 sm:py-28 relative border-t border-gray-200 dark:border-[#2A3441] overflow-hidden bg-gray-50/50 dark:bg-[#07090F]"
      >
        {/* Subtle Ambient Aura */}
        <div className="absolute top-1/3 -right-32 w-96 h-96 bg-[#8B5CF6]/5 dark:bg-[#8B5CF6]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#00E5FF]/5 dark:bg-[#00E5FF]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 border-b border-gray-200 dark:border-white/10 pb-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-mono font-bold tracking-widest uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>COMPOSITING &amp; MATTE PAINTING • 16-BIT RAW</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]">
                Photo Manipulation &amp;{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400">
                  Surreal Matte Art
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
                Multi-source lighting integration, volumetric environmental passes, non-destructive layer masking, fine-art digital painting, and surreal conceptual dreamscapes.
              </p>
            </div>

            {/* Quick Action Controls */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={() => handleOpenDisciplineModal("manipulation", 0)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-lg shadow-purple-500/20 hover:scale-105 transition-all cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Open Manipulation Gallery ({manipCat?.items.length || 14} Works)</span>
              </button>
              <button
                onClick={() => handleOpenDisciplineModal("digital-art", 0)}
                className="px-4 py-2.5 rounded-xl bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-purple-500 text-[#1E293B] dark:text-[#CBD5E1] hover:text-purple-500 font-bold text-xs uppercase tracking-wider flex items-center space-x-1.5 transition-colors cursor-pointer"
              >
                <Palette className="w-3.5 h-3.5" />
                <span>Digital Art Suite ({digitalArtCat?.items.length || 9})</span>
              </button>
              <Link
                href="/photoshop?cat=compositing"
                className="px-4 py-2.5 rounded-xl bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-purple-500 text-[#1E293B] dark:text-[#CBD5E1] hover:text-purple-500 font-bold text-xs uppercase tracking-wider flex items-center space-x-1.5 transition-colors"
              >
                <span>Photoshop Vault</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Curated Grid of Photo Manipulation & Matte Painting */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {(manipCat?.items || []).slice(0, 9).map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={manipInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => handleOpenItem("manipulation", item.id)}
                className="group relative rounded-2xl overflow-hidden bg-white dark:bg-[#111622] border border-gray-200 dark:border-[#222B3B] hover:border-purple-500/80 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col cursor-pointer"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0D14]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-500 ease-out brightness-[0.95] contrast-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-md border border-white/20 text-[9px] font-mono font-bold uppercase tracking-wider text-purple-300">
                    {item.specs ? item.specs.split("•")[0]?.trim() : "16-BIT COMPOSITE"}
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="px-3.5 py-1.5 rounded-lg bg-black/80 border border-purple-500 text-white font-extrabold text-[11px] uppercase tracking-wider flex items-center space-x-1.5 shadow-xl scale-95 group-hover:scale-100 transition-transform">
                      <ZoomIn className="w-3.5 h-3.5 text-purple-400" />
                      <span>Inspect Composite</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 flex-grow flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-purple-500 dark:text-purple-400 uppercase tracking-widest block mb-1">
                      {item.role || "MATTE PAINTING / COMPOSITING"}
                    </span>
                    <h3 className="font-black text-base sm:text-lg text-[#0A0F1D] dark:text-white uppercase tracking-tight group-hover:text-purple-500 transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#1E293B] dark:text-[#94A3B8] line-clamp-2 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-gray-100 dark:border-white/10 flex items-center justify-between text-[11px] font-bold text-purple-500">
                    <span>EXPLORE MATTE STUDY</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Section Action Prompt */}
          <div className="mt-10 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-purple-500/10 via-cyan-500/5 to-transparent border border-purple-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3 text-center sm:text-left">
              <Sparkles className="w-5 h-5 text-purple-400 shrink-0 hidden sm:block" />
              <p className="text-xs sm:text-sm text-[#1E293B] dark:text-[#E2E8F0] font-semibold">
                Looking for high-concept surreal composites, 16-bit matte paintings, or fine-art album artwork with volumetric atmosphere?
              </p>
            </div>
            <a
              href="#contact"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white text-xs font-black uppercase tracking-wider shrink-0 transition-transform hover:scale-105 shadow-md flex items-center justify-center space-x-1.5 text-center"
            >
              <span>Start Visual Project</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>

        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────
          03. DEDICATED SECTION: SOCIAL MEDIA & PERFORMANCE CAMPAIGNS
          ID: #social-media
      ──────────────────────────────────────────────────────────── */}
      <section
        id="social-media"
        ref={socialRef}
        className="py-20 sm:py-28 relative border-t border-gray-200 dark:border-[#2A3441] overflow-hidden"
      >
        {/* Subtle Ambient Aura */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#00E5FF]/5 dark:bg-[#00E5FF]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 right-0 w-80 h-80 bg-[#10B981]/5 dark:bg-[#10B981]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 border-b border-gray-200 dark:border-white/10 pb-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-mono font-bold tracking-widest uppercase">
                <Share2 className="w-3.5 h-3.5" />
                <span>PERFORMANCE MARKETING • HIGH-CTR CREATIVES</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]">
                Social Media &amp;{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400">
                  Performance Campaigns
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
                Thumb-stopping multi-platform ad creative suites, 9-grid narrative Instagram storytelling, YouTube master video thumbnails, and conversion-optimized commercial campaigns.
              </p>
            </div>

            {/* Quick Action Controls */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0 w-full sm:w-auto">
              <button
                onClick={() => handleOpenDisciplineModal("social", 0)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg shadow-cyan-500/20 hover:scale-105 transition-all cursor-pointer text-center"
              >
                <Maximize2 className="w-3.5 h-3.5 shrink-0" />
                <span>Open Social Media Gallery ({socialCat?.items.length || 6} Works)</span>
              </button>
              <button
                onClick={() => handleOpenDisciplineModal("advertising", 0)}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-cyan-500 text-[#1E293B] dark:text-[#CBD5E1] hover:text-cyan-500 font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-colors cursor-pointer text-center"
              >
                <Layers className="w-3.5 h-3.5 shrink-0" />
                <span>Commercial Ads ({advertisingCat?.items.length || 12})</span>
              </button>
              <Link
                href="/photoshop?cat=social"
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-cyan-500 text-[#1E293B] dark:text-[#CBD5E1] hover:text-cyan-500 font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-colors text-center"
              >
                <span>Photoshop Vault</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </Link>
            </div>
          </div>

          {/* Curated Grid of Social Media & Performance Ad Creatives */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Merge social items and featured commercial ads for maximum richness */}
            {[...(socialCat?.items || []), ...(advertisingCat?.items || []).slice(0, 3)].slice(0, 6).map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={socialInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => {
                  const targetCat = (socialCat?.items || []).some(s => s.id === item.id) ? "social" : "advertising";
                  handleOpenItem(targetCat, item.id);
                }}
                className="group relative rounded-2xl overflow-hidden bg-white dark:bg-[#111622] border border-gray-200 dark:border-[#222B3B] hover:border-cyan-500/80 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col cursor-pointer"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0D14]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-500 ease-out brightness-[0.95] contrast-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-md border border-white/20 text-[9px] font-mono font-bold uppercase tracking-wider text-cyan-300">
                    {item.specs ? item.specs.split("•")[0]?.trim() : "RETINA OPTIMIZED"}
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="px-3.5 py-1.5 rounded-lg bg-black/80 border border-cyan-500 text-white font-extrabold text-[11px] uppercase tracking-wider flex items-center space-x-1.5 shadow-xl scale-95 group-hover:scale-100 transition-transform">
                      <ZoomIn className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Inspect Campaign</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 flex-grow flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-cyan-500 dark:text-cyan-400 uppercase tracking-widest block mb-1">
                      {item.role || "SOCIAL & PERFORMANCE MARKETING"}
                    </span>
                    <h3 className="font-black text-base sm:text-lg text-[#0A0F1D] dark:text-white uppercase tracking-tight group-hover:text-cyan-500 transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#1E293B] dark:text-[#94A3B8] line-clamp-2 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-gray-100 dark:border-white/10 flex items-center justify-between text-[11px] font-bold text-cyan-500">
                    <span>VIEW CAMPAIGN MATRIX</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Section Action Prompt */}
          <div className="mt-10 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-cyan-500/10 via-emerald-500/5 to-transparent border border-cyan-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3 text-center sm:text-left">
              <Share2 className="w-5 h-5 text-cyan-400 shrink-0 hidden sm:block" />
              <p className="text-xs sm:text-sm text-[#1E293B] dark:text-[#E2E8F0] font-semibold">
                Scaling your direct-to-consumer brand? Upgrade your CTR with custom 9-grid Instagram stories, YouTube master video thumbnails, and high-converting ad units.
              </p>
            </div>
            <a
              href="#contact"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-black uppercase tracking-wider shrink-0 transition-transform hover:scale-105 shadow-md flex items-center justify-center space-x-1.5 text-center"
            >
              <span>Book Campaign Suite</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>

        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────
          04. DEDICATED SECTION: BRAND IDENTITY & VECTOR SYSTEMS
          ID: #brand-identity
      ──────────────────────────────────────────────────────────── */}
      <section
        id="brand-identity"
        ref={brandRef}
        className="py-20 sm:py-28 relative border-t border-gray-200 dark:border-[#2A3441] overflow-hidden bg-gray-50/50 dark:bg-[#07090F]"
      >
        {/* Subtle Ambient Aura */}
        <div className="absolute top-1/3 -right-32 w-96 h-96 bg-[#D4AF37]/5 dark:bg-[#D4AF37]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#3B82F6]/5 dark:bg-[#3B82F6]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 border-b border-gray-200 dark:border-white/10 pb-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-mono font-bold tracking-widest uppercase">
                <Bookmark className="w-3.5 h-3.5" />
                <span>CORPORATE SYSTEMS • LOGOS &amp; GUIDELINES</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]">
                Brand Identity &amp;{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-200">
                  Vector Systems
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
                Enterprise identity manuals, mathematical logo marks, custom wordmarks, 3D architectural mockups, corporate stationery, and precision vector design systems.
              </p>
            </div>

            {/* Quick Action Controls */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0 w-full sm:w-auto">
              <button
                onClick={() => handleOpenDisciplineModal("branding", 0)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg shadow-amber-500/20 hover:scale-105 transition-all cursor-pointer text-center"
              >
                <Maximize2 className="w-3.5 h-3.5 shrink-0" />
                <span>Open Brand Identity Lab ({brandCat?.items.length || 5} Works)</span>
              </button>
              <button
                onClick={() => handleOpenDisciplineModal("logos", 0)}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-amber-500 text-[#1E293B] dark:text-[#CBD5E1] hover:text-amber-500 font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-colors cursor-pointer text-center"
              >
                <Palette className="w-3.5 h-3.5 shrink-0" />
                <span>Logo Folio ({logosCat?.items.length || 7})</span>
              </button>
              <button
                onClick={() => setFlyerOverlayOpen(true)}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-amber-500 text-[#1E293B] dark:text-[#CBD5E1] hover:text-amber-500 font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-colors cursor-pointer text-center"
              >
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span>Scroll Flyers</span>
              </button>
            </div>
          </div>

          {/* Curated Grid of Brand Identity & Logos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {[...(brandCat?.items || []), ...(logosCat?.items || [])].slice(0, 8).map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={brandInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => {
                  const targetCat = (brandCat?.items || []).some(b => b.id === item.id) ? "branding" : "logos";
                  handleOpenItem(targetCat, item.id);
                }}
                className="group relative rounded-2xl overflow-hidden bg-white dark:bg-[#111622] border border-gray-200 dark:border-[#222B3B] hover:border-amber-500/80 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col cursor-pointer"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#0A0D14]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-500 ease-out brightness-[0.95] contrast-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-md border border-white/20 text-[9px] font-mono font-bold uppercase tracking-wider text-amber-300">
                    {item.specs ? item.specs.split("•")[0]?.trim() : "VECTOR SYSTEM"}
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="px-3.5 py-1.5 rounded-lg bg-black/80 border border-amber-500 text-white font-extrabold text-[11px] uppercase tracking-wider flex items-center space-x-1.5 shadow-xl scale-95 group-hover:scale-100 transition-transform">
                      <ZoomIn className="w-3.5 h-3.5 text-amber-400" />
                      <span>Inspect System</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 flex-grow flex flex-col justify-between space-y-2">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-amber-500 dark:text-amber-400 uppercase tracking-widest block mb-1">
                      {item.role || "BRAND IDENTITY ARCHITECTURE"}
                    </span>
                    <h3 className="font-black text-sm sm:text-base text-[#0A0F1D] dark:text-white uppercase tracking-tight group-hover:text-amber-500 transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#1E293B] dark:text-[#94A3B8] line-clamp-2 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-gray-100 dark:border-white/10 flex items-center justify-between text-[11px] font-bold text-amber-500">
                    <span>EXPLORE SPECIFICATION</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Section Action Prompt */}
          <div className="mt-10 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-yellow-500/5 to-transparent border border-amber-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3 text-center sm:text-left">
              <Bookmark className="w-5 h-5 text-amber-400 shrink-0 hidden sm:block" />
              <p className="text-xs sm:text-sm text-[#1E293B] dark:text-[#E2E8F0] font-semibold">
                Launching a new corporate venture? Commission mathematical vector marks, brand token architecture, typography hierarchy, and complete stationery collateral.
              </p>
            </div>
            <a
              href="#contact"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-white text-xs font-black uppercase tracking-wider shrink-0 transition-transform hover:scale-105 shadow-md flex items-center justify-center space-x-1.5 text-center"
            >
              <span>Request Brand Architecture</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>

        </div>
      </section>

      {/* ── Cinematic Category Gallery Overlay Modal ── */}
      <CinematicCategoryGalleryModal
        category={selectedCategory}
        isOpen={galleryModalOpen}
        onClose={() => setGalleryModalOpen(false)}
        initialItemIndex={modalItemIndex}
        onOpenScrollableFlyer={() => {
          setGalleryModalOpen(false);
          setFlyerOverlayOpen(true);
        }}
      />

      {/* ── Continuous Vertical Scrollable Flyer Overlay ── */}
      <FlyerScrollOverlay
        isOpen={flyerOverlayOpen}
        onClose={() => setFlyerOverlayOpen(false)}
        initialFlyerIndex={0}
      />
    </div>
  );
}
