"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, Sliders, Volume2, VolumeX, Eye, MousePointer, 
  Sparkles, Moon, Sun, Check, RotateCcw, ShieldCheck, Activity
} from "lucide-react";
import { useTheme } from "next-themes";
import { soundManager } from "@/utils/audioSystem";

export interface ExperiencePreferences {
  motion: "full" | "reduced" | "minimal";
  cursor: boolean;
  sound: boolean;
  visualFx: "full" | "optimized";
  accent: "gold" | "blue" | "violet";
}

interface ExperienceControlCenterProps {
  isOpen: boolean;
  onClose: () => void;
  preferences: ExperiencePreferences;
  onUpdatePreferences: (newPrefs: ExperiencePreferences) => void;
}

export default function ExperienceControlCenter({
  isOpen,
  onClose,
  preferences,
  onUpdatePreferences
}: ExperienceControlCenterProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [localPrefs, setLocalPrefs] = useState<ExperiencePreferences>(preferences);

  useEffect(() => {
    setLocalPrefs(preferences);
  }, [preferences]);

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

  const handleResetDefaults = () => {
    const defaults: ExperiencePreferences = {
      motion: "full",
      cursor: true,
      sound: false,
      visualFx: "full",
      accent: "gold"
    };
    setLocalPrefs(defaults);
    onUpdatePreferences(defaults);
    soundManager.setEnabled(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl select-none"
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
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-lg rounded-3xl bg-[#090D18] border border-[#2A3441] shadow-[0_25px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(0,229,255,0.12)] overflow-hidden text-white font-sans"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-5 sm:p-6 border-b border-[#2A3441]/80 bg-[#060912]">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF]">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-[#00E5FF]">
                  Adaptive UX Settings
                </span>
                <h2 id="ecc-title" className="text-lg sm:text-xl font-black uppercase tracking-tight text-white mt-0.5">
                  Experience Control Center
                </h2>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
              aria-label="Close settings"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Settings Body */}
          <div className="p-5 sm:p-6 space-y-6 max-h-[75vh] overflow-y-auto custom-scrollbar">
            
            {/* 1. Motion Setting */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono font-bold uppercase tracking-wider text-gray-300 flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-purple-400" />
                  <span>Motion Dynamics</span>
                </label>
                <span className="text-[10px] font-mono text-gray-400 uppercase">{localPrefs.motion}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(["full", "reduced", "minimal"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => updateField("motion", m)}
                    className={`py-2 px-3 rounded-xl border text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                      localPrefs.motion === m
                        ? "bg-[#00E5FF] text-black border-[#00E5FF] font-extrabold shadow-sm"
                        : "bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {m === "full" ? "⚡ Full" : m === "reduced" ? "🍃 Reduced" : "🛑 Minimal"}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Audio Effects Toggle (Phase 10) */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  {localPrefs.sound ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </div>
                <div>
                  <div className="text-xs font-bold text-white uppercase tracking-wider">
                    Interface Acoustic Feedback
                  </div>
                  <div className="text-[11px] text-gray-400">
                    Subtle synthesized micro-sounds on clicks and navigation (Web Audio)
                  </div>
                </div>
              </div>
              <button
                onClick={() => updateField("sound", !localPrefs.sound)}
                role="switch"
                aria-checked={localPrefs.sound}
                className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 cursor-pointer ${
                  localPrefs.sound ? "bg-[#00E5FF]" : "bg-white/10"
                }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 ${
                  localPrefs.sound ? "translate-x-6" : "translate-x-0"
                }`} />
              </button>
            </div>

            {/* 3. Custom Cursor Toggle */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <MousePointer className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white uppercase tracking-wider">
                    Interactive Cursor &amp; Halo
                  </div>
                  <div className="text-[11px] text-gray-400">
                    Dual-ring magnetic trailing cursor with context badges
                  </div>
                </div>
              </div>
              <button
                onClick={() => updateField("cursor", !localPrefs.cursor)}
                role="switch"
                aria-checked={localPrefs.cursor}
                className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 cursor-pointer ${
                  localPrefs.cursor ? "bg-[#00E5FF]" : "bg-white/10"
                }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 ${
                  localPrefs.cursor ? "translate-x-6" : "translate-x-0"
                }`} />
              </button>
            </div>

            {/* 4. Visual Effects / Particle Density */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono font-bold uppercase tracking-wider text-gray-300 flex items-center space-x-2">
                  <Eye className="w-4 h-4 text-emerald-400" />
                  <span>Ambient Visual Fidelity</span>
                </label>
                <span className="text-[10px] font-mono text-gray-400 uppercase">{localPrefs.visualFx}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => updateField("visualFx", "full")}
                  className={`py-2 px-3 rounded-xl border text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                    localPrefs.visualFx === "full"
                      ? "bg-[#10B981] text-black border-[#10B981] font-extrabold"
                      : "bg-white/5 border-white/10 text-gray-400 hover:text-white"
                  }`}
                >
                  ✨ Full Density (3D WebGL)
                </button>
                <button
                  onClick={() => updateField("visualFx", "optimized")}
                  className={`py-2 px-3 rounded-xl border text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                    localPrefs.visualFx === "optimized"
                      ? "bg-[#10B981] text-black border-[#10B981] font-extrabold"
                      : "bg-white/5 border-white/10 text-gray-400 hover:text-white"
                  }`}
                >
                  🔋 Battery Optimized
                </button>
              </div>
            </div>

            {/* 5. Theme Appearance */}
            <div className="space-y-2.5">
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-gray-300 flex items-center space-x-2">
                <Sun className="w-4 h-4 text-amber-400" />
                <span>Base Theme</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "dark", label: "🌙 Dark" },
                  { id: "light", label: "☀️ Light" },
                  { id: "system", label: "💻 System" },
                ].map((th) => (
                  <button
                    key={th.id}
                    onClick={() => {
                      setTheme(th.id);
                      soundManager.playClick();
                    }}
                    className={`py-2 px-3 rounded-xl border text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                      theme === th.id
                        ? "bg-gold text-black border-gold font-extrabold shadow-sm"
                        : "bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {th.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 6. Accent Color */}
            <div className="space-y-2.5">
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-gray-300 flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-gold" />
                <span>Interface Accent Palette</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "gold", label: "Gold Prestige", color: "#D4AF37" },
                  { id: "blue", label: "Cyan Horizon", color: "#00E5FF" },
                  { id: "violet", label: "Electric Violet", color: "#8B5CF6" },
                ].map((acc) => (
                  <button
                    key={acc.id}
                    onClick={() => updateField("accent", acc.id as "gold" | "blue" | "violet")}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-mono font-bold flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                      localPrefs.accent === acc.id
                        ? "bg-white/15 border-white text-white font-extrabold shadow-md"
                        : "bg-white/5 border-white/10 text-gray-400 hover:text-white"
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: acc.color }} />
                    <span className="truncate">{acc.label}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Footer Reset & Confirmation */}
          <div className="p-4 sm:p-5 border-t border-[#2A3441]/80 bg-[#060912] flex items-center justify-between text-xs font-mono">
            <button
              onClick={handleResetDefaults}
              className="flex items-center space-x-1.5 text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-[#00E5FF] hover:bg-[#38BDF8] text-black font-extrabold uppercase tracking-wider transition-colors cursor-pointer shadow-md"
            >
              Apply &amp; Close
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
