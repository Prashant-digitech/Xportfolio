"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Laptop, Settings, User, Menu, X, Briefcase, Upload, ChevronDown, Check, Search, Command, Sliders, Volume2, VolumeX, ExternalLink, Bookmark } from "lucide-react";
import { useTheme } from "next-themes";
import { ProfileData } from "@/app/page";
import { usePortfolio } from "@/components/PortfolioContext";
import { trackEvent } from "@/utils/telemetry";
import { uxProjectsList } from "@/data/uxProjects";
import QRCode from "qrcode";

interface NavbarProps {
  profile: ProfileData;
  onUpdateProfile: (newProfile: ProfileData) => void;
  recruiterMode: boolean;
  onToggleRecruiterMode: (val: boolean) => void;
  onOpenUpload?: () => void;
  onOpenCommandPalette?: () => void;
  onOpenControlCenter?: () => void;
  soundEnabled?: boolean;
  onToggleSound?: () => void;
}

export default function Navbar({ profile, onUpdateProfile, recruiterMode, onToggleRecruiterMode, onOpenUpload, onOpenCommandPalette, onOpenControlCenter, soundEnabled = false, onToggleSound }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { shortlistIds, setShortlistDrawerOpen } = usePortfolio();
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScrollProgress = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentProgress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }
    };
    window.addEventListener("scroll", handleScrollProgress, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollProgress);
  }, []);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);
  const [accentPopoverOpen, setAccentPopoverOpen] = useState(false);
  const accentPopoverRef = useRef<HTMLDivElement>(null);
  const themeDropdownRef = useRef<HTMLDivElement>(null);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [qrUrl, setQrUrl] = useState("");
  const [qrImage, setQrImage] = useState("");

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined") {
      setQrUrl(window.location.origin);
    }
  }, []);

  useEffect(() => {
    if (!qrUrl) return;
    QRCode.toDataURL(
      qrUrl,
      {
        width: 150,
        margin: 2,
        color: {
          dark: "#000000",
          light: "#ffffff",
        },
      },
      (err, url) => {
        if (err) {
          console.error("QR Code generation error", err);
          return;
        }
        setQrImage(url);
      }
    );
  }, [qrUrl]);
  
  // Settings form local state
  const [editForm, setEditForm] = useState<ProfileData>({ ...profile });

  // Sync settings form state when profile changes
  useEffect(() => {
    setEditForm({ ...profile });
  }, [profile]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setSettingsOpen(false);
        setAvatarOpen(false);
        setAccentPopoverOpen(false);
        setThemeDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (accentPopoverRef.current && !accentPopoverRef.current.contains(e.target as Node)) {
        setAccentPopoverOpen(false);
      }
      if (themeDropdownRef.current && !themeDropdownRef.current.contains(e.target as Node)) {
        setThemeDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = [
        "home",
        "work",
        "movie-posters",
        "photo-manipulation",
        "social-media",
        "brand-identity",
        "creative-gallery",
        "visual",
        "motion",
        "lab",
        "process",
        "websites",
        "canva-deck",
        "evolution",
        "about",
        "contact"
      ];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Home", id: "home" },
    { label: "Work", id: "work" },
    { label: "Visual", id: "visual" },
    { label: "Motion", id: "motion" },
    { label: "Lab", id: "lab" },
    { label: "Process", id: "process" },
    { label: "Websites", id: "websites" },
    { label: "Deck", id: "canva-deck" },
    { label: "Evolution", id: "evolution" },
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
  ];

  const navigateTo = (target: string) => {
    setMobileMenuOpen(false);
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }
    if (target.startsWith("/")) {
      if (target === "/" && pathname === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (target === "/#contact" && pathname === "/") {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        router.push(target);
      }
      return;
    }
    const element = document.getElementById(target);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      router.push(`/#${target}`);
    }
  };

  const scrollToSection = (id: string) => navigateTo(id);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(editForm);
    setSettingsOpen(false);
  };

  const isDark = mounted ? (resolvedTheme === "dark" || theme === "dark") : true;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#FAFAF7]/95 dark:bg-[#090A0E]/95 backdrop-blur-md border-b border-[#D6D9DE] dark:border-[rgba(212,175,55,0.38)] shadow-[0_2px_12px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_25px_rgba(0,0,0,0.5)] ${
          scrolled ? "py-2.5" : "py-4"
        }`}
      >
        <div className="max-w-[1840px] w-full mx-auto px-3 sm:px-5 lg:px-6 flex items-center justify-between gap-2 relative">
          {/* Left: Brand Logo & Title */}
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="flex items-center space-x-3 cursor-pointer group shrink-0"
          >
            {/* Glowing blue square logo */}
            <div className="w-10 h-10 bg-[#0d0d0d] border border-neon-blue rounded-xl flex items-center justify-center font-bold text-lg text-neon-blue shadow-[0_0_15px_rgba(0,240,255,0.4)] group-hover:shadow-[0_0_25px_rgba(0,240,255,0.8)] group-hover:scale-105 transition-all duration-300">
              PS
            </div>
            {/* Brand name */}
            <div className="flex md:hidden xl:flex flex-col select-none text-[#111318] dark:text-white">
              <span className="font-extrabold text-sm tracking-[0.2em] group-hover:text-gold transition-colors duration-300">
                {profile.name.split(" ")[0] || "PRASHANT"}
              </span>
              <span className="font-semibold text-[10px] tracking-[0.3em] text-[#B8941F] dark:text-gold-light group-hover:text-[#111318] dark:group-hover:text-white transition-colors duration-300">
                {profile.name.split(" ")[1] || "SISODHIYA"}
              </span>
            </div>
          </Link>

          {/* Center: Desktop Navigation Pills (Multi-Page Routes) */}
          <div className="hidden lg:flex items-center space-x-1 2xl:space-x-1.5 shrink-0">
            {[
              { label: "WORK", route: "/ux", extended: false },
              { label: "POSTERS", route: "/gallery/posters", extended: true },
              { label: "MANIPULATION", route: "/gallery/manipulation", extended: true },
              { label: "SOCIAL", route: "/gallery/social", extended: true },
              { label: "BRANDING", route: "/gallery/branding", extended: true },
              { label: "GALLERY", route: "/gallery", extended: false },
              { label: "MOTION", route: "/motion", extended: false },
              { label: "MY JOURNEY", route: "/journey", extended: false },
              { label: "ABOUT", route: "/about", extended: false },
              { label: "RESUME", route: "/resume.pdf", external: true, extended: false },
              { label: "CONTACT", route: "/contact", extended: false },
            ].map((item) => {
              const isActive = item.route === pathname || (item.route === "/gallery" && pathname.startsWith("/gallery") && !item.extended);
              if (item.external) {
                return (
                  <a
                    key={item.label}
                    href={item.route}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("resume_download", "Navbar Resume PDF", "/resume.pdf")}
                    className="h-[36px] px-2 xl:px-2.5 rounded-full border border-gray-200 dark:border-[#2A3441] text-[#0A0F1D] dark:text-[#E2E8F0] hover:text-[#003882] dark:hover:text-[#00E5FF] hover:border-[#003882]/40 dark:hover:border-[#00E5FF]/40 text-[10.5px] xl:text-[11px] font-bold uppercase tracking-normal xl:tracking-wider flex items-center whitespace-nowrap transition-all duration-200 font-sans"
                  >
                    {item.label}
                  </a>
                );
              }
              return (
                <div key={item.label} className={item.extended ? "hidden 2xl:block" : "block"}>
                  <button
                    onClick={() => {
                      trackEvent("nav_click", `Navbar: ${item.label}`, item.route);
                      navigateTo(item.route);
                    }}
                    className={`h-[36px] px-2 xl:px-2.5 rounded-full border text-[10.5px] xl:text-[11px] uppercase tracking-normal xl:tracking-wider flex items-center whitespace-nowrap transition-all duration-200 cursor-pointer font-sans ${
                      isActive
                        ? "border-[#003882] dark:border-[#00E5FF] bg-[#003882]/10 dark:bg-[#00E5FF]/10 text-[#003882] dark:text-[#00E5FF] font-extrabold shadow-[0_0_12px_rgba(0,229,255,0.2)]"
                        : "border-gray-200 dark:border-[#2A3441] text-[#0A0F1D] dark:text-[#E2E8F0] hover:text-[#003882] dark:hover:text-[#00E5FF] hover:border-gray-300 dark:hover:border-gray-500 font-semibold"
                    }`}
                  >
                    {item.label}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Far Right: Theme, Accent, Utilities (Sections 09, 13, 14) */}
          <div className="hidden md:flex items-center space-x-1 relative shrink-0">
            {/* 0. Command Palette ⌘K Trigger */}
            <button
              onClick={onOpenCommandPalette}
              className="h-[36px] px-2.5 rounded-full border border-gray-200 dark:border-[#2A3441] bg-white dark:bg-[#1A1F2B] text-[#0A0F1D] dark:text-[#F8FAFC] hover:border-[#003882] dark:hover:border-[#00E5FF] hover:text-[#003882] dark:hover:text-[#00E5FF] text-xs font-bold flex items-center space-x-1 transition-all shadow-sm cursor-pointer"
              title="Global Search & Command Palette (⌘K / Ctrl+K)"
              aria-label="Search and Command Palette"
            >
              <Search className="w-3.5 h-3.5 text-[#003882] dark:text-[#00E5FF]" />
              <kbd className="hidden xl:inline px-1 py-0.2 rounded bg-gray-100 dark:bg-white/10 text-[9px] font-mono text-gray-500 dark:text-gray-400">⌘K</kbd>
            </button>
            {/* 1. Theme Control Pill with Dropdown (Sections 14 & test 2) */}
            <div className="relative" ref={themeDropdownRef}>
              <button 
                onClick={() => setThemeDropdownOpen(!themeDropdownOpen)}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                aria-pressed={isDark}
                className={`h-[38px] px-3.5 rounded-full border transition-all duration-200 cursor-pointer flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider select-none ${
                  isDark
                    ? "bg-[#1A1F2B] border-[#2A3441] text-[#F8FAFC] shadow-sm hover:border-[#00E5FF] hover:bg-[#111827]"
                    : "bg-white border-gray-300 text-[#0A0F1D] shadow-sm hover:border-[#003882] hover:bg-gray-50"
                }`}
                title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {isDark ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-[#F5C84B] shrink-0" />
                    <span className="hidden xl:inline">THEME</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-[#003882] shrink-0" />
                    <span className="hidden xl:inline">THEME</span>
                  </>
                )}
              </button>

              {themeDropdownOpen && (
                <div className="absolute right-0 top-[calc(100%+8px)] w-36 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#2A3441] p-1.5 shadow-2xl z-50 animate-fade-in text-xs font-bold">
                  <button
                    onClick={() => { setTheme("light"); setThemeDropdownOpen(false); }}
                    className="w-full flex items-center space-x-2 px-3 py-2 rounded-xl text-left hover:bg-gray-100 dark:hover:bg-white/5 text-[#0A0F1D] dark:text-white"
                  >
                    <Sun className="w-4 h-4 text-amber-500" />
                    <span>Light</span>
                  </button>
                  <button
                    onClick={() => { setTheme("dark"); setThemeDropdownOpen(false); }}
                    className="w-full flex items-center space-x-2 px-3 py-2 rounded-xl text-left hover:bg-gray-100 dark:hover:bg-white/5 text-[#0A0F1D] dark:text-white"
                  >
                    <Moon className="w-4 h-4 text-cyan-400" />
                    <span>Dark</span>
                  </button>
                  <button
                    onClick={() => { setTheme("system"); setThemeDropdownOpen(false); }}
                    className="w-full flex items-center space-x-2 px-3 py-2 rounded-xl text-left hover:bg-gray-100 dark:hover:bg-white/5 text-[#0A0F1D] dark:text-white"
                  >
                    <Laptop className="w-4 h-4 text-slate-400" />
                    <span>System</span>
                  </button>
                </div>
              )}
            </div>

            {/* 2. Anchored Color Accent Popover (Section 13) */}
            <div className="relative" ref={accentPopoverRef}>
              <button
                onClick={() => setAccentPopoverOpen(!accentPopoverOpen)}
                className={`h-[38px] px-3.5 rounded-full border transition-all duration-200 cursor-pointer flex items-center space-x-2 text-xs font-bold uppercase tracking-wider select-none ${
                  accentPopoverOpen
                    ? "border-[#003882] dark:border-[#00E5FF] bg-gray-100 dark:bg-white/10"
                    : "bg-white dark:bg-[#1A1F2B] border-gray-200 dark:border-[#2A3441] text-[#0A0F1D] dark:text-[#F8FAFC] hover:border-[#003882] dark:hover:border-[#00E5FF]"
                }`}
                title="Select Accent Color"
                aria-label="Accent Color Popover"
                aria-expanded={accentPopoverOpen}
              >
                <span className={`w-2.5 h-2.5 rounded-full ${
                  profile.accent === "blue" ? "bg-[#003882] dark:bg-[#00E5FF]" :
                  profile.accent === "violet" ? "bg-[#4C1D95] dark:bg-[#D8B4FE]" : "bg-[#78350F] dark:bg-[#F5C84B]"
                }`} />
                <span className="hidden xl:inline">ACCENT</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${accentPopoverOpen ? "rotate-180" : ""}`} />
              </button>

              {accentPopoverOpen && (
                <div className="absolute right-0 top-[calc(100%+8px)] w-52 p-3 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200 dark:border-[#2A3441] shadow-2xl z-50 animate-fade-in">
                  <div className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest px-2 pb-2 border-b border-gray-200 dark:border-white/10 mb-2">
                    ACCENT COLOR
                  </div>
                  <div
                    role="radiogroup"
                    aria-label="Color Accent Switcher"
                    className="flex flex-col gap-1.5"
                  >
                    {(["blue", "gold", "violet"] as const).map((acc) => {
                      const isSelected = (profile.accent || "gold") === acc;
                      const config = {
                        blue: { label: "Cyan", dot: "bg-[#003882] dark:bg-[#00E5FF]" },
                        gold: { label: "Gold", dot: "bg-[#78350F] dark:bg-[#F5C84B]" },
                        violet: { label: "Violet", dot: "bg-[#4C1D95] dark:bg-[#D8B4FE]" },
                      }[acc];
                      return (
                        <button
                          key={acc}
                          type="button"
                          onClick={() => {
                            onUpdateProfile({ ...profile, accent: acc });
                            setEditForm((prev) => ({ ...prev, accent: acc }));
                            document.documentElement.setAttribute("data-accent", acc);
                          }}
                          role="radio"
                          aria-checked={isSelected}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer ${
                            isSelected
                              ? "bg-[#003882]/10 dark:bg-[#00E5FF]/10 text-[#003882] dark:text-[#00E5FF] font-extrabold border border-[#003882]/30 dark:border-[#00E5FF]/30"
                              : "text-[#1E293B] dark:text-[#CBD5E1] hover:bg-gray-100 dark:hover:bg-white/5"
                          }`}
                        >
                          <div className="flex items-center space-x-2.5">
                            <span className={`w-3 h-3 rounded-full ${config.dot}`} />
                            <span>{config.label}</span>
                          </div>
                          {isSelected && <Check className="w-3.5 h-3.5" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Audio Feedback Quick Toggle (Phase 10) */}
            <button
              onClick={onToggleSound}
              className={`h-[38px] w-[38px] rounded-full border flex items-center justify-center transition-all shadow-sm cursor-pointer ${
                soundEnabled
                  ? "bg-[#00E5FF]/15 border-[#00E5FF] text-[#00E5FF]"
                  : "bg-white dark:bg-[#1A1F2B] border-gray-200 dark:border-[#2A3441] text-gray-400 hover:text-white"
              }`}
              title={soundEnabled ? "Acoustic Feedback: ON (Click to Mute)" : "Acoustic Feedback: OFF (Click to Enable)"}
              aria-label="Toggle Sound Effects"
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#00E5FF]" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>

            {/* 3. Recruiter Mode Toggle */}
            <button
              onClick={() => onToggleRecruiterMode(!recruiterMode)}
              className={`h-[36px] px-2.5 2xl:px-3 rounded-full border transition-all duration-200 cursor-pointer flex items-center space-x-1.5 text-[11px] font-bold uppercase tracking-wider ${
                recruiterMode
                  ? "bg-[#78350F] text-white dark:bg-[#F5C84B] dark:text-black border-[#78350F] dark:border-[#F5C84B] shadow-md"
                  : "bg-white dark:bg-[#1A1F2B] text-[#0A0F1D] dark:text-[#F8FAFC] border-gray-300 dark:border-[#2A3441] hover:bg-gray-50 dark:hover:bg-[#111827] hover:border-[#003882] dark:hover:border-[#00E5FF]"
              }`}
              title={recruiterMode ? "Exit Recruiter View" : "Enable Recruiter View"}
              aria-label={recruiterMode ? "Exit Recruiter View" : "Enable Recruiter View"}
              aria-pressed={recruiterMode}
            >
              <Briefcase className="w-3.5 h-3.5 text-[#003882] dark:text-[#00E5FF]" />
              <span className="hidden 2xl:inline">{recruiterMode ? "Exit Recruiter" : "Recruiter"}</span>
            </button>

            {/* Shortlist Counter Button (XPortfolio 4.0) */}
            <button
              type="button"
              onClick={() => setShortlistDrawerOpen(true)}
              className={`h-[38px] px-2.5 rounded-full border transition-all duration-200 cursor-pointer flex items-center gap-1.5 text-xs font-mono font-bold shadow-sm ${
                shortlistIds.length > 0
                  ? "bg-[#00E5FF]/15 border-[#00E5FF] text-[#003882] dark:text-[#00E5FF]"
                  : "bg-white dark:bg-[#1A1F2B] border-gray-300 dark:border-[#2A3441] text-[#0A0F1D] dark:text-[#F8FAFC] hover:border-[#003882] dark:hover:border-[#00E5FF]"
              }`}
              title={`My Shortlist (${shortlistIds.length} Saved)`}
              aria-label={`Open My Shortlist (${shortlistIds.length} saved)`}
            >
              <Bookmark className="w-3.5 h-3.5 text-[#003882] dark:text-[#00E5FF]" aria-hidden="true" />
              <span>{shortlistIds.length}</span>
            </button>

            {/* 4. Intelligent Upload Engine Button */}
            <button
              onClick={onOpenUpload}
              className="h-[38px] w-[38px] min-w-[38px] min-h-[38px] rounded-full border border-gray-300 dark:border-[#2A3441] bg-white dark:bg-[#1A1F2B] text-[#0A0F1D] dark:text-[#F8FAFC] hover:border-[#003882] dark:hover:border-[#00E5FF] hover:text-[#003882] dark:hover:text-[#00E5FF] transition-all duration-200 cursor-pointer flex items-center justify-center shadow-sm"
              title="Asset Intelligence Studio (Upload Anything — Ctrl+U)"
              aria-label="Upload Anything Engine"
            >
              <Upload className="w-4 h-4 text-[#003882] dark:text-[#00E5FF]" />
            </button>

            {/* 5. Settings Gear (Opens Full App Settings & Preferences Menu) */}
            <button 
              onClick={() => {
                if (onOpenControlCenter) {
                  onOpenControlCenter();
                } else {
                  setSettingsOpen(true);
                }
              }}
              className="h-[38px] w-[38px] min-w-[38px] min-h-[38px] rounded-full border border-gray-300 dark:border-[#2A3441] bg-white dark:bg-[#1A1F2B] text-[#0A0F1D] dark:text-[#F8FAFC] hover:border-[#003882] dark:hover:border-[#00E5FF] hover:text-[#003882] dark:hover:text-[#00E5FF] hover:rotate-90 transition-all duration-300 flex items-center justify-center cursor-pointer shadow-sm"
              title="App Settings & Preferences (Appearance, Audio, Motion, Personas)"
              aria-label="Settings & Preferences Menu"
            >
              <Settings className="w-4 h-4 text-[#003882] dark:text-[#00E5FF]" />
            </button>
            
            {/* 6. Avatar Profile */}
            <button 
              onClick={() => setAvatarOpen(!avatarOpen)}
              className="h-[38px] w-[38px] min-w-[38px] min-h-[38px] rounded-full border border-gray-300 dark:border-[#2A3441] bg-white dark:bg-[#1A1F2B] flex items-center justify-center shadow-sm hover:border-[#003882] dark:hover:border-[#00E5FF] transition-all duration-300 cursor-pointer overflow-hidden relative"
              title="Profile"
              aria-label="Profile Avatar"
            >
              <User className="w-4 h-4 text-[#003882] dark:text-[#00E5FF]" />
            </button>

            {/* Avatar Dropdown Card */}
            {avatarOpen && (
              <div className="absolute right-0 top-14 w-64 rounded-xl bg-white dark:bg-[#0F1118] border border-[#B8941F] dark:border-gold/40 p-6 shadow-2xl z-[90] animate-fade-in text-[#111318] dark:text-white backdrop-blur-2xl">
                <div className="flex flex-col items-center space-y-4">
                  {/* Small portrait */}
                  <div className="relative w-16 h-16 rounded-full border border-gold overflow-hidden bg-[#050505] shadow-[0_0_15px_rgba(212,160,23,0.3)]">
                    <Image
                      src="/images/portrait_thankyou.jpg"
                      alt="Avatar Portrait"
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  
                  {/* Name and title */}
                  <div className="text-center">
                    <h4 className="font-extrabold text-sm tracking-wider text-[#111318] dark:text-white">
                      {profile.name}
                    </h4>
                    <p className="text-[10px] text-[#B8941F] dark:text-gold-light mt-1 font-semibold">
                      {profile.title.split("•")[0] || profile.title}
                    </p>
                  </div>

                  {/* Mini Details list */}
                  <div className="w-full border-t border-black/10 dark:border-white/10 pt-4 space-y-2 text-[10px] text-gray-600 dark:text-gray-400">
                    <div className="flex justify-between">
                      <span className="font-semibold uppercase tracking-wider text-gray-400">Location:</span>
                      <span>{profile.location.split(",")[0]}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold uppercase tracking-wider text-gray-400">Email:</span>
                      <span className="truncate max-w-[120px]">{profile.email}</span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => { 
                      setAvatarOpen(false); 
                      if (onOpenControlCenter) {
                        onOpenControlCenter();
                      } else {
                        setSettingsOpen(true);
                      }
                    }}
                    className="w-full py-2 border border-gold/40 hover:border-gold text-[#B8941F] dark:text-gold hover:bg-gold/10 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors duration-200 cursor-pointer"
                  >
                    Manage All App Settings
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <button 
              onClick={() => setTheme(isDark ? "light" : "dark")} 
              className={`min-w-[44px] min-h-[44px] h-[44px] px-3 rounded-xl border-[1.5px] flex items-center justify-center space-x-1.5 transition-all duration-200 cursor-pointer ${
                isDark
                  ? "bg-[#0F1118] border-[#D4AF37] text-white"
                  : "bg-[#FFFFFF] border-[#B8941F] text-[#111318]"
              }`}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? (
                <>
                  <Sun className="w-4 h-4 text-[#F5C84B]" />
                  <span className="text-[10px] font-bold">LIGHT</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-[#A67C00]" />
                  <span className="text-[10px] font-bold">DARK</span>
                </>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#0F1118] text-[#111318] dark:text-white hover:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-gold"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

      </nav>

      {/* ── Modern Full-Screen Mobile Drawer (Rendered outside navbar to prevent containing-block clipping) ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div 
            className="md:hidden fixed inset-0 z-[120] bg-black/80 backdrop-blur-xl flex flex-col justify-start"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Drawer"
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-[100dvh] max-h-[100dvh] flex flex-col bg-[#FAFAF7] dark:bg-[#07090F] text-[#0A0F1D] dark:text-white overflow-hidden shadow-2xl font-sans"
            >
              {/* Top Drawer Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-white/10 bg-white/80 dark:bg-[#0A0E18]/90 backdrop-blur-md shrink-0">
                <div 
                  onClick={() => {
                    setMobileMenuOpen(false);
                    scrollToSection("home");
                  }}
                  className="flex items-center space-x-2.5 cursor-pointer"
                >
                  <div className="w-9 h-9 bg-[#0d0d0d] border border-cyan-400 rounded-xl flex items-center justify-center font-bold text-sm text-cyan-400 shadow-[0_0_12px_rgba(0,240,255,0.4)]">
                    PS
                  </div>
                  <div>
                    <span className="font-extrabold text-xs tracking-wider block text-[#111318] dark:text-white">
                      {profile.name}
                    </span>
                    <span className="text-[10px] text-emerald-500 font-mono flex items-center gap-1 font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Available for Hire
                    </span>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-w-[44px] min-h-[44px] rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white cursor-pointer transition-colors"
                  aria-label="Close Mobile Menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Scrollable Navigation Body */}
              <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5 custom-scrollbar">
                
                {/* Search Quick Action (⌘K) */}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCommandPalette?.();
                  }}
                  className="w-full py-3 px-4 rounded-2xl bg-[#00E5FF]/10 hover:bg-[#00E5FF]/15 border border-[#00E5FF]/30 text-[#003882] dark:text-[#00E5FF] text-xs font-bold uppercase tracking-wider flex items-center justify-between shadow-sm cursor-pointer transition-all"
                >
                  <div className="flex items-center space-x-2.5">
                    <Search className="w-4 h-4" />
                    <span>Search Projects &amp; Disciplines</span>
                  </div>
                  <kbd className="px-2 py-0.5 rounded bg-black/10 dark:bg-black/30 text-[10px] font-mono">⌘K</kbd>
                </button>

                {/* Full Settings & Preferences Hub Trigger Banner */}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onOpenControlCenter) {
                      onOpenControlCenter();
                    } else {
                      setSettingsOpen(true);
                    }
                  }}
                  className="w-full p-4 rounded-2xl bg-gradient-to-r from-gold/15 via-[#00E5FF]/15 to-purple-500/15 border border-gold/40 hover:border-gold text-left flex items-center justify-between cursor-pointer group shadow-md transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-gold/20 border border-gold/40 flex items-center justify-center text-gold shadow-sm">
                      <Sliders className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-[#111318] dark:text-white uppercase tracking-wider block">
                        Full Settings &amp; Preferences Menu
                      </span>
                      <span className="text-[10px] text-gray-500 dark:text-gray-400 block mt-0.5">
                        Themes, audio feedback, motion, visitor lenses &amp; tools
                      </span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-gold text-black font-extrabold text-[10px] font-mono shrink-0">
                    OPEN ⚙️
                  </span>
                </button>

                {/* Primary Navigation Hub */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400 block px-1 mb-2">
                    Portfolio Navigation
                  </span>
                  {[
                    { label: "Home Overview", route: "/", icon: "🏠", badge: "Hub" },
                    { label: "UI/UX Case Studies & Before/After", route: "/ux", icon: "🏆", badge: `${uxProjectsList.length} Studies` },
                    { label: "Theatrical Movie Posters", route: "/gallery/posters", icon: "🎬", badge: "Keyart" },
                    { label: "Photo Manipulation & Art", route: "/gallery/manipulation", icon: "🌌", badge: "Composites" },
                    { label: "Social Media Campaigns", route: "/gallery/social", icon: "📱", badge: "Ads" },
                    { label: "Brand Identity & Systems", route: "/gallery/branding", icon: "📐", badge: "Vectors" },
                    { label: "All 13 Creative Galleries", route: "/gallery", icon: "🏛️", badge: "Directory" },
                    { label: "68-Work Graphic & Print Vault", route: "/photoshop", icon: "🖨️", badge: "Archive" },
                    { label: "Motion & Film Lab", route: "/motion", icon: "🎞️", badge: "4K Video" },
                    { label: "My Journey", route: "/journey", icon: "🧭", badge: "6 Chapters" },
                    { label: "About, Timeline & Skills", route: "/about", icon: "⏳", badge: "Credentials" },
                    { label: "AI Lab, Websites & Decks", route: "/experiments", icon: "🧪", badge: "R&D" },
                    { label: "Get In Touch", route: "/contact", icon: "✉️", badge: "Inquire" },
                  ].map((item) => (
                    <button
                      key={item.route}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        navigateTo(item.route);
                      }}
                      className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between text-xs font-bold transition-all cursor-pointer ${
                        pathname === item.route
                          ? "bg-[#003882]/10 dark:bg-[#00E5FF]/10 border-[#003882] dark:border-[#00E5FF] text-[#003882] dark:text-[#00E5FF] shadow-sm font-extrabold"
                          : "bg-white dark:bg-[#101420] border-gray-200 dark:border-white/5 text-gray-700 dark:text-gray-200 hover:border-gold hover:text-gold"
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        <span className="text-base">{item.icon}</span>
                        <span>{item.label}</span>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/5 text-gray-500 dark:text-gray-400">
                        {item.badge}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Quick Controls Row */}
                <div className="pt-2 space-y-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400 block px-1">
                    Quick Controls
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        setTheme(isDark ? "light" : "dark");
                      }}
                      className="py-3 px-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#101420] text-xs font-bold flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-cyan-500" />}
                      <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
                    </button>

                    <button
                      onClick={() => {
                        onToggleSound?.();
                      }}
                      className={`py-3 px-3 rounded-xl border text-xs font-bold flex items-center justify-center space-x-2 cursor-pointer ${
                        soundEnabled
                          ? "bg-[#00E5FF]/15 border-[#00E5FF] text-[#00E5FF]"
                          : "border-gray-200 dark:border-white/10 bg-white dark:bg-[#101420] text-gray-500 dark:text-gray-400"
                      }`}
                    >
                      {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                      <span>{soundEnabled ? "Audio ON" : "Audio OFF"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setShortlistDrawerOpen(true);
                      }}
                      className="col-span-2 py-3 px-3 rounded-xl border border-[#003882]/30 dark:border-[#00E5FF]/40 bg-[#00E5FF]/10 text-[#003882] dark:text-[#00E5FF] text-xs font-bold flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <Bookmark className="w-4 h-4" aria-hidden="true" />
                      <span>My Shortlist ({shortlistIds.length} Saved)</span>
                    </button>
                  </div>
                </div>

                {/* External Links Strip */}
                <div className="pt-2 pb-8 flex items-center justify-between gap-2 border-t border-gray-200 dark:border-white/10">
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-4 rounded-xl bg-gold text-black font-extrabold text-xs uppercase tracking-wider text-center flex items-center justify-center space-x-1.5 shadow-md"
                  >
                    <span>Official Resume</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      if (onOpenControlCenter) {
                        onOpenControlCenter();
                      } else {
                        setSettingsOpen(true);
                      }
                    }}
                    className="p-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#101420] text-gray-700 dark:text-gray-200 cursor-pointer"
                    title="All App Settings"
                    aria-label="All App Settings"
                  >
                    <Settings className="w-5 h-5 text-gold" />
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Settings Drawer Overlay */}
      {settingsOpen && (
        <div 
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex justify-end transition-opacity duration-300 cursor-pointer"
          onClick={() => setSettingsOpen(false)}
        >
          {/* Drawer Container */}
          <div 
            className="w-full max-w-sm h-full bg-[#FAFAF7] dark:bg-[#0d0d0d] border-l border-gray-300 dark:border-gold/30 p-6 flex flex-col justify-between overflow-y-auto shadow-2xl transition-transform duration-300 animate-slide-in-right cursor-default text-[#0A0F1D] dark:text-white"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-6 border-b border-black/5 dark:border-white/5 pb-4">
              <h3 className="text-lg font-black tracking-wider text-[#003882] dark:text-gradient-gold">SYSTEM SETTINGS</h3>
              <button
                onClick={() => setSettingsOpen(false)}
                className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors duration-300 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSaveSettings} className="space-y-4 flex-grow">
              {/* Name */}
              <div>
                <label className="block text-[10px] text-[#1E293B] dark:text-gray-400 uppercase tracking-wider mb-1 font-bold">User Name</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full bg-white dark:bg-[#050505] border border-gray-300 dark:border-gold/20 rounded px-3 py-2 text-xs text-[#0A0F1D] dark:text-white focus:outline-none focus:border-[#003882] dark:focus:border-gold transition-colors duration-300"
                />
              </div>

              {/* Title */}
              <div>
                <label className="block text-[10px] text-[#1E293B] dark:text-gray-400 uppercase tracking-wider mb-1 font-bold">Professional Title</label>
                <input
                  type="text"
                  value={editForm.title}
                  onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                  className="w-full bg-white dark:bg-[#050505] border border-gray-300 dark:border-gold/20 rounded px-3 py-2 text-xs text-[#0A0F1D] dark:text-white focus:outline-none focus:border-[#003882] dark:focus:border-gold transition-colors duration-300"
                />
              </div>

              {/* Accent Selection */}
              <div>
                <label className="block text-[10px] text-[#1E293B] dark:text-gray-400 uppercase tracking-wider mb-2 font-bold">Color Accent System</label>
                <div className="flex space-x-2">
                  {(["gold", "blue", "violet"] as const).map((acc) => {
                    const isSelected = editForm.accent === acc;
                    const config = {
                      gold: { label: "Gold", active: "bg-[#78350F] text-white dark:bg-[#F5C84B] dark:text-[#06070A]" },
                      blue: { label: "Cyan", active: "bg-[#003882] text-white dark:bg-[#00E5FF] dark:text-[#06070A]" },
                      violet: { label: "Violet", active: "bg-[#4C1D95] text-white dark:bg-[#D8B4FE] dark:text-[#06070A]" },
                    }[acc];
                    return (
                      <button
                        type="button"
                        key={acc}
                        onClick={() => {
                          setEditForm((prev) => ({ ...prev, accent: acc }));
                          onUpdateProfile({ ...profile, ...editForm, accent: acc });
                          document.documentElement.setAttribute("data-accent", acc);
                        }}
                        className={`flex-1 py-2 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                          isSelected
                            ? `${config.active} font-black border-transparent shadow-md`
                            : "bg-transparent text-[#1E293B] dark:text-gray-400 border-gray-300 dark:border-white/10 hover:border-[#003882] dark:hover:border-[#00E5FF]"
                        }`}
                      >
                        {config.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-bold">Phone</label>
                <input
                  type="text"
                  value={editForm.phone}
                  onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                  className="w-full bg-gray-50 dark:bg-[#050505] border border-black/10 dark:border-gold/20 rounded px-3 py-2 text-xs text-black dark:text-white focus:outline-none focus:border-gold transition-colors duration-300"
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-bold">Location</label>
                <input
                  type="text"
                  value={editForm.location}
                  onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                  className="w-full bg-gray-50 dark:bg-[#050505] border border-black/10 dark:border-gold/20 rounded px-3 py-2 text-xs text-black dark:text-white focus:outline-none focus:border-gold transition-colors duration-300"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-bold">Email</label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  className="w-full bg-gray-50 dark:bg-[#050505] border border-black/10 dark:border-gold/20 rounded px-3 py-2 text-xs text-black dark:text-white focus:outline-none focus:border-gold transition-colors duration-300"
                />
              </div>

              {/* Status */}
              <div>
                <label className="block text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-bold">Recruiter Status</label>
                <input
                  type="text"
                  value={editForm.status || ""}
                  onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                  className="w-full bg-gray-50 dark:bg-[#050505] border border-black/10 dark:border-gold/20 rounded px-3 py-2 text-xs text-black dark:text-white focus:outline-none focus:border-gold transition-colors duration-300"
                />
              </div>

              {/* Experience */}
              <div>
                <label className="block text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-bold">Experience (e.g. 3+ Years)</label>
                <input
                  type="text"
                  value={editForm.experience || ""}
                  onChange={(e) => setEditForm({ ...editForm, experience: e.target.value })}
                  className="w-full bg-gray-50 dark:bg-[#050505] border border-black/10 dark:border-gold/20 rounded px-3 py-2 text-xs text-black dark:text-white focus:outline-none focus:border-gold transition-colors duration-300"
                />
              </div>

              {/* Projects */}
              <div>
                <label className="block text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-bold">Projects Delivered (e.g. 50+)</label>
                <input
                  type="text"
                  value={editForm.projects || ""}
                  onChange={(e) => setEditForm({ ...editForm, projects: e.target.value })}
                  className="w-full bg-gray-50 dark:bg-[#050505] border border-black/10 dark:border-gold/20 rounded px-3 py-2 text-xs text-black dark:text-white focus:outline-none focus:border-gold transition-colors duration-300"
                />
              </div>

              {/* Certifications */}
              <div>
                <label className="block text-[10px] text-gray-400 uppercase tracking-wider mb-1 font-bold">Certifications (e.g. 10+)</label>
                <input
                  type="text"
                  value={editForm.certifications || ""}
                  onChange={(e) => setEditForm({ ...editForm, certifications: e.target.value })}
                  className="w-full bg-gray-50 dark:bg-[#050505] border border-black/10 dark:border-gold/20 rounded px-3 py-2 text-xs text-black dark:text-white focus:outline-none focus:border-gold transition-colors duration-300"
                />
              </div>

              {/* Recruiter Access QR */}
              <div className="border-t border-black/5 dark:border-white/5 pt-4 mt-4 space-y-3">
                <label className="block text-[10px] text-gray-400 uppercase tracking-wider font-bold">Recruiter Access QR Generator</label>
                <input
                  type="text"
                  value={qrUrl}
                  onChange={(e) => setQrUrl(e.target.value)}
                  placeholder="Website URL"
                  className="w-full bg-gray-50 dark:bg-[#050505] border border-black/10 dark:border-gold/20 rounded px-3 py-2 text-xs text-black dark:text-white focus:outline-none focus:border-gold transition-colors duration-300"
                />
                {qrImage && (
                  <div className="flex flex-col items-center justify-center p-4 bg-black/5 dark:bg-white/[0.02] border border-black/5 dark:border-white/5 rounded-lg space-y-3">
                    <div className="p-2 bg-white rounded-lg border border-gold/30 shadow-md">
                      <Image src={qrImage} alt="Portfolio QR Code" width={120} height={120} className="object-contain" unoptimized />
                    </div>
                    <a
                      href={qrImage}
                      download="portfolio-qr.png"
                      className="px-3 py-1.5 border border-gold/30 hover:border-gold text-gold hover:text-white bg-gold/5 font-extrabold text-[9px] uppercase tracking-wider rounded transition-all duration-300 cursor-pointer flex items-center space-x-1"
                    >
                      <span>Download QR PNG</span>
                    </a>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full mt-4 py-2.5 bg-gradient-to-r from-gold-dark via-gold to-gold-light text-black font-extrabold text-xs uppercase tracking-widest rounded shadow-[0_0_15px_rgba(212,160,23,0.3)] hover:shadow-[0_0_25px_rgba(212,160,23,0.7)] transition-all duration-300 cursor-pointer"
              >
                SAVE CHANGES
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
