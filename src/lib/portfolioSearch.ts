import { uxProjectsList } from "@/data/uxProjects";
import { CREATIVE_CATEGORIES } from "@/data/gallery/categories";

export type SearchCategoryFilter =
  | "all"
  | "product"
  | "artwork"
  | "creative_category"
  | "motion"
  | "lab";

export interface PortfolioSearchResult {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<SearchCategoryFilter, "all">;
  categoryBadge: string;
  description: string;
  image: string;
  href: string;
  tools: string[];
  tags: string[];
  shortlistId?: string;
}

interface MotionProjectSource {
  id: string;
  title: string;
  category: string;
  role: string;
  tools: string[];
  duration: string;
  description: string;
  poster: string;
  statsBadge: string;
  highlights: string[];
}

const DEFAULT_UX_FALLBACK_IMAGE = "/images/ux/deepastro/DeepAstro-page-01.png";

const MOTION_PROJECTS: MotionProjectSource[] = [
  {
    id: "portfolio-showreel",
    title: "Portfolio Showreel 4K",
    category: "Master Showreel",
    role: "Lead Video Editor & Motion Designer",
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Sound Design"],
    duration: "01:10",
    description:
      "The official master showreel compiling dynamic pacing edits, multi-track audio synchronization, visual transitions, 3D space tracking, keyframe animations, and cinema-grade color grading.",
    poster: "/images/portfolio_showreel_thumbnail.png",
    statsBadge: "4K Master • Speed Ramping",
    highlights: [
      "Frame-accurate beat matching",
      "Rec.709 film LUT calibration",
      "Kinetic subtitle typography",
    ],
  },
  {
    id: "brand-showreel",
    title: "PRASOLAR // Brand Commercial 4K",
    category: "Brand Commercial Film",
    role: "Cinematic Direction & Motion VFX",
    tools: ["Premiere Pro", "After Effects", "3D Camera Tracking", "Sound Design"],
    duration: "00:40",
    description:
      "High-concept futuristic brand commercial for PRASOLAR featuring autonomous electric vehicle tracking, clean energy smart-grid telemetry graphics, dynamic camera sweeps, and cinema-grade color science.",
    poster: "/images/brand_showreel_thumbnail.png",
    statsBadge: "4K Brand Film • 3D VFX",
    highlights: [
      "Futuristic smart grid HUD tracking",
      "Dynamic high-speed camera sweeps",
      "Spatial synthesizer audio master",
    ],
  },
  {
    id: "travel-showreel",
    title: "Travel Showreel 4K",
    category: "Cinematic Travel Film",
    role: "Cinematographer & Colorist",
    tools: ["Premiere Pro", "DaVinci Resolve", "Drone Stabilization", "Atmospheric LUTs"],
    duration: "00:30",
    description:
      "High-impact cinematic travel showreel featuring atmospheric color grading, speed ramping, rhythmic match cuts, drone footage stabilization, and spatial acoustic design.",
    poster: "/images/travel_showreel_thumbnail.png",
    statsBadge: "4K Cinema • Speed Ramping",
    highlights: [
      "Natural spatial acoustic mix",
      "Speed-ramp mountain sweeps",
      "Teal and orange golden hour grading",
    ],
  },
  {
    id: "witch-trailer",
    title: "Witch // 4K Movie Trailer",
    category: "Dark Fantasy Teaser",
    role: "Trailer Direction & Sound Design",
    tools: ["Premiere Pro", "After Effects", "VFX Compositing", "Spatial Audio"],
    duration: "00:11",
    description:
      "Atmospheric dark fantasy cinematic teaser featuring suspense-driven rhythm cuts, high-impact sound design, dramatic color grading, and Hollywood-grade title motion sequence.",
    poster: "/images/witch_trailer_thumbnail.png",
    statsBadge: "4K Dark Fantasy • Sound Design",
    highlights: [
      "High-impact suspense sound design",
      "Hollywood-grade title typography motion",
      "Dramatic low-light contrast grading",
    ],
  },
  {
    id: "avatar-trailer",
    title: "Avatar: Rise of the Dragon // 4K Movie Trailer",
    category: "Sci-Fi Fantasy Teaser",
    role: "VFX Compositor, Trailer Editor & Sound Designer",
    tools: ["Premiere Pro", "After Effects", "VFX Compositing", "Spatial Audio", "DaVinci Resolve"],
    duration: "00:30",
    description:
      "Epic sci-fi fantasy movie trailer mashup featuring cinematic 3D CGI compositing, volumetric Pandora atmosphere, dynamic helicopter tracking, Dragon creature animation, and Hollywood sound design.",
    poster: "/images/avatar_trailer_thumbnail.png",
    statsBadge: "Sci-Fi 4K • Hollywood Trailer",
    highlights: [
      "High-impact 3D camera tracking & CGI compositing",
      "Hollywood theatrical sound design & sub-bass drops",
      "Multi-pass water & aerial VFX integration",
    ],
  },
  {
    id: "vfx-showreel",
    title: "VFX & CGI Showreel 4K",
    category: "Visual Effects & Compositing",
    role: "VFX Compositor & 3D Artist",
    tools: ["After Effects", "Photoshop", "CGI Motion Tracking", "Color Grading"],
    duration: "01:40",
    description:
      "Comprehensive visual effects showreel detailing 3D camera tracking, green screen keying, particle simulations, atmospheric lighting, and digital matte painting composites.",
    poster: "/images/vfx_showreel_thumbnail.png",
    statsBadge: "4K VFX • Compositing Breakdown",
    highlights: [
      "3D space camera tracking",
      "Multi-pass matte painting composites",
      "Green screen keying & particle physics",
    ],
  },
  {
    id: "video-showreel",
    title: "Commercial Video Editing Showreel",
    category: "Commercial Editing & Motion",
    role: "Lead Video Editor & Sound Designer",
    tools: ["Premiere Pro", "After Effects", "Soundly", "DaVinci Resolve"],
    duration: "01:00",
    description:
      "High-energy commercial advertisement compilation featuring rhythmic 140 BPM pacing, custom glitch alpha transitions, kinetic typography, and sub-bass sound design.",
    poster: "/images/video_showreel_thumbnail.png",
    statsBadge: "Commercial • Kinetic Motion",
    highlights: [
      "High-impact 140 BPM cut rate",
      "Custom glitch alpha transitions",
      "Sub-bass riser sound design",
    ],
  },
  {
    id: "graphics-showreel",
    title: "Motion Graphics & Brand Showreel",
    category: "Motion Graphics & Brand",
    role: "Motion Designer & Brand Identity Lead",
    tools: ["Illustrator", "Photoshop", "After Effects", "Cinema 4D"],
    duration: "01:10",
    description:
      "Multi-disciplinary graphic design and branding showreel featuring vector icon animation, corporate visual systems, dynamic packaging, and kinetic brand collateral.",
    poster: "/images/graphics_showreel_thumbnail.jpg",
    statsBadge: "Brand Identity • 4K Motion",
    highlights: [
      "Vector brand icon motion",
      "Corporate identity systems",
      "High-res print & packaging animation",
    ],
  },
  {
    id: "veronixx-app-walkthrough",
    title: "Veronixx Storefront & POS // Full System Walkthrough",
    category: "Client Product Showcase",
    role: "Lead UI/UX Designer & Full-Stack Architect",
    tools: ["Next.js", "Tailwind CSS", "Figma", "ESC/POS", "Premiere Pro"],
    duration: "01:05",
    description:
      "Complete live application and offline POS engine walkthrough of Veronixx — showcasing real-time inventory synchronization, automated 18% & 28% GST thermal receipts, and modern retail catalog workflows.",
    poster: "/images/clients/veronixx/veronixx.png",
    statsBadge: "Full App Preview • Production Client",
    highlights: [
      "Live app e-commerce interface",
      "Automated GST thermal receipts",
      "Offline-first catalog indexing",
    ],
  },
  {
    id: "veronixx-grand-opening",
    title: "Veronixx Grand Opening // Commercial Launch Video",
    category: "Retail Brand Launch",
    role: "Commercial Director & Video Editor",
    tools: ["Premiere Pro", "After Effects", "Color Grading"],
    duration: "00:10",
    description:
      "Dynamic promotional launch video celebrating the grand opening of Veronixx retail store and digital commerce platform with energetic cuts and typography motion.",
    poster: "/images/veronixx_grand_opening.png",
    statsBadge: "Commercial Launch • Retail Client",
    highlights: [
      "High-energy commercial cut rhythm",
      "Branded typography animation",
      "Vibrant retail color grading",
    ],
  },
];

