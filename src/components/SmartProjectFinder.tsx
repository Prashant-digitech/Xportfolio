"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Compass, ArrowUpRight, Sparkles, Layers } from "lucide-react";
import { uxProjectsList } from "@/data/uxProjects";
import { CREATIVE_CATEGORIES } from "@/data/gallery/categories";
import { trackEvent } from "@/utils/telemetry";
import FlyInCard from "@/components/motion/FlyInCard";
import StarLightningCard from "@/components/motion/StarLightningCard";

interface FinderTrack {
  id: string;
  label: string;
  tagline: string;
  exploreHref: string;
  exploreLabel: string;
}

interface RecommendedWork {
  id: string;
  title: string;
  subtitle: string;
  discipline: string;
  image: string;
  href: string;
  badge: string;
}

const FINDER_TRACKS: FinderTrack[] = [
  {
    id: "ui-ux",
    label: "UI/UX Design",
    tagline: "Product systems, fintech dashboards, AI astrology & POS design architectures.",
    exploreHref: "/ux",
    exploreLabel: `Explore All ${uxProjectsList.length} UI/UX Projects`,
  },
  {
    id: "graphic-design",
    label: "Graphic Design",
    tagline: "Editorial magazine spreads, vector illustration, print flyers & campaign collateral.",
    exploreHref: "/gallery",
    exploreLabel: "Browse Graphic Directories",
  },
  {
    id: "brand-identity",
    label: "Brand Identity",
    tagline: "Corporate identity systems, mark construction, pitch decks & cohesive visual guidelines.",
    exploreHref: "/gallery/branding",
    exploreLabel: "Open Brand Identity Room",
  },
  {
    id: "movie-posters",
    label: "Movie Posters",
    tagline: "Theatrical key art, billing-block typography, atmospheric color grading & keyframe drama.",
    exploreHref: "/gallery/posters",
    exploreLabel: "Open Movie Posters Gallery",
  },
  {
    id: "photo-manipulation",
    label: "Photo Manipulation",
    tagline: "Surreal composite matte painting, lighting integration, retouching & digital art.",
    exploreHref: "/gallery/manipulation",
    exploreLabel: "Open Photo Manipulation Room",
  },
  {
    id: "social-media",
    label: "Social Media Creatives",
    tagline: "High-conversion social campaigns, carousel creatives, banners & performance ad visuals.",
    exploreHref: "/gallery/social",
    exploreLabel: "Open Social Creatives Room",
  },
  {
    id: "motion-graphics",
    label: "Motion Graphics",
    tagline: "Vector kinetic systems, brand commercials, HUD telemetry & 4K motion identity films.",
    exploreHref: "/motion",
    exploreLabel: "Enter Motion & Film Lab",
  },
  {
    id: "video-vfx",
    label: "Video Editing & VFX",
    tagline: "4K showreels, 3D camera tracking, green-screen keying, trailers & DaVinci color suites.",
    exploreHref: "/motion",
    exploreLabel: "Watch 4K Video & VFX Lab",
  },
  {
    id: "ai-experiments",
    label: "AI Experiments",
    tagline: "Live OpenRouter LLM UI synthesis prototypes, AI-native UX workflows & client web apps.",
    exploreHref: "/experiments",
    exploreLabel: "Open AI & Client Lab",
  },
];

function getCatItems(catId: string, limit = 2): RecommendedWork[] {
  const cat = CREATIVE_CATEGORIES.find((c) => c.id === catId);
  if (!cat) return [];
  return cat.items.slice(0, limit).map((item) => ({
    id: `${cat.id}-${item.id}`,
    title: item.title,
    subtitle: item.description,
    discipline: cat.title,
    image: item.image,
    href: `/gallery/${cat.id}`,
    badge: item.year || cat.discipline,
  }));
}

