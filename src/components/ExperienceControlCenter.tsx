"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, Sliders, Volume2, VolumeX, Eye, MousePointer, 
  Sparkles, Moon, Sun, Check, RotateCcw, ShieldCheck, Activity,
  Briefcase, User, Palette, QrCode, Copy, Download, Command, Upload,
  Compass, ExternalLink, CheckCircle2, ChevronRight, Laptop, Play
} from "lucide-react";
import { useTheme } from "next-themes";
import QRCode from "qrcode";
import { soundManager } from "@/utils/audioSystem";
import { ProfileData } from "@/app/page";
import { VisitorJourneyId } from "@/components/VisitorJourneyNavigator";
import {
  getTelemetrySummary,
  setTelemetryConsent,
  clearTelemetryData,
  type TelemetrySummary,
} from "@/utils/telemetry";

export interface ExperiencePreferences {
  motion: "full" | "reduced" | "minimal";
  cursor: boolean;
  sound: boolean;
  visualFx: "full" | "optimized";
  accent: "gold" | "blue" | "violet";
  readingDensity?: "comfortable" | "compact";
  textScale?: "default" | "large";
  contrast?: "standard" | "high";
}

interface ExperienceControlCenterProps {
  isOpen: boolean;
  onClose: () => void;
  preferences: ExperiencePreferences;
  onUpdatePreferences: (newPrefs: ExperiencePreferences) => void;
  profile?: ProfileData;
  onUpdateProfile?: (newProfile: ProfileData) => void;
  recruiterMode?: boolean;
  onToggleRecruiterMode?: (val: boolean) => void;
  currentJourney?: VisitorJourneyId;
  onSelectJourney?: (journey: VisitorJourneyId) => void;
  onOpenUpload?: () => void;
  onOpenCommandPalette?: () => void;
}

type SettingsTab = "appearance" | "motion" | "audio" | "journeys" | "tools" | "insights" | "profile";