const CORE_PORTFOLIO_SECTIONS: PortfolioSearchResult[] = [
  {
    id: "lab-journey",
    title: "My Journey — Career Autobiography & Credentials",
    subtitle: "6-Chapter Illustrated Story, Education Archive & 17 Verified Records",
    category: "lab",
    categoryBadge: "Portfolio Section",
    description:
      "Illustrated autobiography tracing B.E. Mechanical Engineering and M.Tech. (University 2nd Rank / Silver Medal, VTU) through mentoring 500+ learners and senior AI-native UX product design.",
    image: "/images/illustrator/about-me.png",
    href: "/journey",
    tools: ["Design Thinking", "Systems Engineering", "Mentorship"],
    tags: ["journey", "story", "autobiography", "education", "certifications", "mtech", "teaching"],
    shortlistId: "lab-journey",
  },
  {
    id: "lab-about",
    title: "About & Skill Universe",
    subtitle: "Multidisciplinary Career Path, Philosophy & Interactive Competency Graph",
    category: "lab",
    categoryBadge: "Portfolio Section",
    description:
      "Explore Prashant Sisodhiya's multidisciplinary background, interactive skill constellation, design philosophy, and verified Google, Microsoft, and IBM credentials.",
    image: "/images/portrait_about.jpg",
    href: "/about",
    tools: ["Figma", "Next.js", "Photoshop CC", "After Effects"],
    tags: ["about", "skills", "universe", "philosophy", "bio", "certifications"],
    shortlistId: "lab-about",
  },
  {
    id: "lab-experiments",
    title: "Experiments — AI Lab, Client Websites & 26-Slide Deck",
    subtitle: "Design Evolution (2020–2026), Veronixx Flagship & Executive Deck",
    category: "lab",
    categoryBadge: "Portfolio Section",
    description:
      "Interactive AI experiments, live production client websites (VS Veronixx), chronological craft evolution from 2020 to 2026, and the 26-slide Canva executive presentation deck.",
    image: "/images/ux/projects/Ux projects overview.png",
    href: "/experiments",
    tools: ["Next.js", "Canva Pro", "AI SDK", "Tailwind CSS"],
    tags: ["experiments", "ai lab", "websites", "deck", "slides", "evolution", "veronixx"],
    shortlistId: "lab-experiments",
  },
  {
    id: "lab-recruiter",
    title: "Recruiter Hiring Cockpit & Candidate Dossier",
    subtitle: "Fast-Track Resume PDF, JD Fit Matcher & Role Verification",
    category: "lab",
    categoryBadge: "Portfolio Section",
    description:
      "Dedicated recruiter hiring cockpit with downloadable PDF resume/CV, interactive job-description alignment matcher, verified impact metrics, and fast-track contact.",
    image: "/images/profile/pic.png",
    href: "/recruiter",
    tools: ["Resume PDF", "JD Matcher", "Portfolio Dossier"],
    tags: ["recruiter", "resume", "cv", "hire", "hiring", "cockpit", "dossier"],
    shortlistId: "lab-recruiter",
  },
  {
    id: "lab-photoshop",
    title: "Photoshop Archive — All 68 Production Works",
    subtitle: "Full-Screen Curated Graphic Design & Compositing Vault",
    category: "lab",
    categoryBadge: "Portfolio Section",
    description:
      "Dedicated full-screen vault of 68 Adobe Photoshop & Illustrator production artworks spanning theatrical movie posters, surreal matte composites, commercial ads, and retouching.",
    image: "/images/graphics/photo manipulation.png",
    href: "/photoshop",
    tools: ["Photoshop CC", "Illustrator CC", "Camera Raw", "InDesign CC"],
    tags: ["photoshop", "archive", "68", "graphics", "posters", "manipulation", "vault"],
    shortlistId: "lab-photoshop",
  },
  {
    id: "lab-contact",
    title: "Contact & Project Inquiries",
    subtitle: "Direct Collaboration, Senior UX Roles & Client Commissions",
    category: "lab",
    categoryBadge: "Portfolio Section",
    description:
      "Reach Prashant Sisodhiya directly for Senior Product / UX Designer opportunities, AI-native design systems consulting, client web & POS architecture, or creative direction.",
    image: "/images/contact_ref.jpg",
    href: "/contact",
    tools: ["Email", "LinkedIn", "Direct Inquiry"],
    tags: ["contact", "inquiries", "hire", "email", "collaboration", "message"],
    shortlistId: "lab-contact",
  },
];