export default function SmartProjectFinder() {
  const [selectedTrackId, setSelectedTrackId] = useState<string>("ui-ux");

  const activeTrack = FINDER_TRACKS.find((t) => t.id === selectedTrackId) || FINDER_TRACKS[0];

  const recommendations: RecommendedWork[] = useMemo(() => {
    switch (selectedTrackId) {
      case "ui-ux": {
        const ids = ["deepastro", "tradex", "futuremind", "veronixx"];
        return uxProjectsList
          .filter((p) => ids.includes(p.id))
          .map((p) => ({
            id: p.id,
            title: p.title,
            subtitle: p.summary,
            discipline: p.subtitle,
            image: p.image,
            href: `/ux?project=${p.id}`,
            badge: p.credibilityBadge || "UX Case Study",
          }));
      }
      case "graphic-design":
        return [
          ...getCatItems("magazine", 1),
          ...getCatItems("advertising", 1),
          ...getCatItems("illustrator", 1),
          ...getCatItems("flyers", 1),
        ];
      case "brand-identity":
        return [
          ...getCatItems("branding", 2),
          ...getCatItems("logos", 1),
          ...getCatItems("decks", 1),
        ];
      case "movie-posters":
        return getCatItems("posters", 4);
      case "photo-manipulation":
        return [
          ...getCatItems("manipulation", 2),
          ...getCatItems("retouching", 1),
          ...getCatItems("digital-art", 1),
        ];
      case "social-media":
        return [...getCatItems("social", 2), ...getCatItems("advertising", 2)];
      case "motion-graphics":
        return [
          {
            id: "graphics-showreel",
            title: "Motion Graphics & Brand Showreel",
            subtitle: "Vector icon animation, corporate visual systems, packaging & kinetic brand collateral.",
            discipline: "Motion Graphics & Brand",
            image: "/images/graphics_showreel_thumbnail.jpg",
            href: "/motion",
            badge: "01:10 • 4K Motion",
          },
          {
            id: "brand-showreel",
            title: "PRASOLAR // Brand Commercial 4K",
            subtitle: "Futuristic clean-energy brand commercial with smart-grid telemetry & 3D camera sweeps.",
            discipline: "Brand Commercial Film",
            image: "/images/brand_showreel_thumbnail.png",
            href: "/motion",
            badge: "00:40 • 3D VFX",
          },
          {
            id: "portfolio-showreel",
            title: "Portfolio Showreel 4K",
            subtitle: "Master editing & motion reel with rhythmic pacing, kinetic titles & Rec.709 color grading.",
            discipline: "Master Showreel",
            image: "/images/portfolio_showreel_thumbnail.png",
            href: "/motion",
            badge: "01:10 • Master Reel",
          },
        ];
      case "video-vfx":
        return [
          {
            id: "vfx-showreel",
            title: "VFX & CGI Showreel 4K",
            subtitle: "3D camera tracking, green screen keying, particle simulations & matte painting composites.",
            discipline: "Visual Effects & Compositing",
            image: "/images/vfx_showreel_thumbnail.png",
            href: "/motion",
            badge: "01:40 • 4K VFX",
          },
          {
            id: "avatar-trailer",
            title: "Avatar: Rise of the Dragon // 4K Trailer",
            subtitle: "Sci-fi teaser mashup with 3D CGI compositing, spatial audio & multi-pass atmospheric VFX.",
            discipline: "Sci-Fi Fantasy Teaser",
            image: "/images/avatar_trailer_thumbnail.png",
            href: "/motion",
            badge: "00:30 • 4K Trailer",
          },
          {
            id: "witch-trailer",
            title: "Witch // 4K Movie Trailer",
            subtitle: "Dark fantasy teaser featuring suspense sound design & Hollywood title motion.",
            discipline: "Dark Fantasy Teaser",
            image: "/images/witch_trailer_thumbnail.png",
            href: "/motion",
            badge: "00:11 • Teaser",
          },
          {
            id: "travel-showreel",
            title: "Travel Showreel 4K",
            subtitle: "Atmospheric DaVinci Resolve grading, speed ramping & stabilized aerial cinematography.",
            discipline: "Cinematic Travel Film",
            image: "/images/travel_showreel_thumbnail.png",
            href: "/motion",
            badge: "00:30 • Color Suite",
          },
        ];
      case "ai-experiments":
        return [
          {
            id: "exp-ui-synthesis",
            title: "Context-Aware UI Synthesis",
            subtitle: "Live OpenRouter prompt experiment generating responsive CSS variable component systems.",
            discipline: "Interactive AI Sandbox",
            image: "/images/decks/graphic-design-ai-demo/image-1-1.jpg",
            href: "/experiments#lab",
            badge: "Live AI API",
          },
          {
            id: "exp-deepastro",
            title: "DeepAstro AI Astrology Engine",
            subtitle: "Dual-sided Vedic wisdom platform pairing human clarity with AI chart interpretation.",
            discipline: "AI Consumer Product UX",
            image: "/images/ux/deepastro/DeepAstro-page-01.png",
            href: "/ux?project=deepastro",
            badge: "16 Case Boards",
          },
          {
            id: "exp-veronixx",
            title: "Veronixx Storefront & POS System",
            subtitle: "Production e-commerce platform & ESC/POS hardware dashboard built in Next.js.",
            discipline: "Full-Stack Client Product",
            image: "/images/clients/veronixx/veronixx-web-banner.png",
            href: "/experiments#websites",
            badge: "Production Web",
          },
        ];
      default:
        return [];
    }
  }, [selectedTrackId]);

  const handleSelectTrack = (track: FinderTrack) => {
    setSelectedTrackId(track.id);
    trackEvent("finder_select", track.label);
  };

  return (
    <section
      aria-labelledby="smart-finder-heading"
      className="py-14 sm:py-16 border-t border-gray-200 dark:border-[#2A3441] bg-white dark:bg-[#080B12] transition-colors overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#003882]/10 dark:bg-[#00E5FF]/10 border border-[#003882]/25 dark:border-[#00E5FF]/30 text-[#003882] dark:text-[#00E5FF] text-xs font-mono font-bold uppercase tracking-widest">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Smart Project Finder • Zero Guesswork</span>
            </div>
            <h2
              id="smart-finder-heading"
              className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]"
            >
              What Would You Like To{" "}
              <span className="text-[#003882] dark:text-[#00E5FF]">Explore?</span>
            </h2>
            <p className="text-sm text-gray-600 dark:text-[#94A3B8] leading-relaxed">
              Select a creative discipline below to surface verified projects from the real archive and jump directly to the full case study, exhibition room, or 4K reel.
            </p>
          </div>

          <Link
            href={activeTrack.exploreHref}
            onClick={() => trackEvent("project_open", activeTrack.exploreLabel, activeTrack.exploreHref)}
            className="px-5 py-3 min-h-[44px] rounded-xl bg-[#003882] hover:bg-[#002B66] dark:bg-[#00E5FF] dark:hover:bg-[#00C8E0] text-white dark:text-[#06070A] font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-md transition-all shrink-0 self-start lg:self-auto"
          >
            <Layers className="w-4 h-4" aria-hidden="true" />
            <span>{activeTrack.exploreLabel}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* 9 Interactive Track Selectors */}
        <div
          role="group"
          aria-label="Choose a creative discipline"
          className="flex flex-wrap gap-2"
        >
          {FINDER_TRACKS.map((track) => {
            const active = track.id === selectedTrackId;
            return (
              <button
                key={track.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectTrack(track)}
                className={`px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-mono font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                  active
                    ? "bg-[#003882] border-[#003882] text-white dark:bg-[#00E5FF] dark:border-[#00E5FF] dark:text-[#06070A] shadow-md"
                    : "bg-gray-50 dark:bg-[#111827] border-gray-200 dark:border-[#2A3441] text-[#1E293B] dark:text-[#CBD5E1] hover:border-[#003882] dark:hover:border-[#00E5FF]"
                }`}
              >
                {track.label}
              </button>
            );
          })}
        </div>

        {/* Live Status & Recommendations */}
        <div className="space-y-4">
          <div
            aria-live="polite"
            className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-[#111827]/70 border border-gray-200 dark:border-[#2A3441] text-xs font-mono"
          >
            <span className="text-[#0A0F1D] dark:text-[#E2E8F0] flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#003882] dark:text-[#00E5FF]" aria-hidden="true" />
              <strong>{activeTrack.label}:</strong> {activeTrack.tagline}
            </span>
            <span className="text-[#003882] dark:text-[#00E5FF] font-bold">
              {recommendations.length} VERIFIED MATCHES
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recommendations.map((item, idx) => (
              <FlyInCard
                key={`${selectedTrackId}-${item.id}`}
                index={idx}
                className="h-full"
              >
                <StarLightningCard accent="cyan" className="h-full rounded-2xl">
                  <Link
                    href={item.href}
                    onClick={() => trackEvent("project_open", item.title, item.href)}
                    className="group h-full rounded-2xl overflow-hidden bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-[#003882] dark:hover:border-[#00E5FF] shadow-sm hover:shadow-xl transition-all duration-200 flex flex-col"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0E17]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none" />
                      <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-black/80 border border-white/15 text-[10px] font-mono font-bold text-[#F5BA42] uppercase max-w-[180px] truncate">
                        {item.badge}
                      </span>
                    </div>

                    <div className="p-4 flex-grow flex flex-col justify-between space-y-2.5">
                      <div>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#003882] dark:text-[#00E5FF] block mb-1 truncate">
                          {item.discipline}
                        </span>
                        <h3 className="text-sm font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC] group-hover:text-[#003882] dark:group-hover:text-[#00E5FF] transition-colors line-clamp-1">
                          {item.title}
                        </h3>
                        <p className="text-xs text-gray-600 dark:text-[#94A3B8] mt-1 line-clamp-2 leading-relaxed">
                          {item.subtitle}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-gray-100 dark:border-[#2A3441] text-[10px] font-mono font-bold uppercase text-[#003882] dark:text-[#00E5FF] flex items-center justify-between">
                        <span>Open Verified Project</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </div>
                    </div>
                  </Link>
                </StarLightningCard>
              </FlyInCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
