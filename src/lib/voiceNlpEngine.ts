import { searchPortfolio, type PortfolioSearchResult } from "@/lib/portfolioSearch";
import { getExpertiseProgressSummary } from "@/components/gallery/ExpertiseCompletionHUD";

export type VoiceIntentType =
  | "navigate"
  | "theme"
  | "recruiter_mode"
  | "sound_toggle"
  | "music_toggle"
  | "scroll_top"
  | "completion_status"
  | "search_portfolio"
  | "ai_query";

export interface VoiceNlpResult {
  intent: VoiceIntentType;
  confidence: number;
  spokenReply: string;
  displayReply: string;
  routeHref?: string;
  themeTarget?: "light" | "dark";
  recruiterTarget?: boolean;
  musicTarget?: boolean;
  results?: PortfolioSearchResult[];
  cleanedQuery: string;
}

const ROUTE_SYNONYMS: { href: string; label: string; patterns: string[] }[] = [
  { href: "/", label: "Home", patterns: ["home", "main page", "start", "landing", "index"] },
  { href: "/ux", label: "UI/UX Case Studies", patterns: ["ux", "ui ux", "ui/ux", "case studies", "case study", "product design"] },
  { href: "/gallery", label: "Creative Galleries", patterns: ["gallery", "galleries", "creative work", "exhibition", "directories"] },
  { href: "/motion", label: "Motion & 4K Showreels", patterns: ["motion", "video", "showreel", "vfx", "trailer", "trailers"] },
  { href: "/journey", label: "My Journey", patterns: ["journey", "my journey", "timeline", "story", "biography", "career"] },
  { href: "/photoshop", label: "Photoshop Vault", patterns: ["photoshop", "archive", "vault", "68 artworks"] },
  { href: "/about", label: "About Prashant", patterns: ["about", "who is prashant", "bio", "profile"] },
  { href: "/contact", label: "Contact", patterns: ["contact", "hire", "email", "message", "reach out", "connect"] },
  { href: "/recruiter", label: "Recruiter Dossier", patterns: ["recruiter", "hiring", "dossier", "interview"] },
  { href: "/teaching", label: "Teaching & Mentorship", patterns: ["teaching", "mentor", "mentorship", "students", "2000 designers", "2000 students"] },
  { href: "/experiments", label: "Design Experiments", patterns: ["experiments", "playground", "lab"] },
  { href: "/resume.pdf", label: "Resume PDF", patterns: ["resume", "cv", "curriculum vitae"] },
];

const GALLERY_SLUG_MAP: { slug: string; label: string; keywords: string[] }[] = [
  { slug: "posters", label: "Movie Posters & Keyart", keywords: ["movie poster", "movie posters", "poster", "posters", "keyart"] },
  { slug: "manipulation", label: "Photo Manipulation", keywords: ["photo manipulation", "manipulation", "matte painting", "compositing"] },
  { slug: "branding", label: "Brand Identity", keywords: ["branding", "brand identity", "brand kit", "guidelines"] },
  { slug: "logos", label: "Logo Design Folio", keywords: ["logo", "logos", "wordmark", "monogram"] },
  { slug: "social", label: "Social Media Campaigns", keywords: ["social media", "instagram", "carousel", "social"] },
  { slug: "magazine", label: "Magazine & Editorial", keywords: ["magazine", "editorial", "publication"] },
  { slug: "flyers", label: "Flyers & Print", keywords: ["flyer", "flyers", "brochure", "pamphlet"] },
  { slug: "advertising", label: "Commercial Advertising", keywords: ["advertising", "commercial", "billboard", "product ad"] },
  { slug: "retouching", label: "Retouching & Color Grading", keywords: ["retouching", "color grading", "camera raw"] },
  { slug: "digital-art", label: "Digital Art", keywords: ["digital art", "surreal", "concept art"] },
  { slug: "collateral", label: "Client Collateral", keywords: ["collateral", "invitation", "stationery", "menu"] },
  { slug: "decks", label: "Executive Decks", keywords: ["deck", "decks", "presentation", "slides"] },
  { slug: "illustrator", label: "Vector & Illustration", keywords: ["illustrator", "vector", "illustration"] },
];