const SYNONYM_MAP: Record<string, string[]> = {
  fintech: ["tradex"],
  trading: ["tradex"],
  finance: ["tradex"],
  stock: ["tradex"],
  astro: ["deepastro"],
  astrology: ["deepastro"],
  vedic: ["deepastro"],
  pos: ["veronixx"],
  store: ["veronixx"],
  retail: ["veronixx"],
  ecommerce: ["veronixx"],
  poster: ["posters"],
  posters: ["posters"],
  cinema: ["posters"],
  movie: ["posters"],
  trailer: ["motion"],
  vfx: ["motion"],
  cgi: ["motion"],
  video: ["motion"],
  film: ["motion"],
  reel: ["motion"],
  brand: ["branding", "logos"],
  logo: ["branding", "logos"],
  identity: ["branding", "logos"],
  manipulation: ["manipulation"],
  composite: ["manipulation"],
  surreal: ["manipulation"],
  journey: ["journey"],
  story: ["journey"],
  autobiography: ["journey"],
  education: ["journey"],
  resume: ["recruiter"],
  cv: ["recruiter"],
  hire: ["recruiter"],
  recruiter: ["recruiter"],
};

let cachedPortfolioItems: PortfolioSearchResult[] | null = null;

/**
 * Builds and caches the unified search catalog across UX case studies,
 * creative exhibition rooms, individual artworks, motion reels, and core pages.
 */
