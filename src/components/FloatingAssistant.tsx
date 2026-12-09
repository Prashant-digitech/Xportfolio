"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MessageSquare,
  ArrowUp,
  ArrowUpRight,
  Send,
  X,
  Bot,
  User,
  Sparkles,
  Zap,
  Briefcase,
  Bookmark,
  RotateCcw,
  FileText,
  Download,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ProfileData } from "@/app/page";
import { usePortfolio } from "@/components/PortfolioContext";
import {
  searchPortfolio,
  type PortfolioSearchResult,
  type SearchCategoryFilter,
} from "@/lib/portfolioSearch";
import { trackEvent } from "@/utils/telemetry";

interface FloatingAssistantProps {
  profile: ProfileData;
  recruiterMode: boolean;
  onToggleRecruiterMode: (val: boolean) => void;
}

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  results?: PortfolioSearchResult[];
  poweredBy?: "ai" | "local";
  isSynthesizing?: boolean;
  showResumeCard?: boolean;
}

const CATEGORY_FILTERS: { id: SearchCategoryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "product", label: "UI/UX" },
  { id: "artwork", label: "Art & Posters" },
  { id: "creative_category", label: "Galleries" },
  { id: "motion", label: "Motion & VFX" },
  { id: "lab", label: "Sections" },
];

const QUICK_PROMPTS: { label: string; icon?: "briefcase" | "zap" }[] = [
  { label: "Find Fintech UX", icon: "zap" },
  { label: "Movie Posters" },
  { label: "4K VFX Reels" },
  { label: "Who is Prashant?" },
  { label: "Show Skills" },
  { label: "Download Resume" },
  { label: "Enable Recruiter Mode", icon: "briefcase" },
];

function getFilterLabel(filter: SearchCategoryFilter): string {
  return CATEGORY_FILTERS.find((item) => item.id === filter)?.label || "All";
}

function isSkillsIntent(query: string): boolean {
  const lower = query.trim().toLowerCase();
  return (
    lower === "show skills" ||
    /\b(skills?|programming|languages?|tech\s*stack)\b/i.test(query)
  );
}

function createWelcomeMessage(profile: ProfileData): Message {
  const firstName = profile.name.split(" ")[0] || "Prashant";
  return {
    id: "welcome",
    sender: "bot",
    poweredBy: "local",
    text: `Welcome! I'm ${firstName}'s Hybrid AI Project Search Assistant. Search any UX case study, movie poster, gallery room, 4K VFX reel, or ask about skills, credentials, and hiring.`,
  };
}

/**
 * Generates an instant deterministic local response covering profile, skills,
 * education, contact details, and matched portfolio items when AI is in flight or unavailable.
 */
