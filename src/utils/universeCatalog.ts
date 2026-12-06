"use client";

import { uxProjectsList } from "@/data/uxProjects";
import { CREATIVE_CATEGORIES } from "@/data/gallery/categories";

export type ExperienceLensId =
  | "complete"
  | "recruiter"
  | "ux"
  | "director"
  | "client"
  | "technical";

export type UniverseProjectKind = "ux" | "gallery" | "motion";

export interface UniverseProject {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  kind: UniverseProjectKind;
  discipline: string;
  badge: string;
  href: string;
  image: string;
  tools: string[];
  capabilities: string[];
  domain: string;
  lenses: ExperienceLensId[];
  proofStatus: "Authentic Artifact" | "Implemented Production" | "UX Exploration" | "Interactive Prototype" | "Curated Artwork" | "4K Production Reel";
}

export const MOTION_SHOWREELS = [
  {
    id: "portfolio-showreel",
    title: "Portfolio Showreel 4K",
    category: "Master Showreel",
    duration: "01:10",
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Sound Design"],
    capabilities: ["Motion Design", "Video Editing", "VFX"],
    description: "Official master showreel compiling rhythmic edits, 3D camera tracking, speed ramping, and Rec.709 grading.",
    poster: "/images/portfolio_showreel_thumbnail.png",
    videoUrl: "/videos/portfolio_showreel.mp4",
  },
  {
    id: "brand-showreel",
    title: "PRASOLAR // Brand Commercial 4K",
    category: "Brand Commercial Film",
    duration: "00:40",
    tools: ["Premiere Pro", "After Effects", "3D Camera Tracking", "Sound Design"],
    capabilities: ["Branding", "Motion Design", "VFX"],
    description: "Futuristic clean-energy brand commercial with EV tracking, smart-grid HUD graphics, and kinetic motion.",
    poster: "/images/brand_showreel_thumbnail.png",
    videoUrl: "/videos/brand_showreel.mp4",
  },
  {
    id: "vfx-showreel",
    title: "VFX & CGI Showreel 4K",
    category: "Visual Effects & Compositing",
    duration: "01:40",
    tools: ["After Effects", "Photoshop", "CGI Motion Tracking", "Color Grading"],
    capabilities: ["VFX", "Motion Design", "Graphic Design"],
    description: "3D camera tracking, green-screen keying, particle compositing, and digital matte painting breakdowns.",
    poster: "/images/vfx_showreel_thumbnail.png",
    videoUrl: "/videos/vfx_showreel.mp4",
  },
  {
    id: "graphics-showreel",
    title: "Motion Graphics & Brand Showreel",
    category: "Motion Graphics & Brand",
    duration: "01:10",
    tools: ["Illustrator", "Photoshop", "After Effects", "Cinema 4D"],
    capabilities: ["Motion Design", "Branding", "Graphic Design"],
    description: "Vector icon motion, corporate visual identity systems, and kinetic packaging sequences.",
    poster: "/images/graphics_showreel_thumbnail.jpg",
    videoUrl: "/videos/graphics_showreel.mp4",
  },
  {
    id: "avatar-trailer",
    title: "Avatar: Rise of the Dragon // 4K Trailer",
    category: "Sci-Fi Fantasy Teaser",
    duration: "00:30",
    tools: ["Premiere Pro", "After Effects", "VFX Compositing", "DaVinci Resolve"],
    capabilities: ["VFX", "Video Editing"],
    description: "3D CGI compositing teaser mashup with atmospheric volumetric passes and cinema sound design.",
    poster: "/images/avatar_trailer_thumbnail.png",
    videoUrl: "/videos/avatar_trailer.mp4",
  },
  {
    id: "witch-trailer",
    title: "Witch // 4K Movie Trailer",
    category: "Dark Fantasy Teaser",
    duration: "00:11",
    tools: ["Premiere Pro", "After Effects", "VFX Compositing", "Spatial Audio"],
    capabilities: ["Video Editing", "VFX", "Motion Design"],
    description: "Suspense-paced dark fantasy trailer featuring title motion design and moody low-light contrast grading.",
    poster: "/images/witch_trailer_thumbnail.png",
    videoUrl: "/videos/witch_trailer.mp4",
  },
  {
    id: "travel-showreel",
    title: "Travel Showreel 4K",
    category: "Cinematic Travel Film",
    duration: "00:30",
    tools: ["Premiere Pro", "DaVinci Resolve", "Drone Stabilization"],
    capabilities: ["Video Editing"],
    description: "Atmospheric cinema LUT grading, speed ramping, and spatial soundscapes across aerial cinematography.",
    poster: "/images/travel_showreel_thumbnail.png",
    videoUrl: "/videos/travel_showreel.mp4",
  },
  {
    id: "video-showreel",
    title: "Commercial Video Editing Showreel",
    category: "Commercial Editing & Motion",
    duration: "01:00",
    tools: ["Premiere Pro", "After Effects", "Soundly", "DaVinci Resolve"],
    capabilities: ["Video Editing", "Motion Design"],
    description: "High-energy commercial advertisement compilation with rhythmic pacing, kinetic typography, and sub-bass sound design.",
    poster: "/images/video_showreel_thumbnail.png",
    videoUrl: "/videos/video-showreel.mp4",
  },
  {
    id: "veronixx-app-walkthrough",
    title: "Veronixx Storefront & POS // Full System Walkthrough",
    category: "Client Product Showcase",
    duration: "01:05",
    tools: ["Next.js", "Tailwind CSS", "Figma", "ESC/POS", "Premiere Pro"],
    capabilities: ["UI/UX", "Creative Technology", "Product Design"],
    description: "Live application and offline POS engine walkthrough showcasing real-time inventory and thermal GST receipts.",
    poster: "/images/clients/veronixx/veronixx.png",
    videoUrl: "/videos/veronixx-app-preview.mp4",
  },
  {
    id: "veronixx-grand-opening",
    title: "Veronixx Grand Opening // Commercial Launch Video",
    category: "Retail Brand Launch",
    duration: "00:10",
    tools: ["Premiere Pro", "After Effects", "Color Grading"],
    capabilities: ["Video Editing", "Branding", "Motion Design"],
    description: "Promotional retail brand launch video with energetic rhythmic cuts and branded motion typography.",
    poster: "/images/veronixx_grand_opening.png",
    videoUrl: "/videos/veronixx_grand_opening.mp4",
  },
];