export function getAllPortfolioItems(): PortfolioSearchResult[] {
  if (cachedPortfolioItems) {
    return cachedPortfolioItems;
  }

  const items: PortfolioSearchResult[] = [];

  // 1. UX Product Case Studies
  for (const project of uxProjectsList) {
    items.push({
      id: `ux-${project.id}`,
      title: project.title,
      subtitle: project.subtitle,
      category: "product",
      categoryBadge: "Product Case Study",
      description: project.summary || project.subtitle,
      image: project.image || DEFAULT_UX_FALLBACK_IMAGE,
      href: `/ux?project=${project.id}`,
      tools: project.caseStudy?.tools || [],
      tags: project.tags || [],
      shortlistId: `ux-${project.id}`,
    });
  }

  // 2. Creative Exhibition Rooms
  for (const cat of CREATIVE_CATEGORIES) {
    const aggregatedTools = Array.from(
      new Set(cat.items.flatMap((art) => art.tools || []))
    ).slice(0, 6);

    items.push({
      id: `gal-${cat.id}`,
      title: cat.title,
      subtitle: cat.subtitle,
      category: "creative_category",
      categoryBadge: `${cat.items.length} Artworks`,
      description: cat.description || cat.subtitle,
      image: cat.coverImage,
      href: `/gallery/${cat.id}`,
      tools: aggregatedTools,
      tags: cat.tags || [],
      shortlistId: `gal-${cat.id}`,
    });
  }

  // 3. Individual Artworks inside Creative Categories
  for (const cat of CREATIVE_CATEGORIES) {
    for (const art of cat.items) {
      items.push({
        id: `art-${art.id}`,
        title: art.title,
        subtitle: `${art.role} • ${art.year}`,
        category: "artwork",
        categoryBadge: art.categoryLabel,
        description: art.description,
        image: art.image,
        href: `/gallery/${cat.id}?item=${art.id}`,
        tools: art.tools || [],
        tags: art.tags || [],
      });
    }
  }

  // 4. Motion & VFX Showreels / Films
  for (const motion of MOTION_PROJECTS) {
    items.push({
      id: `motion-${motion.id}`,
      title: motion.title,
      subtitle: `${motion.category} • ${motion.duration}`,
      category: "motion",
      categoryBadge: "Motion & VFX",
      description: motion.description,
      image: motion.poster,
      href: "/motion",
      tools: motion.tools,
      tags: [motion.category, "4K", "Motion", "VFX", ...motion.highlights],
      shortlistId: `motion-${motion.id}`,
    });
  }

  // 5. Core Portfolio Sections
  items.push(...CORE_PORTFOLIO_SECTIONS);

  cachedPortfolioItems = items;
  return cachedPortfolioItems;
}

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^\w\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenizeQuery(normalized: string): string[] {
  if (!normalized) return [];
  return normalized.split(" ").filter(Boolean);
}