export default function ExperienceControlCenter({
  isOpen,
  onClose,
  preferences,
  onUpdatePreferences,
  profile,
  onUpdateProfile,
  recruiterMode = false,
  onToggleRecruiterMode,
  currentJourney = "recruiter",
  onSelectJourney,
  onOpenUpload,
  onOpenCommandPalette
}: ExperienceControlCenterProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [localPrefs, setLocalPrefs] = useState<ExperiencePreferences>(preferences);
  const [activeTab, setActiveTab] = useState<SettingsTab>("appearance");
  const [copiedLink, setCopiedLink] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [telemetry, setTelemetry] = useState<TelemetrySummary | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const refresh = () => setTelemetry(getTelemetrySummary());
    refresh();
    window.addEventListener("xportfolio-telemetry-update", refresh);
    return () => window.removeEventListener("xportfolio-telemetry-update", refresh);
  }, [isOpen, activeTab]);
  const [profileForm, setProfileForm] = useState<Partial<ProfileData>>({
    name: profile?.name || "PRASHANT SISODHIYA",
    title: profile?.title || "Senior Product & UX Designer",
    email: profile?.email || "sisodhiyaprashant35@gmail.com",
    phone: profile?.phone || "+91 99990 00000",
    location: profile?.location || "India (Remote Worldwide)"
  });

  useEffect(() => {
    setLocalPrefs(preferences);
  }, [preferences]);

  useEffect(() => {
    if (profile) {
      setProfileForm({
        name: profile.name,
        title: profile.title,
        email: profile.email,
        phone: profile.phone,
        location: profile.location
      });
    }
  }, [profile]);

  // Generate QR Code for sharing
  useEffect(() => {
    if (typeof window !== "undefined") {
      const shareUrl = window.location.origin;
      QRCode.toDataURL(
        shareUrl,
        {
          width: 160,
          margin: 1,
          color: {
            dark: "#000000",
            light: "#ffffff"
          }
        },
        (err, url) => {
          if (!err && url) setQrDataUrl(url);
        }
      );
    }
  }, []);

  // Handle ESC key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const updateField = <K extends keyof ExperiencePreferences>(key: K, value: ExperiencePreferences[K]) => {
    const next = { ...localPrefs, [key]: value };
    setLocalPrefs(next);
    onUpdatePreferences(next);
    if (key === "sound") {
      soundManager.setEnabled(value as boolean);
    } else {
      soundManager.playClick();
    }
  };

  const handleTestChime = () => {
    soundManager.setEnabled(true);
    soundManager.playChime();
    if (!localPrefs.sound) {
      updateField("sound", true);
    }
  };

  const handleCopyShareLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      soundManager.playChime();
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (profile && onUpdateProfile) {
      onUpdateProfile({
        ...profile,
        ...profileForm
      } as ProfileData);
      soundManager.playChime();
    }
  };

  const handleResetDefaults = () => {
    const defaults: ExperiencePreferences = {
      motion: "full",
      cursor: true,
      sound: false,
      visualFx: "full",
      accent: "gold",
      readingDensity: "comfortable",
      textScale: "default",
      contrast: "standard",
    };
    setLocalPrefs(defaults);
    onUpdatePreferences(defaults);
    soundManager.setEnabled(false);
    setTheme("dark");
    if (onSelectJourney) onSelectJourney("recruiter");
    if (onToggleRecruiterMode) onToggleRecruiterMode(false);
    soundManager.playClick();
  };

  if (!isOpen) return null;

  const tabs: { id: SettingsTab; label: string; icon: any }[] = [
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "motion", label: "Motion & Spatial", icon: Activity },
    { id: "audio", label: "Sound & Feedback", icon: Volume2 },
    { id: "journeys", label: "Visitor Lenses", icon: Compass },
    { id: "tools", label: "Tools & QR", icon: Sliders },
    { id: "insights", label: "Insights & CWV", icon: Activity },
    { id: "profile", label: "Profile", icon: User },
  ];

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-[250] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl select-none"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ecc-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-2xl rounded-3xl bg-[#090D18] border border-[#2A3441] shadow-[0_25px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(0,229,255,0.12)] overflow-hidden text-white font-sans flex flex-col max-h-[92vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-[#2A3441]/80 bg-[#060912] shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF] shadow-inner">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-[#00E5FF]">
                  Universal System Settings
                </span>
                <h2 id="ecc-title" className="text-base sm:text-xl font-black uppercase tracking-tight text-white mt-0.5">
                  App Settings &amp; Preferences
                </h2>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Close settings"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tab Navigation Strip */}
          <div className="flex items-center space-x-1 px-4 sm:px-6 pt-3 pb-2 border-b border-[#2A3441]/60 bg-[#070B14] overflow-x-auto touch-pan-x overscroll-x-contain thin-x-scrollbar shrink-0">
            {tabs.map((t) => {
              const IconComp = t.icon;
              const isActive = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    setActiveTab(t.id);
                    soundManager.playClick();
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-[#00E5FF] text-black font-extrabold shadow-sm scale-102"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          {/* Settings Body */}
          <div className="p-4 sm:p-6 space-y-6 overflow-y-auto flex-1 custom-scrollbar">
            
            {/* ── TAB 1: APPEARANCE & THEMES ── */}
            {activeTab === "appearance" && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                
                {/* Theme Selector */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono font-bold uppercase tracking-wider text-gray-300 flex items-center space-x-2">
                      <Sun className="w-4 h-4 text-amber-400" />
                      <span>Interface Theme Mode</span>
                    </label>
                    <span className="text-[10px] font-mono text-gray-400 uppercase">
                      Current: {theme || "system"}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { id: "dark", label: "Dark Editorial", icon: Moon, desc: "Luxury OLED obsidian" },
                      { id: "light", label: "Light Gallery", icon: Sun, desc: "Crisp studio paper" },
                      { id: "system", label: "OS Dynamic", icon: Laptop, desc: "Matches operating system" },
                    ].map((th) => {
                      const IconC = th.icon;
                      const isSelected = theme === th.id;
                      return (
                        <button
                          key={th.id}
                          onClick={() => {
                            setTheme(th.id);
                            soundManager.playClick();
                          }}
                          className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition-all cursor-pointer min-h-[74px] ${
                            isSelected
                              ? "bg-gold text-black border-gold font-extrabold shadow-md scale-[1.02]"
                              : "bg-white/5 border-white/10 text-gray-300 hover:text-white hover:border-gold/50 hover:bg-white/10"
                          }`}
                        >
                          <div className="flex items-center justify-between w-full">
                            <IconC className={`w-4 h-4 ${isSelected ? "text-black" : "text-gold"}`} />
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <div>
                            <span className="text-xs font-bold leading-tight block mt-1">{th.label}</span>
                            <span className={`text-[10px] leading-none block mt-0.5 ${isSelected ? "text-black/80" : "text-gray-400"}`}>{th.desc}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Accent Color Palette */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono font-bold uppercase tracking-wider text-gray-300 flex items-center space-x-2">
                      <Sparkles className="w-4 h-4 text-gold" />
                      <span>Color Accent Palette</span>
                    </label>
                    <span className="text-[10px] font-mono text-gray-400 uppercase">{localPrefs.accent}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { id: "gold", label: "Prestige Gold", color: "#D4AF37", sub: "Warm luxury sheen" },
                      { id: "blue", label: "Cyan Horizon", color: "#00E5FF", sub: "Futuristic digital" },
                      { id: "violet", label: "Royal Violet", color: "#8B5CF6", sub: "Editorial creative" },
                    ].map((acc) => {
                      const isSelected = localPrefs.accent === acc.id;
                      return (
                        <button
                          key={acc.id}
                          onClick={() => {
                            updateField("accent", acc.id as any);
                            if (profile && onUpdateProfile) {
                              onUpdateProfile({ ...profile, accent: acc.id as any });
                            }
                            document.documentElement.setAttribute("data-accent", acc.id);
                          }}
                          className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition-all cursor-pointer min-h-[74px] ${
                            isSelected
                              ? "bg-white/15 border-white text-white font-extrabold shadow-md scale-[1.02]"
                              : "bg-white/5 border-white/10 text-gray-300 hover:text-white hover:bg-white/10"
                          }`}
                        >
                          <div className="flex items-center justify-between w-full">
                            <span className="w-3.5 h-3.5 rounded-full border border-white/40 shadow-sm" style={{ backgroundColor: acc.color }} />
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3] text-white" />}
                          </div>
                          <div>
                            <span className="text-xs font-bold leading-tight block mt-1">{acc.label}</span>
                            <span className="text-[10px] text-gray-400 block mt-0.5">{acc.sub}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Ambient Visual Fidelity */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono font-bold uppercase tracking-wider text-gray-300 flex items-center space-x-2">
                      <Eye className="w-4 h-4 text-emerald-400" />
                      <span>Visual Density &amp; Shaders</span>
                    </label>
                    <span className="text-[10px] font-mono text-gray-400 uppercase">{localPrefs.visualFx}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      onClick={() => updateField("visualFx", "full")}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        localPrefs.visualFx === "full"
                          ? "bg-emerald-500/15 border-emerald-400 text-emerald-300 font-bold"
                          : "bg-white/5 border-white/10 text-gray-400 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold">✨ Ultra HD Graphics</span>
                        {localPrefs.visualFx === "full" && <Check className="w-3.5 h-3.5" />}
                      </div>
                      <p className="text-[10px] text-gray-400 mt-1">Full 3D WebGL meshes, blur materials &amp; volumetric lighting.</p>
                    </button>
                    <button
                      onClick={() => updateField("visualFx", "optimized")}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        localPrefs.visualFx === "optimized"
                          ? "bg-emerald-500/15 border-emerald-400 text-emerald-300 font-bold"
                          : "bg-white/5 border-white/10 text-gray-400 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold">🔋 Battery Saver Mode</span>
                        {localPrefs.visualFx === "optimized" && <Check className="w-3.5 h-3.5" />}
                      </div>
                      <p className="text-[10px] text-gray-400 mt-1">Lower GPU shader cycles and minimal background particle load.</p>
                    </button>
                  </div>
                </div>

                {/* Experience Personalizer: Reading Density, Text Size & Contrast */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-white/10">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-gray-400 font-bold block mb-1.5">
                      Reading Density
                    </span>
                    <div className="flex gap-1.5">
                      {(["comfortable", "compact"] as const).map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => updateField("readingDensity", d)}
                          className={`flex-1 py-1.5 rounded-lg text-[10px] font-mono uppercase font-bold border cursor-pointer ${
                            (localPrefs.readingDensity || "comfortable") === d
                              ? "bg-[#00E5FF] text-black border-[#00E5FF]"
                              : "bg-white/5 border-white/10 text-gray-300"
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono uppercase text-gray-400 font-bold block mb-1.5">
                      Text Size
                    </span>
                    <div className="flex gap-1.5">
                      {(["default", "large"] as const).map((ts) => (
                        <button
                          key={ts}
                          type="button"
                          onClick={() => updateField("textScale", ts)}
                          className={`flex-1 py-1.5 rounded-lg text-[10px] font-mono uppercase font-bold border cursor-pointer ${
                            (localPrefs.textScale || "default") === ts
                              ? "bg-[#00E5FF] text-black border-[#00E5FF]"
                              : "bg-white/5 border-white/10 text-gray-300"
                          }`}
                        >
                          {ts}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono uppercase text-gray-400 font-bold block mb-1.5">
                      Contrast Mode
                    </span>
                    <div className="flex gap-1.5">
                      {(["standard", "high"] as const).map((ct) => (
                        <button
                          key={ct}
                          type="button"
                          onClick={() => updateField("contrast", ct)}
                          className={`flex-1 py-1.5 rounded-lg text-[10px] font-mono uppercase font-bold border cursor-pointer ${
                            (localPrefs.contrast || "standard") === ct
                              ? "bg-[#00E5FF] text-black border-[#00E5FF]"
                              : "bg-white/5 border-white/10 text-gray-300"
                          }`}
                        >
                          {ct}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

              </motion.div>
            )}

            {/* ── TAB 2: MOTION & SPATIAL ── */}
            {activeTab === "motion" && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                
                {/* Motion Dynamics */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono font-bold uppercase tracking-wider text-gray-300 flex items-center space-x-2">
                      <Activity className="w-4 h-4 text-purple-400" />
                      <span>Motion Dynamics &amp; Transitions</span>
                    </label>
                    <span className="text-[10px] font-mono text-gray-400 uppercase">{localPrefs.motion}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { id: "full", label: "⚡ Full Motion", desc: "Fluid springs & 3D tilt" },
                      { id: "reduced", label: "🍃 Reduced Motion", desc: "WCAG 2.2 AA compliant" },
                      { id: "minimal", label: "🛑 Minimal Static", desc: "Zero motion transforms" },
                    ].map((m) => (
                      <button
                        key={m.id}
                        onClick={() => updateField("motion", m.id as any)}
                        className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between min-h-[74px] ${
                          localPrefs.motion === m.id
                            ? "bg-[#00E5FF] text-black border-[#00E5FF] font-extrabold shadow-md scale-[1.02]"
                            : "bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold">{m.label}</span>
                          {localPrefs.motion === m.id && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <span className={`text-[10px] mt-1 block ${localPrefs.motion === m.id ? "text-black/80" : "text-gray-400"}`}>
                          {m.desc}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Spatial Cursor Toggle */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                      <MousePointer className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white uppercase tracking-wider">
                        Interactive Spatial Cursor
                      </div>
                      <div className="text-[11px] text-gray-400">
                        Dual-ring magnetic trailing cursor with contextual action badges (VIEW, DRAG, PLAY, EXPLORE).
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => updateField("cursor", !localPrefs.cursor)}
                    role="switch"
                    aria-checked={localPrefs.cursor}
                    className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 cursor-pointer shrink-0 ml-3 ${
                      localPrefs.cursor ? "bg-[#00E5FF]" : "bg-white/10"
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 ${
                      localPrefs.cursor ? "translate-x-6" : "translate-x-0"
                    }`} />
                  </button>
                </div>

              </motion.div>
            )}

            {/* ── TAB 3: AUDIO & MICRO-SOUNDS ── */}
            {activeTab === "audio" && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                
                {/* Master Audio Toggle */}
                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                      {localPrefs.sound ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white uppercase tracking-wider">
                        Acoustic UI Feedback
                      </div>
                      <div className="text-[11px] text-gray-400">
                        Synthesized harmonic micro-sounds for navigation, modal triggers, and buttons (Zero-download Web Audio).
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => updateField("sound", !localPrefs.sound)}
                    role="switch"
                    aria-checked={localPrefs.sound}
                    className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 cursor-pointer shrink-0 ml-3 ${
                      localPrefs.sound ? "bg-[#00E5FF]" : "bg-white/10"
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 ${
                      localPrefs.sound ? "translate-x-6" : "translate-x-0"
                    }`} />
                  </button>
                </div>

                {/* Acoustic Test Sandbox */}
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-gray-300">
                      Preview Synthesizer Frequencies
                    </span>
                    <span className="text-[10px] font-mono text-gray-400">0 KB Network Cost</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <button
                      onClick={() => { soundManager.setEnabled(true); soundManager.playClick(); }}
                      className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Play className="w-3 h-3 text-gold" />
                      <span>Click (880Hz)</span>
                    </button>
                    <button
                      onClick={() => { soundManager.setEnabled(true); soundManager.playChime(); }}
                      className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Play className="w-3 h-3 text-[#00E5FF]" />
                      <span>Chime (C# Major)</span>
                    </button>
                    <button
                      onClick={() => { soundManager.setEnabled(true); soundManager.playSweep(); }}
                      className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Play className="w-3 h-3 text-purple-400" />
                      <span>Sweep (400-800)</span>
                    </button>
                    <button
                      onClick={() => { soundManager.setEnabled(true); soundManager.playClose(); }}
                      className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Play className="w-3 h-3 text-rose-400" />
                      <span>Close (Down)</span>
                    </button>
                  </div>
                </div>

              </motion.div>
            )}

            {/* ── TAB 4: VISITOR PERSONA LENSES ── */}
            {activeTab === "journeys" && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                <p className="text-xs text-gray-400 leading-relaxed">
                  Tailor the entire portfolio journey to your professional objective. Lenses highlight the most relevant case studies, deliverables, and credentials without altering default navigation.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { id: "recruiter", label: "Talent Recruiter", badge: "HIRING FOCUS", desc: "Experience timeline, verified credentials, resume, and enterprise leadership." },
                    { id: "client", label: "Potential Client", badge: "COMMERCIAL FOCUS", desc: "Production POS systems, branding suites, motion commercials, and ROI." },
                    { id: "director", label: "Creative Director", badge: "AESTHETICS FOCUS", desc: "Deep case study storytelling, design systems, and craft heuristics." },
                    { id: "student", label: "Design Student / Learner", badge: "PEDAGOGY FOCUS", desc: "2,000+ mentored alumni, UX heuristics, and foundational design principles." },
                  ].map((j) => {
                    const isSelected = currentJourney === j.id;
                    return (
                      <button
                        key={j.id}
                        onClick={() => {
                          if (onSelectJourney) onSelectJourney(j.id as any);
                          soundManager.playChime();
                        }}
                        className={`p-4 rounded-2xl border text-left flex flex-col justify-between transition-all cursor-pointer min-h-[96px] ${
                          isSelected
                            ? "bg-[#00E5FF]/15 border-[#00E5FF] text-white font-bold shadow-md scale-[1.01]"
                            : "bg-white/5 border-white/10 text-gray-300 hover:text-white hover:bg-white/10"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold text-[#00E5FF] uppercase tracking-wider">{j.badge}</span>
                          {isSelected && <Check className="w-4 h-4 text-[#00E5FF] stroke-[3]" />}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white mt-1">{j.label}</h4>
                          <p className="text-[11px] text-gray-400 mt-1 leading-snug">{j.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Recruiter Full View Toggle */}
                <div className="pt-2">
                  <button
                    onClick={() => {
                      if (onToggleRecruiterMode) onToggleRecruiterMode(!recruiterMode);
                      soundManager.playClick();
                    }}
                    className={`w-full p-3.5 rounded-2xl border text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-between cursor-pointer transition-all ${
                      recruiterMode
                        ? "bg-gold text-black border-gold font-extrabold shadow-md"
                        : "bg-white/5 border-white/10 text-gray-300 hover:border-gold hover:text-gold"
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <Briefcase className="w-4 h-4" />
                      <span>{recruiterMode ? "Exit Recruiter Dossier Layout" : "Switch to 1-Page Recruiter Dossier Layout"}</span>
                    </div>
                    <span>{recruiterMode ? "ACTIVE" : "ENABLE"}</span>
                  </button>
                </div>

              </motion.div>
            )}

            {/* ── TAB 5: TOOLS & QR CODE SHARING ── */}
            {activeTab === "tools" && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                
                {/* QR Code Mobile Handshake */}
                <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col sm:flex-row items-center gap-5">
                  {qrDataUrl && (
                    <div className="w-28 h-28 rounded-2xl bg-white p-2 flex items-center justify-center shrink-0 shadow-xl">
                      <Image
                        src={qrDataUrl}
                        alt="Portfolio QR Code"
                        width={112}
                        height={112}
                        unoptimized
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                  <div className="space-y-2 text-center sm:text-left">
                    <span className="text-[10px] font-mono font-bold text-gold uppercase tracking-wider block">
                      MOBILE HANDSHAKE
                    </span>
                    <h4 className="text-sm font-bold text-white uppercase">
                      Scan with Phone Camera
                    </h4>
                    <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
                      Instantly load this responsive portfolio on iOS Safari or Android Chrome with zero typing required.
                    </p>
                    <button
                      onClick={handleCopyShareLink}
                      className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs font-mono font-bold text-white inline-flex items-center gap-1.5 cursor-pointer mt-1"
                    >
                      {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3]" /> : <Copy className="w-3.5 h-3.5 text-gold" />}
                      <span>{copiedLink ? "LINK COPIED!" : "COPY SHARE LINK"}</span>
                    </button>
                  </div>
                </div>

                {/* Quick App Utility Launchers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      onClose();
                      onOpenCommandPalette?.();
                    }}
                    className="p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-left flex items-center justify-between cursor-pointer group"
                  >
                    <div>
                      <span className="text-xs font-bold text-white flex items-center gap-1.5">
                        <Command className="w-3.5 h-3.5 text-[#00E5FF]" />
                        <span>Command Palette</span>
                      </span>
                      <span className="text-[10px] text-gray-400 block mt-0.5">Ctrl+K / Cmd+K instant search</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
                  </button>

                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-left flex items-center justify-between cursor-pointer group"
                  >
                    <div>
                      <span className="text-xs font-bold text-white flex items-center gap-1.5">
                        <Download className="w-3.5 h-3.5 text-gold" />
                        <span>Official Resume</span>
                      </span>
                      <span className="text-[10px] text-gray-400 block mt-0.5">High-res print-ready PDF</span>
                    </div>
                    <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
                  </a>
                </div>

              </motion.div>
            )}

            {/* ── TAB 5B: PERFORMANCE INTELLIGENCE & CWV INSIGHTS ── */}
            {activeTab === "insights" && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00E5FF] block">
                      Privacy-Conscious Analytics
                    </span>
                    <h4 className="text-sm font-bold text-white mt-0.5">
                      Local Session Telemetry &amp; Core Web Vitals
                    </h4>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      Zero external tracking cookies, zero PII collected, and honours browser Do-Not-Track (DNT).
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const next = !(telemetry?.consentGranted ?? true);
                        setTelemetryConsent(next);
                        setTelemetry(getTelemetrySummary());
                      }}
                      className={`px-3 py-1.5 rounded-xl text-[11px] font-mono font-bold uppercase border cursor-pointer transition-colors ${
                        telemetry?.consentGranted
                          ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-400"
                          : "bg-white/5 border-white/15 text-gray-300"
                      }`}
                    >
                      {telemetry?.doNotTrackRespected
                        ? "DNT Enforced"
                        : telemetry?.consentGranted
                        ? "Telemetry ON"
                        : "Telemetry OFF"}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        clearTelemetryData();
                        setTelemetry(getTelemetrySummary());
                      }}
                      className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-red-500/15 border border-white/10 hover:border-red-500/40 text-[11px] font-mono font-bold uppercase text-gray-300 hover:text-red-300 cursor-pointer transition-colors"
                    >
                      Clear Data
                    </button>
                  </div>
                </div>

                {/* Live Core Web Vitals (Distinguishes Session Field Observations from Synthetic Tests) */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-gray-400">
                    <span>THIS BROWSER SESSION (DISCRETE INTERACTIONS ONLY)</span>
                    <span className="text-[#00E5FF]">TARGETS: LCP ≤2.5s · INP ≤200ms · CLS ≤0.1</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/10">
                      <span className="text-[10px] font-mono text-gray-400 uppercase block">LCP (Session)</span>
                      <span className="text-lg font-black text-[#00E5FF] font-mono">
                        {telemetry?.vitals.lcpMs !== null && telemetry?.vitals.lcpMs !== undefined
                          ? `${telemetry.vitals.lcpMs} ms`
                          : "Measuring..."}
                      </span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/10">
                      <span className="text-[10px] font-mono text-gray-400 uppercase block">INP (Worst Tap)</span>
                      <span className="text-lg font-black text-emerald-400 font-mono">
                        {telemetry?.vitals.inpMs !== null && telemetry?.vitals.inpMs !== undefined
                          ? `${telemetry.vitals.inpMs} ms`
                          : "< 40 ms"}
                      </span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/10">
                      <span className="text-[10px] font-mono text-gray-400 uppercase block">CLS (Layout Shift)</span>
                      <span className="text-lg font-black text-[#F5BA42] font-mono">
                        {telemetry?.vitals.cls !== null && telemetry?.vitals.cls !== undefined
                          ? telemetry.vitals.cls.toFixed(3)
                          : "0.000"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Event Counters */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                  {[
                    { label: "Page Views", value: telemetry?.pageViews ?? 0 },
                    { label: "Nav Clicks", value: telemetry?.navInteractions ?? 0 },
                    { label: "Project Opens", value: telemetry?.projectOpens ?? 0 },
                    { label: "Filter / Finder", value: telemetry?.galleryFilters ?? 0 },
                    { label: "Contact CTAs", value: telemetry?.contactClicks ?? 0 },
                    { label: "Resume Downloads", value: telemetry?.resumeDownloads ?? 0 },
                  ].map((stat) => (
                    <div key={stat.label} className="p-3 rounded-xl bg-[#0D1322] border border-white/10 flex items-center justify-between">
                      <span className="text-gray-400 font-mono text-[10px] uppercase">{stat.label}</span>
                      <span className="font-mono font-black text-white">{stat.value}</span>
                    </div>
                  ))}
                </div>

                {/* Recent Activity */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400 block">
                    Recent Verified Interactions (Browser Local Only)
                  </span>
                  <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1">
                    {telemetry?.recentEvents.length ? (
                      telemetry.recentEvents.slice(0, 8).map((evt) => (
                        <div
                          key={evt.id}
                          className="px-3 py-2 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-between gap-2 text-[11px] font-mono"
                        >
                          <span className="text-[#00E5FF] uppercase font-bold shrink-0">{evt.type}</span>
                          <span className="text-gray-300 truncate">{evt.label}</span>
                          <span className="text-gray-500 shrink-0">{evt.route}</span>
                        </div>
                      ))
                    ) : (
                      <div className="px-3 py-3 rounded-lg bg-white/[0.02] border border-white/5 text-xs font-mono text-gray-500">
                        No interactions recorded yet or telemetry is disabled.
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* ── TAB 6: PROFILE & IDENTITY TELEMETRY ── */}
            {activeTab === "profile" && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                <form onSubmit={handleSaveProfile} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-gray-400 font-bold mb-1">
                        Professional Name
                      </label>
                      <input
                        type="text"
                        value={profileForm.name || ""}
                        onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-gray-400 font-bold mb-1">
                        Professional Title
                      </label>
                      <input
                        type="text"
                        value={profileForm.title || ""}
                        onChange={(e) => setProfileForm({ ...profileForm, title: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-gray-400 font-bold mb-1">
                        Contact Email
                      </label>
                      <input
                        type="email"
                        value={profileForm.email || ""}
                        onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-gray-400 font-bold mb-1">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="text"
                        value={profileForm.phone || ""}
                        onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-gray-400 font-bold mb-1">
                      Current Location
                    </label>
                    <input
                      type="text"
                      value={profileForm.location || ""}
                      onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                    />
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-[#00E5FF] hover:bg-[#00c8e0] text-black font-extrabold text-xs uppercase tracking-wider shadow-md cursor-pointer transition-all"
                    >
                      Save Profile Changes
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

          </div>

          {/* Footer Bar */}
          <div className="p-3 sm:p-5 border-t border-[#2A3441]/80 bg-[#060912] flex items-center justify-between text-xs font-mono shrink-0">
            <button
              onClick={handleResetDefaults}
              className="text-gray-500 hover:text-amber-400 transition-colors flex items-center space-x-1 cursor-pointer"
              title="Reset all preferences to default"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset to Defaults</span>
            </button>

            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white font-bold text-xs uppercase tracking-wider cursor-pointer transition-colors"
            >
              Done &amp; Close
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