function inferUxCapabilities(id: string, tools: string[]): string[] {
  const caps = new Set<string>(["UI/UX", "Product Design", "Design Systems"]);
  const low = tools.join(" ").toLowerCase();
  if (low.includes("react") || low.includes("next") || low.includes("tailwind") || id === "veronixx" || id === "designos") {
    caps.add("Creative Technology");
  }
  if (id.includes("deepastro") || id === "futuremind" || id === "presentx" || id === "cureiq" || id === "designos") {
    caps.add("AI-Assisted Workflows");
  }
  if (id === "tradex" || id === "veronixx") {
    caps.add("Branding");
  }
  return Array.from(caps);
}

function inferUxLenses(id: string): ExperienceLensId[] {
  const base: ExperienceLensId[] = ["complete", "ux", "recruiter"];
  if (["deepastro", "tradex", "veronixx", "designos", "futuremind", "presentx"].includes(id)) {
    base.push("technical");
  }
  if (["veronixx", "tradex", "deepastro", "presentx"].includes(id)) {
    base.push("client");
  }
  if (["cosmosx", "deepastro", "presentx"].includes(id)) {
    base.push("director");
  }
  return Array.from(new Set(base));
}

function mapProofStatus(badge?: string): UniverseProject["proofStatus"] {
  const up = (badge || "").toUpperCase();
  if (up.includes("IMPLEMENTED")) return "Implemented Production";
  if (up.includes("PROTOTYPE")) return "Interactive Prototype";
  if (up.includes("EXPLORATION") || up.includes("CONCEPT") || up.includes("CASE STUDY")) return "UX Exploration";
  return "Authentic Artifact";
}

function inferGalleryCapabilities(catId: string): string[] {
  switch (catId) {
    case "posters":
    case "digital-art":
      return ["Graphic Design", "VFX"];
    case "manipulation":
    case "retouching":
      return ["Graphic Design", "VFX", "AI-Assisted Workflows"];
    case "branding":
    case "logos":
    case "collateral":
      return ["Branding", "Graphic Design", "Design Systems"];
    case "decks":
      return ["Branding", "Product Design", "Graphic Design"];
    case "magazine":
    case "flyers":
    case "advertising":
    case "social":
    case "illustrator":
    default:
      return ["Graphic Design", "Branding"];
  }
}