function buildLocalAnswer(
  query: string,
  matches: PortfolioSearchResult[],
  profile: ProfileData,
  activeFilter: SearchCategoryFilter
): string {
  const firstName = profile.name.split(" ")[0] || "Prashant";

  if (isSkillsIntent(query)) {
    return `${firstName}'s technical stack spans HTML, CSS, JavaScript, TypeScript, PHP, React JS, Next.js, Bootstrap, Tailwind CSS, and WordPress. On the creative & motion side, he specializes in Figma, Adobe Photoshop CC, Illustrator CC, After Effects, Premiere Pro, and DaVinci Resolve.`;
  }

  if (
    /\b(certificat|education|degree|mtech|vtu|credentials?|arena|cisco)\b/i.test(
      query
    )
  ) {
    return `${firstName} holds 17 verified academic & professional records in his Journey Archive (/journey):\n• M.Tech. in Production Management — University 2nd Rank / Silver Medalist (VTU)\n• B.E. in Mechanical Engineering — First Class (Gujarat University)\n• Google UX Design, Microsoft Azure AI & AZ-900, EY & Cisco CCNA\n• Professional Web Design & Development (Arena Animation) & C/C++`;
  }

  if (
    /\b(contact|email|phone|book meeting|meeting|call|reach)\b/i.test(query)
  ) {
    return `You can connect with ${firstName} directly:\n• Email: ${profile.email}\n• Phone: ${profile.phone}\n• Location: ${profile.location}\n\nOpen the Contact or Recruiter Dossier card below to send an inquiry or book a session.`;
  }

  if (
    /\b(hi|hello|hey|who are you|who is prashant|about prashant|bio)\b/i.test(
      query
    )
  ) {
    return `${profile.name} is an ${profile.title} based in ${profile.location} with ${profile.experience} of experience and ${profile.projects} shipped projects. Holding a B.E. in Mechanical Engineering and an M.Tech. in Production Management (VTU 2nd Rank / Silver Medal), he unites AI-native UX systems, React/Next.js engineering, visual brand direction, and 4K motion VFX — having mentored 2,000+ learners.`;
  }

  if (matches.length > 0) {
    const scope =
      activeFilter !== "all" ? ` in ${getFilterLabel(activeFilter)}` : "";
    const topSummary = matches
      .slice(0, 3)
      .map((item) => {
        const tools =
          item.tools.length > 0 ? ` — ${item.tools.slice(0, 3).join(", ")}` : "";
        return `• ${item.title} (${item.categoryBadge})${tools}`;
      })
      .join("\n");

    return `Found ${matches.length} curated ${
      matches.length === 1 ? "match" : "matches"
    } for "${query}"${scope}:\n${topSummary}\n\nClick Open on any card below to inspect it, or Save supported projects to your Shortlist.`;
  }

  if (activeFilter !== "all") {
    return `No catalog items matched "${query}" inside "${getFilterLabel(
      activeFilter
    )}". Try switching the filter chip above to "All" or searching for "Fintech UX", "DeepAstro", "Movie Posters", or "4K VFX".`;
  }

  return `No exact catalog items matched "${query}". Try searching by discipline or project — for example: "Fintech UX", "DeepAstro", "Veronixx", "Movie Posters", "4K VFX Reels", or "My Journey".`;
}

/**
 * Builds a strictly grounded system prompt from Prashant's verified profile
 * and the exact search matches so the LLM never fabricates projects.
 */
function buildGroundedSystemPrompt(
  profile: ProfileData,
  matches: PortfolioSearchResult[],
  activeFilter: SearchCategoryFilter
): string {
  const catalogContext =
    matches.length > 0
      ? matches
          .map(
            (m, i) =>
              `${i + 1}. "${m.title}" [${m.categoryBadge}] (${m.href}) | Tools: ${
                m.tools.join(", ") || "Portfolio Craft"
              } | Summary: ${m.description}`
          )
          .join("\n")
      : `No direct catalog matches were found under filter "${getFilterLabel(
          activeFilter
        )}".`;

  return [
    `You are PS AI Assistant, the futuristic portfolio & project-search assistant for ${profile.name}.`,
    `Verified Profile: ${profile.title} | Location: ${profile.location} | Experience: ${profile.experience} | Shipped: ${profile.projects} | Contact: ${profile.email}, ${profile.phone}.`,
    `Verified Education & Credentials: B.E. Mechanical Engineering (Gujarat University), M.Tech. Production Management (VTU University 2nd Rank / Silver Medalist), 2,000+ learners mentored, 17 verified credentials (Google UX, Microsoft Azure AI/AZ-900, EY, Arena Animation, Cisco CCNA).`,
    `Verified Technical Stack: HTML, CSS, JavaScript, TypeScript, React JS, Next.js, Tailwind CSS, Bootstrap, PHP, WordPress.`,
    `Verified Design & Motion Tools: Figma, Adobe Photoshop CC, Illustrator CC, After Effects, Premiere Pro, DaVinci Resolve, Canva Pro.`,
    `Top Matched Portfolio Items for this query:\n${catalogContext}`,
    `Rules: Answer in 2-4 concise, helpful sentences or compact bullets. ONLY reference projects, credentials, and tools present in the verified profile and matched items above—never invent projects or metrics. Point the user to the interactive result cards rendered below when matches exist.`,
  ].join("\n\n");
}

interface SearchResultCardProps {
  item: PortfolioSearchResult;
  isSaved: boolean;
  onToggleSave: (shortlistId: string) => void;
  onOpen: () => void;
  isInstantMotion: boolean;
  isReducedOrMinimal: boolean;
  index: number;
}