const FILLER_PREFIXES = [
  "hey google",
  "hey assistant",
  "hey prashant",
  "ok assistant",
  "please",
  "can you",
  "could you",
  "would you",
  "i want to",
  "i would like to",
  "take me to",
  "navigate to",
  "go to",
  "open up",
  "open",
  "show me",
  "show",
  "find me",
  "find",
  "search for",
  "search",
  "launch",
  "view",
  "display",
];

function normalizeSpeech(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^\w\s/.-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripCommandFiller(normalized: string): string {
  let out = normalized;
  let changed = true;
  while (changed) {
    changed = false;
    for (const prefix of FILLER_PREFIXES) {
      if (out === prefix) {
        out = "";
        changed = true;
        break;
      }
      if (out.startsWith(`${prefix} `)) {
        out = out.slice(prefix.length).trim();
        changed = true;
        break;
      }
    }
  }
  return out.replace(/^(the|a|an|my)\s+/, "").trim();
}

export function processVoiceCommand(rawTranscript: string): VoiceNlpResult {
  const normalized = normalizeSpeech(rawTranscript);
  const cleanedQuery = stripCommandFiller(normalized) || normalized;
  const hasActionVerb = /\b(open|go|navigate|launch|take|switch|turn|enable|disable|scroll|show|find|search|view)\b/.test(
    normalized
  );

  // 1. Theme control
  if (/\b(light mode|light theme|day mode|bright mode)\b/.test(normalized)) {
    return {
      intent: "theme",
      confidence: 0.96,
      themeTarget: "light",
      spokenReply: "Switching to light mode.",
      displayReply: "Switched appearance to Light Mode.",
      cleanedQuery,
    };
  }
  if (/\b(dark mode|dark theme|night mode)\b/.test(normalized)) {
    return {
      intent: "theme",
      confidence: 0.96,
      themeTarget: "dark",
      spokenReply: "Switching to dark mode.",
      displayReply: "Switched appearance to Dark Mode.",
      cleanedQuery,
    };
  }

  // 2. Recruiter Mode control
  if (/\b(recruiter mode|recruiter view)\b/.test(normalized)) {
    const turnOff = /\b(off|disable|exit|close|stop)\b/.test(normalized);
    return {
      intent: "recruiter_mode",
      confidence: 0.94,
      recruiterTarget: !turnOff,
      spokenReply: turnOff ? "Exiting recruiter mode." : "Enabling recruiter mode.",
      displayReply: turnOff ? "Recruiter Mode disabled." : "Recruiter Mode enabled.",
      cleanedQuery,
    };
  }

  // 3. Music & Sound toggle & scroll
  if (/\b(music|soundtrack|background audio|bgm)\b/.test(normalized)) {
    const turnOff = /\b(off|stop|mute|pause|disable)\b/.test(normalized);
    const turnOn = /\b(on|play|start|resume|enable|unmute)\b/.test(normalized);
    const target = turnOff ? false : turnOn ? true : undefined;
    return {
      intent: "music_toggle",
      confidence: 0.95,
      musicTarget: target,
      spokenReply: target === false ? "Turning off background music." : "Starting cinematic background music.",
      displayReply: target === false ? "Cinematic background music turned OFF." : "Cinematic background music turned ON.",
      cleanedQuery,
    };
  }
  if (/\b(mute|unmute|toggle sound|sound effects|audio effects)\b/.test(normalized)) {
    return {
      intent: "sound_toggle",
      confidence: 0.92,
      spokenReply: "Toggling interface sound effects.",
      displayReply: "Toggled interface sound effects.",
      cleanedQuery,
    };
  }
  if (/\b(scroll to top|back to top|go to top)\b/.test(normalized)) {
    return {
      intent: "scroll_top",
      confidence: 0.95,
      spokenReply: "Scrolling to the top.",
      displayReply: "Scrolled to the top of the page.",
      cleanedQuery,
    };
  }

  // 4. Completion & Remaining Projects Analytics
  if (
    /\b(completion|percentage|percent|remaining|how many projects|progress|milestone)\b/.test(
      normalized
    )
  ) {
    const summary = getExpertiseProgressSummary();
    const topRemaining = summary.items
      .filter((i) => i.remaining > 0)
      .slice(0, 3)
      .map((i) => `${i.label} (${i.percent}%, ${i.remaining} remaining)`)
      .join(", ");

    return {
      intent: "completion_status",
      confidence: 0.94,
      routeHref: hasActionVerb ? "/gallery" : undefined,
      spokenReply: `Your portfolio is ${summary.overallPercent}% complete with ${summary.totalPublished} published works and ${summary.totalRemaining} projects remaining across ${summary.items.length} expertise areas.`,
      displayReply: `Portfolio Milestone: ${summary.overallPercent}% complete (${summary.totalPublished}/${summary.totalTarget} published, ${summary.totalRemaining} remaining). Next targets: ${topRemaining}.`,
      cleanedQuery,
    };
  }

  // 5. Specific Gallery Category Navigation
  if (hasActionVerb || normalized.includes("gallery")) {
    for (const gal of GALLERY_SLUG_MAP) {
      if (gal.keywords.some((kw) => cleanedQuery === kw || normalized.includes(kw))) {
        const results = searchPortfolio(gal.label, "creative_category", 4);
        return {
          intent: "navigate",
          confidence: 0.91,
          routeHref: `/gallery/${gal.slug}`,
          results,
          spokenReply: `Opening ${gal.label} gallery.`,
          displayReply: `Navigating to ${gal.label} (/gallery/${gal.slug}).`,
          cleanedQuery,
        };
      }
    }
  }

  // 6. Specific Project Lookup & Direct Navigation (e.g. "open EduTrack AI", "show DeepAstro")
  const searchResults = searchPortfolio(cleanedQuery || normalized, "all", 5);
  if (
    searchResults.length > 0 &&
    /\b(open|launch|go to|navigate)\b/.test(normalized) &&
    cleanedQuery.length >= 3
  ) {
    const top = searchResults[0];
    return {
      intent: "navigate",
      confidence: 0.9,
      routeHref: top.href,
      results: searchResults,
      spokenReply: `Opening ${top.title}.`,
      displayReply: `Found ${top.title} — opening ${top.href}.`,
      cleanedQuery,
    };
  }

  // 7. Top-level Route Navigation
  for (const route of ROUTE_SYNONYMS) {
    if (
      route.patterns.some(
        (pat) => cleanedQuery === pat || (hasActionVerb && normalized.includes(pat))
      )
    ) {
      return {
        intent: "navigate",
        confidence: 0.92,
        routeHref: route.href,
        spokenReply: `Opening ${route.label}.`,
        displayReply: `Navigating to ${route.label} (${route.href}).`,
        cleanedQuery,
      };
    }
  }

  // 8. Portfolio Search Results (for queries like "show me edutrack", "find fintech projects", "vfx")
  if (searchResults.length > 0) {
    const names = searchResults
      .slice(0, 3)
      .map((r) => r.title)
      .join(", ");
    return {
      intent: "search_portfolio",
      confidence: 0.85,
      results: searchResults,
      spokenReply: `I found ${searchResults.length} matching items in the portfolio, including ${names}.`,
      displayReply: `Found ${searchResults.length} portfolio matches for "${cleanedQuery}":`,
      cleanedQuery,
    };
  }

  // 9. Open-ended AI / Conversational Fallback
  return {
    intent: "ai_query",
    confidence: 0.65,
    spokenReply: "",
    displayReply: "",
    cleanedQuery,
  };
}