function getCuratedDefaults(
  pool: PortfolioSearchResult[],
  filter: SearchCategoryFilter,
  limit: number
): PortfolioSearchResult[] {
  if (filter !== "all") {
    return pool.slice(0, limit);
  }

  // Balanced cross-discipline showcase when browsing without a query
  const curatedIds = [
    "ux-deepastro",
    "ux-tradex",
    "ux-veronixx",
    "gal-posters",
    "gal-manipulation",
    "motion-portfolio-showreel",
    "motion-brand-showreel",
    "lab-journey",
    "ux-securex",
    "ux-futuremind",
  ];

  const byId = new Map(pool.map((item) => [item.id, item]));
  const curated: PortfolioSearchResult[] = [];
  const seen = new Set<string>();

  for (const id of curatedIds) {
    const match = byId.get(id);
    if (match && !seen.has(match.id)) {
      curated.push(match);
      seen.add(match.id);
    }
  }

  for (const item of pool) {
    if (curated.length >= limit) break;
    if (!seen.has(item.id)) {
      curated.push(item);
      seen.add(item.id);
    }
  }

  return curated.slice(0, limit);
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasWordMatch(text: string, token: string): boolean {
  if (!text || !token) return false;
  const escaped = escapeRegex(token);
  const pattern =
    token.length <= 3
      ? new RegExp(`(?:^|\\s|-|_)${escaped}(?:$|\\s|-|_)`)
      : new RegExp(`(?:^|\\s|-|_)${escaped}`);
  return pattern.test(text);
}

function scorePortfolioItem(
  item: PortfolioSearchResult,
  normalizedQuery: string,
  baseTokens: string[],
  synonymTokens: string[]
): number {
  let score = 0;

  const titleLower = normalizeText(item.title);
  const subtitleLower = normalizeText(item.subtitle);
  const badgeLower = normalizeText(item.categoryBadge);
  const descLower = normalizeText(item.description);
  const toolsAndTagsLower = normalizeText([...item.tools, ...item.tags].join(" "));
  const identityText = normalizeText(
    [item.id, item.category, item.href, titleLower, subtitleLower, badgeLower, toolsAndTagsLower, descLower].join(" ")
  );

  // Title exact / prefix / word-bounded match weighting
  if (titleLower === normalizedQuery || titleLower.startsWith(normalizedQuery + " ")) {
    score += 25;
  } else if (hasWordMatch(titleLower, normalizedQuery)) {
    score += 14;
  }

  // Per-token weighted field matches using word-bounded matching to avoid
  // false substring hits (e.g. "pos" in "posters" or "compositing", "ai" in "main")
  for (const token of baseTokens) {
    if (hasWordMatch(titleLower, token)) {
      score += 7;
    }
    if (hasWordMatch(badgeLower, token) || hasWordMatch(subtitleLower, token)) {
      score += 6;
    }
    if (hasWordMatch(toolsAndTagsLower, token)) {
      score += 9;
    }
    if (hasWordMatch(descLower, token)) {
      score += 4;
    }
  }

  // Expanded synonym token matches across item metadata
  for (const syn of synonymTokens) {
    if (hasWordMatch(identityText, syn)) {
      score += 5;
      // Extra boost when the synonym directly matches the item's title or primary id
      if (hasWordMatch(titleLower, syn) || hasWordMatch(normalizeText(item.id), syn)) {
        score += 4;
      }
    }
  }

  return score;
}

/**
 * Searches the unified portfolio catalog using weighted field scoring and
 * domain synonym expansion. Returns an empty array when a non-empty query
 * has zero positive matches.
 */
export function searchPortfolio(
  query: string,
  filter: SearchCategoryFilter = "all",
  limit = 6
): PortfolioSearchResult[] {
  const allItems = getAllPortfolioItems();
  const pool =
    filter === "all" ? allItems : allItems.filter((item) => item.category === filter);

  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery) {
    return getCuratedDefaults(pool, filter, limit);
  }

  const baseTokens = tokenizeQuery(normalizedQuery);
  const synonymSet = new Set<string>();
  for (const token of baseTokens) {
    const expansions = SYNONYM_MAP[token];
    if (expansions) {
      for (const exp of expansions) {
        synonymSet.add(exp);
      }
    }
  }
  const synonymTokens = Array.from(synonymSet);

  const scored = pool
    .map((item, index) => ({
      item,
      index,
      score: scorePortfolioItem(item, normalizedQuery, baseTokens, synonymTokens),
    }))
    .filter((entry) => entry.score > 0);

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.index - b.index;
  });

  return scored.slice(0, limit).map((entry) => entry.item);
}