export const UNIVERSE_PROJECTS: UniverseProject[] = [
  ...uxProjectsList.map((p) => ({
    id: `ux-${p.id}`,
    title: p.title,
    subtitle: p.subtitle,
    summary: p.summary,
    kind: "ux" as const,
    discipline:
      p.id === "tradex" || p.tags.some((t) => t.toLowerCase().includes("fintech"))
        ? "Fintech UX"
        : p.id === "veronixx"
        ? "Client Product"
        : "UI/UX System",
    badge: p.credibilityBadge || "UX Case Study",
    href: `/ux?project=${p.id}`,
    image: p.image,
    tools: p.caseStudy.tools,
    capabilities: inferUxCapabilities(p.id, p.caseStudy.tools),
    domain: p.tags[0] || "Digital Product",
    lenses: inferUxLenses(p.id),
    proofStatus: mapProofStatus(p.credibilityBadge),
  })),
  ...CREATIVE_CATEGORIES.map((c) => {
    const tools = Array.from(new Set(c.items.flatMap((i) => i.tools || []))).slice(0, 6);
    const lenses: ExperienceLensId[] = ["complete", "director", "client"];
    if (["branding", "logos", "decks", "posters"].includes(c.id)) lenses.push("recruiter");
    if (["decks", "branding"].includes(c.id)) lenses.push("ux");

    return {
      id: `gal-${c.id}`,
      title: c.title,
      subtitle: c.subtitle,
      summary: c.description,
      kind: "gallery" as const,
      discipline: c.discipline,
      badge: `${c.items.length} Works`,
      href: `/gallery/${c.id}`,
      image: c.coverImage,
      tools: tools.length ? tools : ["Photoshop", "Illustrator"],
      capabilities: inferGalleryCapabilities(c.id),
      domain: c.discipline,
      lenses,
      proofStatus: "Curated Artwork" as const,
    };
  }),
  ...MOTION_SHOWREELS.map((m) => ({
    id: `motion-${m.id}`,
    title: m.title,
    subtitle: m.category,
    summary: m.description,
    kind: "motion" as const,
    discipline: "Motion & 4K Film",
    badge: `${m.duration} · 4K`,
    href: `/motion`,
    image: m.poster,
    tools: m.tools,
    capabilities: m.capabilities,
    domain: m.category,
    lenses: ["complete", "director", "client", "recruiter"] as ExperienceLensId[],
    proofStatus: "4K Production Reel" as const,
  })),
];

export function getUniverseProject(id: string): UniverseProject | undefined {
  return UNIVERSE_PROJECTS.find((p) => p.id === id || p.id === `ux-${id}`);
}

export function resolveShortlistProjects(ids: string[]): UniverseProject[] {
  const results: UniverseProject[] = [];
  const seen = new Set<string>();
  for (const rawId of ids) {
    if (typeof rawId !== "string") continue;
    const match = getUniverseProject(rawId);
    if (match && !seen.has(match.id)) {
      seen.add(match.id);
      results.push(match);
      if (results.length >= 12) break;
    }
  }
  return results;
}

export function getAdaptiveRecommendations(
  currentPath: string,
  activeLens: ExperienceLensId,
  visitedPaths: string[] = [],
  limit = 3
): { headline: string; rationale: string; items: UniverseProject[] } {
  const path = currentPath.toLowerCase();

  let candidates: UniverseProject[] = [];
  let headline = "Continue Exploring The Creative Universe";
  let rationale = "Curated links connecting related product, visual, and motion work across your session.";

  if (path.startsWith("/ux")) {
    headline = "Related Product, Brand & Creative Execution";
    rationale = "Based on exploring UI/UX case studies—discover applied engineering, executive decks, and visual storytelling.";
    candidates = UNIVERSE_PROJECTS.filter((p) =>
      ["ux-veronixx", "ux-deepastro", "gal-decks", "motion-brand-showreel", "ux-designos"].includes(p.id)
    );
  } else if (path.startsWith("/gallery/posters") || path.startsWith("/gallery/manipulation")) {
    headline = "Explore Compositing, Retouching & 4K VFX";
    rationale = "Connected visual direction spanning theatrical keyart, Photoshop compositing, and 4K motion breakdown reels.";
    candidates = UNIVERSE_PROJECTS.filter((p) =>
      ["motion-vfx-showreel", "gal-manipulation", "gal-retouching", "motion-avatar-trailer"].includes(p.id)
    );
  } else if (path.startsWith("/recruiter") || activeLens === "recruiter") {
    headline = "High-Signal Artifacts For Hiring Evaluation";
    rationale = "Fast paths to verified case-study boards, production client commerce, and downloadable credentials.";
    candidates = UNIVERSE_PROJECTS.filter((p) =>
      ["ux-deepastro", "ux-tradex", "ux-veronixx", "motion-portfolio-showreel"].includes(p.id)
    );
  } else if (path.startsWith("/experiments") || activeLens === "technical") {
    headline = "System Architecture & AI UX Flagships";
    rationale = "Connected creative technology experiments bridging UX heuristics, LLM synthesis, and Next.js frontend craft.";
    candidates = UNIVERSE_PROJECTS.filter((p) =>
      ["ux-deepastro", "ux-futuremind", "ux-presentx", "ux-veronixx"].includes(p.id)
    );
  } else {
    candidates = UNIVERSE_PROJECTS.filter((p) => p.lenses.includes(activeLens));
  }

  const filtered = candidates
    .filter((item) => !visitedPaths.includes(item.href) && item.href !== currentPath)
    .slice(0, limit);

  return {
    headline,
    rationale,
    items: filtered.length ? filtered : UNIVERSE_PROJECTS.slice(0, limit),
  };
}