function SearchResultCard({
  item,
  isSaved,
  onToggleSave,
  onOpen,
  isInstantMotion,
  isReducedOrMinimal,
  index,
}: SearchResultCardProps) {
  return (
    <motion.div
      initial={
        isInstantMotion
          ? false
          : isReducedOrMinimal
          ? { opacity: 0 }
          : { opacity: 0, y: 8 }
      }
      animate={isReducedOrMinimal ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={
        isInstantMotion
          ? { duration: 0 }
          : isReducedOrMinimal
          ? { duration: 0.12 }
          : { duration: 0.22, delay: Math.min(index * 0.04, 0.2) }
      }
      className="group rounded-xl border border-white/12 bg-[#0B1220]/95 hover:border-cyan-300/55 hover:shadow-[0_0_16px_rgba(0,229,255,0.14)] transition-all p-2.5 flex flex-col gap-2 min-w-0"
    >
      <div className="flex items-start gap-2.5 min-w-0">
        <div className="relative w-16 h-12 rounded-lg overflow-hidden bg-[#06070A] border border-white/10 shrink-0">
          <Image
            src={item.image}
            alt={item.title}
            width={64}
            height={48}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <span
            style={{ color: "#00E5FF" }}
            className="inline-block px-1.5 py-0.5 rounded bg-[#00E5FF]/12 border border-[#00E5FF]/30 text-[9px] font-mono font-bold uppercase tracking-wider mb-0.5 max-w-full truncate"
          >
            {item.categoryBadge}
          </span>
          <h5 className="keep-white text-xs font-bold text-white leading-snug line-clamp-1">
            {item.title}
          </h5>
          <p className="text-[10px] text-slate-400 leading-snug line-clamp-1">
            {item.subtitle}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-1.5 pt-1 border-t border-white/8">
        <div className="flex flex-wrap items-center gap-1 min-w-0">
          {item.tools.slice(0, 3).map((tool) => (
            <span
              key={tool}
              className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] font-mono text-slate-300 truncate max-w-[110px]"
            >
              {tool}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-1.5 ml-auto shrink-0">
          {item.shortlistId && (
            <button
              type="button"
              onClick={() => onToggleSave(item.shortlistId!)}
              aria-pressed={isSaved}
              aria-label={
                isSaved
                  ? `Remove ${item.title} from shortlist`
                  : `Save ${item.title} to shortlist`
              }
              className={`px-2 py-1 rounded-lg border text-[10px] font-mono font-bold flex items-center gap-1 transition-colors cursor-pointer ${
                isSaved
                  ? "bg-[#00E5FF] text-black border-[#00E5FF]"
                  : "bg-white/5 text-slate-200 border-white/20 hover:border-cyan-300 hover:text-cyan-300"
              }`}
            >
              <Bookmark className="w-3 h-3" aria-hidden="true" />
              <span>{isSaved ? "Saved" : "Save"}</span>
            </button>
          )}

          <Link
            href={item.href}
            aria-label={`Open ${item.title}`}
            onClick={onOpen}
            className="px-2.5 py-1 rounded-lg bg-gradient-to-r from-[#00E5FF] to-[#38BDF8] text-black text-[10px] font-black uppercase tracking-wide flex items-center gap-1 hover:brightness-110 transition-all"
          >
            <span>Open</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Floating hybrid AI assistant & visual portfolio search drawer with Scroll-to-Top control.
 */
export default function FloatingAssistant({
  profile,
  recruiterMode,
  onToggleRecruiterMode,
}: FloatingAssistantProps) {
  const prefersReduced = useReducedMotion();
  const { isInShortlist, toggleShortlist, preferences } = usePortfolio();
  const isInstantMotion =
    Boolean(prefersReduced) || preferences.motion === "minimal";
  const isReducedOrMinimal =
    isInstantMotion || preferences.motion === "reduced";
  const fullFx = !isReducedOrMinimal && preferences.motion === "full";

  const [showScrollUp, setShowScrollUp] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [inputMsg, setInputMsg] = useState("");
  const [activeFilter, setActiveFilter] = useState<SearchCategoryFilter>("all");
  const [lastSearchQuery, setLastSearchQuery] = useState("");
  const [messages, setMessages] = useState<Message[]>(() => [
    createWelcomeMessage(profile),
  ]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const launcherRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const activeControllerRef = useRef<AbortController | null>(null);
  const msgCounterRef = useRef(0);

  const nextMessageSeq = () => {
    msgCounterRef.current += 1;
    return `${Date.now()}-${msgCounterRef.current}`;
  };

  const closeAssistant = (restoreFocus = false) => {
    setChatOpen(false);
    if (restoreFocus) {
      window.setTimeout(() => launcherRef.current?.focus(), 0);
    }
  };

  // Monitor scroll for Scroll-to-Top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollUp(window.scrollY > 400);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Global keyboard shortcuts: Ctrl+/ or Cmd+/ toggles drawer; Escape closes when open
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "/") {
        e.preventDefault();
        setChatOpen((prev) => !prev);
        return;
      }

      if (e.key === "Escape" && chatOpen) {
        const focusWasInside = Boolean(
          dialogRef.current?.contains(document.activeElement)
        );
        closeAssistant(focusWasInside);
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [chatOpen]);

  // Auto-focus search input whenever the chat drawer opens
  useEffect(() => {
    if (!chatOpen) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [chatOpen]);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: isReducedOrMinimal ? "auto" : "smooth",
    });
  }, [messages, isReducedOrMinimal]);

  // Abort any in-flight AI request on unmount
  useEffect(() => {
    return () => {
      activeControllerRef.current?.abort();
    };
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: isReducedOrMinimal ? "auto" : "smooth",
    });
  };

  const handleClearChat = () => {
    activeControllerRef.current?.abort();
    activeControllerRef.current = null;
    setMessages([createWelcomeMessage(profile)]);
    setLastSearchQuery("");
    setInputMsg("");
  };

  const handleSendMessage = async (
    rawText: string,
    filterOverride?: SearchCategoryFilter
  ) => {
    const text = rawText.trim();
    if (!text) return;

    const effectiveFilter = filterOverride ?? activeFilter;
    const normalized = text.toLowerCase();

    // 1. Direct utility intents
    if (
      normalized === "clear chat" ||
      normalized === "clear" ||
      normalized === "reset chat"
    ) {
      handleClearChat();
      return;
    }

    if (/\b(disable|exit|turn off|off)\s+recruiter(\s+mode)?\b/i.test(text)) {
      const seq = nextMessageSeq();
      onToggleRecruiterMode(false);
      setInputMsg("");
      setMessages((prev) => [
        ...prev,
        { id: `user-${seq}`, sender: "user", text },
        {
          id: `bot-${seq}`,
          sender: "bot",
          poweredBy: "local",
          text: "Recruiter Mode disabled. Restoring full interactive showcase and ambient animations.",
        },
      ]);
      return;
    }

    if (
      normalized === "enable recruiter mode" ||
      normalized === "recruiter mode" ||
      normalized === "enable recruiter" ||
      /\b(enable|activate|turn on|switch to)\s+recruiter(\s+mode)?\b/i.test(text)
    ) {
      const seq = nextMessageSeq();
      onToggleRecruiterMode(true);
      setInputMsg("");
      const recruiterMatches = searchPortfolio("recruiter", "all", 2);
      setMessages((prev) => [
        ...prev,
        { id: `user-${seq}`, sender: "user", text },
        {
          id: `bot-${seq}`,
          sender: "bot",
          poweredBy: "local",
          text: "Recruiter Mode is now active — displaying the fast-scan candidate dossier, verified credentials, and impact metrics.",
          results: recruiterMatches,
        },
      ]);
      return;
    }

    if (
      normalized === "download resume" ||
      normalized === "resume pdf" ||
      /\b(download|open|get)\s+(my\s+)?resume(\s+pdf)?\b/i.test(text)
    ) {
      const seq = nextMessageSeq();
      setInputMsg("");
      const dossierMatches = searchPortfolio("recruiter", "all", 2);
      setMessages((prev) => [
        ...prev,
        { id: `user-${seq}`, sender: "user", text },
        {
          id: `bot-${seq}`,
          sender: "bot",
          poweredBy: "local",
          showResumeCard: true,
          text: "Here is Prashant Sisodhiya's verified Resume PDF along with the Recruiter Dossier link.",
          results: dossierMatches,
        },
      ]);
      return;
    }

    // 2. Instant in-browser search (< 10ms) + local fallback synthesis
    const seq = nextMessageSeq();
    const userMessageId = `user-${seq}`;
    const botMessageId = `bot-${seq}`;

    setLastSearchQuery(text);
    setInputMsg("");

    const matches = searchPortfolio(text, effectiveFilter, 5);
    const localAnswer = buildLocalAnswer(
      text,
      matches,
      profile,
      effectiveFilter
    );

    setMessages((prev) => [
      ...prev,
      { id: userMessageId, sender: "user", text },
      {
        id: botMessageId,
        sender: "bot",
        text: localAnswer,
        results: matches,
        poweredBy: "local",
        isSynthesizing: true,
      },
    ]);

    // 3. Hybrid AI synthesis with 5s AbortController timeout & grounded context
    activeControllerRef.current?.abort();
    const controller = new AbortController();
    activeControllerRef.current = controller;
    const timeoutId = window.setTimeout(() => controller.abort(), 5000);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: text,
          system: buildGroundedSystemPrompt(profile, matches, effectiveFilter),
          maxTokens: 320,
          temperature: 0.3,
        }),
        signal: controller.signal,
      });

      if (!res.ok) {
        throw new Error(`AI endpoint HTTP ${res.status}`);
      }

      const data = (await res.json()) as {
        success?: boolean;
        content?: string;
      };

      const aiContent =
        data?.success && typeof data.content === "string"
          ? data.content.trim()
          : "";

      if (!controller.signal.aborted && aiContent) {
        const finalAiText =
          isSkillsIntent(text) && !aiContent.includes("HTML, CSS, JavaScript")
            ? `${aiContent}\n\nVerified Stack: HTML, CSS, JavaScript, TypeScript, React JS, Next.js, Tailwind CSS, Bootstrap, PHP, WordPress.`
            : aiContent;

        setMessages((prev) =>
          prev.map((m) =>
            m.id === botMessageId
              ? {
                  ...m,
                  text: finalAiText,
                  poweredBy: "ai",
                  isSynthesizing: false,
                }
              : m
          )
        );
        return;
      }

      setMessages((prev) =>
        prev.map((m) =>
          m.id === botMessageId ? { ...m, isSynthesizing: false } : m
        )
      );
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === botMessageId ? { ...m, isSynthesizing: false } : m
        )
      );
    } finally {
      window.clearTimeout(timeoutId);
      if (activeControllerRef.current === controller) {
        activeControllerRef.current = null;
      }
    }
  };

  const handleFilterClick = (nextFilter: SearchCategoryFilter) => {
    setActiveFilter(nextFilter);
    const activeQuery = inputMsg.trim() || lastSearchQuery;
    if (activeQuery) {
      void handleSendMessage(activeQuery, nextFilter);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[99] flex flex-col items-end space-y-3 sm:space-y-4">
      {/* 1. Scroll-To-Top Floating Button */}
      <AnimatePresence>
        {showScrollUp && !chatOpen && (
          <motion.button
            type="button"
            initial={
              isReducedOrMinimal
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.85, y: 10 }
            }
            animate={
              isReducedOrMinimal
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              isReducedOrMinimal
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.85, y: 10 }
            }
            transition={
              isInstantMotion
                ? { duration: 0 }
                : isReducedOrMinimal
                ? { duration: 0.12 }
                : { duration: 0.2 }
            }
            whileHover={isReducedOrMinimal ? undefined : { scale: 1.08 }}
            whileTap={isReducedOrMinimal ? undefined : { scale: 0.92 }}
            onClick={handleScrollToTop}
            aria-label="Scroll to Top"
            title="Scroll to Top"
            className="w-11 h-11 rounded-full bg-[#090D16]/90 backdrop-blur-md border border-[#F5BA42]/50 flex items-center justify-center text-[#F5BA42] cursor-pointer shadow-[0_0_16px_rgba(245,186,66,0.22)] hover:border-cyan-300 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(0,229,255,0.35)] transition-colors duration-200 z-[99]"
          >
            <ArrowUp className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* 2. Hybrid AI Project-Search Dialog Drawer */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="PS AI Project Search Assistant"
            initial={
              isReducedOrMinimal
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94, y: 18 }
            }
            animate={
              isReducedOrMinimal
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              isReducedOrMinimal
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94, y: 18 }
            }
            transition={
              isInstantMotion
                ? { duration: 0 }
                : isReducedOrMinimal
                ? { duration: 0.12 }
                : { type: "spring", stiffness: 320, damping: 26 }
            }
            className="w-[calc(100vw-2rem)] sm:w-[420px] h-[560px] max-h-[82vh] rounded-2xl p-[1.5px] bg-gradient-to-br from-[#00E5FF]/85 via-[#F5BA42]/80 to-[#00E5FF]/85 shadow-[0_18px_55px_rgba(0,0,0,0.65),0_0_34px_rgba(0,229,255,0.22)] flex flex-col overflow-hidden"
          >
            <div className="w-full h-full rounded-[15px] bg-[#080C15]/95 backdrop-blur-2xl text-slate-100 flex flex-col overflow-hidden">
              {/* Header with Electric Star & Lightning Badge */}
              <div className="relative px-3.5 py-3 bg-gradient-to-r from-[#0B1220] via-[#101829] to-[#171323] border-b border-[#00E5FF]/25 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="relative w-9 h-9 rounded-xl p-[1px] bg-gradient-to-br from-[#00E5FF] to-[#F5BA42] shadow-[0_0_16px_rgba(0,229,255,0.35)] shrink-0">
                    <div
                      style={{ color: "#00E5FF" }}
                      className="w-full h-full rounded-[11px] bg-[#060911] flex items-center justify-center"
                    >
                      <Sparkles className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-gradient-to-br from-[#F5BA42] to-[#00E5FF] text-black flex items-center justify-center shadow-md">
                      <Zap className="w-2.5 h-2.5 fill-black" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h4 className="keep-white font-black text-xs tracking-wider uppercase text-white truncate">
                        PS AI Assistant
                      </h4>
                      <span
                        style={{ color: "#00E5FF" }}
                        className="px-1.5 py-0.5 rounded bg-[#00E5FF]/15 border border-[#00E5FF]/40 text-[9px] font-mono font-bold uppercase"
                      >
                        Hybrid
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span
                        className={`w-1.5 h-1.5 rounded-full bg-emerald-400 ${
                          fullFx ? "animate-pulse" : ""
                        }`}
                      />
                      <span className="text-[10px] font-mono text-slate-300 truncate">
                        {recruiterMode
                          ? "Recruiter Mode Active"
                          : "AI + Visual Catalog Search"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <span className="hidden sm:inline-flex px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] font-mono text-slate-300 mr-1">
                    Ctrl+/
                  </span>
                  <button
                    type="button"
                    onClick={handleClearChat}
                    aria-label="Clear chat"
                    title="Clear chat"
                    className="p-1.5 rounded-lg text-slate-300 hover:text-[#F5BA42] hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => closeAssistant(true)}
                    aria-label="Close AI Assistant"
                    title="Close AI Assistant (Esc)"
                    className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Interactive Category Filter Row */}
              <div
                role="group"
                aria-label="Filter search results by category"
                className="px-3 py-2 border-b border-white/10 bg-[#0A101D]/90 flex flex-wrap items-center gap-1.5 shrink-0"
              >
                {CATEGORY_FILTERS.map((filter) => {
                  const isActive = activeFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      onClick={() => handleFilterClick(filter.id)}
                      aria-pressed={isActive}
                      className={`px-2.5 py-1 rounded-full border text-[10px] font-mono transition-all cursor-pointer ${
                        isActive
                          ? "bg-gradient-to-r from-[#00E5FF] to-[#38BDF8] text-black font-bold border-[#00E5FF] shadow-[0_0_12px_rgba(0,229,255,0.3)]"
                          : "bg-white/5 text-slate-300 border-white/15 hover:border-cyan-300/50 hover:text-white"
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>

              {/* Chat Messages & Visual Result Cards */}
              <div
                role="log"
                aria-live="polite"
                aria-label="Assistant messages"
                className="flex-1 min-h-0 p-3.5 overflow-y-auto overflow-x-hidden space-y-3.5 no-scrollbar bg-[#060911]/80"
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2 min-w-0 ${
                      msg.sender === "user" ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    <div
                      style={
                        msg.sender === "bot" ? { color: "#00E5FF" } : undefined
                      }
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border ${
                        msg.sender === "user"
                          ? "bg-[#F5BA42]/15 border-[#F5BA42]/60 text-[#F5BA42]"
                          : "bg-[#0E1626] border-[#00E5FF]/40"
                      }`}
                    >
                      {msg.sender === "user" ? (
                        <User className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Bot className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </div>

                    <div
                      className={`min-w-0 max-w-[85%] space-y-2 ${
                        msg.sender === "user" ? "items-end flex flex-col" : ""
                      }`}
                    >
                      <div
                        className={`min-w-0 max-w-full break-words [overflow-wrap:anywhere] rounded-2xl p-3 text-xs leading-relaxed ${
                          msg.sender === "user"
                            ? "bg-gradient-to-r from-[#F5BA42] to-[#FCD34D] text-black font-semibold rounded-tr-none shadow-md"
                            : "bg-[#0F172A]/95 border border-white/10 text-slate-100 rounded-tl-none shadow-sm whitespace-pre-line"
                        }`}
                      >
                        {msg.sender === "bot" && (msg.poweredBy || msg.isSynthesizing) && (
                          <div className="flex items-center justify-between gap-2 mb-1.5 pb-1.5 border-b border-white/8">
                            <span
                              style={{
                                color:
                                  msg.poweredBy === "ai" ? "#00E5FF" : "#F5BA42",
                              }}
                              className="inline-flex items-center gap-1 text-[9px] font-mono font-bold uppercase tracking-wider"
                            >
                              {msg.poweredBy === "ai" ? (
                                <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
                              ) : (
                                <Zap className="w-2.5 h-2.5" aria-hidden="true" />
                              )}
                              <span>
                                {msg.poweredBy === "ai"
                                  ? "AI Synthesized"
                                  : "Instant Local"}
                              </span>
                            </span>

                            {msg.isSynthesizing && (
                              <span
                                style={{ color: "#00E5FF" }}
                                className="text-[9px] font-mono"
                              >
                                Enhancing with AI…
                              </span>
                            )}
                          </div>
                        )}

                        <span>{msg.text}</span>

                        {msg.showResumeCard && (
                          <a
                            href="/resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() =>
                              trackEvent(
                                "resume_download",
                                "AI Assistant Resume PDF",
                                "/resume.pdf"
                              )
                            }
                            className="mt-2.5 flex items-center justify-between gap-2.5 p-2.5 rounded-xl bg-gradient-to-r from-[#00E5FF]/15 via-[#11192B] to-[#F5BA42]/15 border border-[#00E5FF]/45 hover:border-[#00E5FF] transition-all"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <div
                                style={{ color: "#00E5FF" }}
                                className="w-8 h-8 rounded-lg bg-[#00E5FF]/20 border border-[#00E5FF]/40 flex items-center justify-center shrink-0"
                              >
                                <FileText className="w-4 h-4" aria-hidden="true" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-white truncate">
                                  Download Resume PDF
                                </p>
                                <p className="text-[10px] font-mono text-slate-300 truncate">
                                  Verified Curriculum Vitae
                                </p>
                              </div>
                            </div>
                            <span className="px-2 py-1 rounded-lg bg-[#00E5FF] text-black text-[10px] font-black uppercase flex items-center gap-1 shrink-0">
                              <Download className="w-3 h-3" aria-hidden="true" />
                              <span>PDF</span>
                            </span>
                          </a>
                        )}
                      </div>

                      {/* Visual Search Result Cards */}
                      {msg.results && msg.results.length > 0 && (
                        <div className="space-y-2">
                          {msg.results.map((item, idx) => (
                            <SearchResultCard
                              key={`${msg.id}-${item.id}`}
                              item={item}
                              index={idx}
                              isInstantMotion={isInstantMotion}
                              isReducedOrMinimal={isReducedOrMinimal}
                              isSaved={
                                item.shortlistId
                                  ? isInShortlist(item.shortlistId)
                                  : false
                              }
                              onToggleSave={toggleShortlist}
                              onOpen={() => {
                                trackEvent(
                                  "project_open",
                                  `AI Search: ${item.title}`,
                                  item.href
                                );
                                setChatOpen(false);
                              }}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Prompts */}
              <div className="px-3 py-2 border-t border-white/10 bg-[#0A101D]/95 flex flex-col gap-1.5 shrink-0">
                <span className="text-[9px] text-slate-400 font-mono font-bold uppercase tracking-wider">
                  Quick Prompts & Actions
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => void handleSendMessage(chip.label)}
                      className="px-2 py-1 rounded-full border border-[#F5BA42]/30 bg-[#0F172A] hover:border-cyan-300 hover:text-cyan-300 text-[10px] font-medium text-[#F5BA42] transition-colors cursor-pointer flex items-center gap-1"
                    >
                      {chip.icon === "briefcase" && (
                        <Briefcase className="w-2.5 h-2.5" aria-hidden="true" />
                      )}
                      {chip.icon === "zap" && (
                        <Zap className="w-2.5 h-2.5" aria-hidden="true" />
                      )}
                      <span>{chip.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Search / Chat Input Footer */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void handleSendMessage(inputMsg);
                }}
                className="p-2.5 border-t border-white/10 bg-[#0B111E] flex items-center gap-2 shrink-0"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={inputMsg}
                  onChange={(e) => setInputMsg(e.target.value)}
                  placeholder="Search any project, tool, poster, UX study, or ask AI..."
                  aria-label="Search any project or ask PS AI Assistant"
                  className="flex-1 min-w-0 bg-[#05080F] border border-white/15 rounded-xl px-3 py-2 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-[#00E5FF] transition-colors"
                />
                <button
                  type="submit"
                  disabled={!inputMsg.trim()}
                  aria-label="Send message"
                  className="p-2.5 bg-gradient-to-r from-[#00E5FF] to-[#F5BA42] text-black rounded-xl hover:brightness-110 transition-all cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed shrink-0"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Main Electric Star & Lightning Floating Orb Button */}
      <motion.button
        ref={launcherRef}
        type="button"
        whileHover={isReducedOrMinimal ? undefined : { scale: 1.06 }}
        whileTap={isReducedOrMinimal ? undefined : { scale: 0.94 }}
        onClick={() => setChatOpen((prev) => !prev)}
        aria-label={chatOpen ? "Close AI Assistant" : "Open AI Assistant"}
        aria-expanded={chatOpen}
        title="PS AI Assistant (Ctrl+/)"
        className="w-14 h-14 rounded-full p-[2px] bg-gradient-to-br from-[#00E5FF] via-[#F5BA42] to-[#00E5FF] shadow-[0_8px_28px_rgba(0,229,255,0.32),0_0_24px_rgba(245,186,66,0.22)] cursor-pointer relative z-[99] flex items-center justify-center"
      >
        {fullFx && !chatOpen && (
          <span
            aria-hidden="true"
            className="absolute -inset-1 rounded-full border border-[#00E5FF]/55 animate-ping opacity-40 pointer-events-none"
          />
        )}

        <span
          style={{ color: "#00E5FF" }}
          className="w-full h-full rounded-full bg-[#080C15] flex items-center justify-center relative"
        >
          {chatOpen ? (
            <X className="w-6 h-6 stroke-[2.5]" aria-hidden="true" />
          ) : (
            <MessageSquare className="w-5 h-5" aria-hidden="true" />
          )}
        </span>

        {!chatOpen && (
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-[#F5BA42] to-[#00E5FF] text-black flex items-center justify-center shadow-[0_0_10px_rgba(245,186,66,0.6)] border border-[#080C15]"
          >
            <Zap className="w-3 h-3 fill-black" />
          </span>
        )}
      </motion.button>
    </div>
  );
}
