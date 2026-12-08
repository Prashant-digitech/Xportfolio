"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { soundManager } from "@/utils/audioSystem";
import type { VisitorJourneyId } from "@/components/VisitorJourneyNavigator";
import type { ExperiencePreferences } from "@/components/ExperienceControlCenter";
import {
  type ExperienceLensId,
  resolveShortlistProjects,
} from "@/utils/universeCatalog";

export interface ProfileData {
  name: string;
  title: string;
  phone: string;
  email: string;
  location: string;
  dob: string;
  accent: "gold" | "blue" | "violet";
  status: string;
  experience: string;
  projects: string;
  certifications: string;
  focus: string[];
}

export const DEFAULT_PROFILE: ProfileData = {
  name: "PRASHANT SISODHIYA",
  title: "UI/UX DESIGNER • VIDEO EDITOR • GRAPHICS DESIGNER",
  phone: "7006998128",
  email: "psisodhiya01@gmail.com",
  location: "Vadodara, India",
  dob: "30-01-1986",
  accent: "gold",
  status: "Available for Projects",
  experience: "3+ Years",
  projects: "50+",
  certifications: "10+",
  focus: ["AI UX", "Design Systems", "Creative Direction"],
};

export interface VideoPlayerPayload {
  title: string;
  subtitle?: string;
  videoUrl: string;
  poster?: string;
  category?: string;
  duration?: string;
  description?: string;
}

interface PortfolioContextValue {
  profile: ProfileData;
  updateProfile: (next: ProfileData) => void;
  recruiterMode: boolean;
  toggleRecruiterMode: (val: boolean) => void;
  uploadModalOpen: boolean;
  setUploadModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: React.Dispatch<React.SetStateAction<boolean>>;
  controlCenterOpen: boolean;
  setControlCenterOpen: React.Dispatch<React.SetStateAction<boolean>>;
  visitorJourney: VisitorJourneyId;
  selectJourney: (j: VisitorJourneyId) => void;
  experienceLens: ExperienceLensId;
  setExperienceLens: (lens: ExperienceLensId) => void;
  shortlistIds: string[];
  shortlistDrawerOpen: boolean;
  setShortlistDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  addToShortlist: (projectId: string) => void;
  removeFromShortlist: (projectId: string) => void;
  toggleShortlist: (projectId: string) => void;
  clearShortlist: () => void;
  isInShortlist: (projectId: string) => boolean;
  soundEnabled: boolean;
  toggleSound: () => void;
  preferences: ExperiencePreferences;
  updatePreferences: (next: ExperiencePreferences) => void;
  mounted: boolean;
  activeVideo: VideoPlayerPayload | null;
  openVideoPlayer: (video: VideoPlayerPayload) => void;
  closeVideoPlayer: () => void;
}

const SHORTLIST_STORAGE_KEY = "xportfolio_session_shortlist_v1";
const SHORTLIST_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7-day privacy expiry

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE);
  const [recruiterMode, setRecruiterMode] = useState<boolean>(false);
  const [uploadModalOpen, setUploadModalOpen] = useState<boolean>(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);
  const [controlCenterOpen, setControlCenterOpen] = useState<boolean>(false);
  const [visitorJourney, setVisitorJourney] = useState<VisitorJourneyId>("all");
  const [experienceLens, setExperienceLensState] = useState<ExperienceLensId>("complete");
  const [shortlistIds, setShortlistIds] = useState<string[]>([]);
  const [shortlistDrawerOpen, setShortlistDrawerOpen] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [preferences, setPreferences] = useState<ExperiencePreferences>({
    motion: "full",
    cursor: true,
    sound: false,
    visualFx: "full",
    accent: "gold",
    readingDensity: "comfortable",
    textScale: "default",
    contrast: "standard",
  });
  const [mounted, setMounted] = useState<boolean>(false);

  const applyPersonalizerDom = (prefs: ExperiencePreferences) => {
    document.documentElement.setAttribute("data-motion", prefs.motion);
    document.documentElement.setAttribute("data-density", prefs.readingDensity || "comfortable");
    document.documentElement.setAttribute("data-text-scale", prefs.textScale || "default");
    document.documentElement.setAttribute("data-contrast", prefs.contrast || "standard");
  };

  useEffect(() => {
    setMounted(true);
    let activeAccent: "gold" | "blue" | "violet" = "gold";

    const savedProfile = localStorage.getItem("profile");
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        setProfile(parsed);
        if (parsed.accent) activeAccent = parsed.accent;
      } catch (e) {
        console.error("Failed to parse profile", e);
      }
    }

    const savedMode = localStorage.getItem("recruiterMode");
    if (savedMode) setRecruiterMode(savedMode === "true");

    const savedJourney = localStorage.getItem("visitor_journey") as VisitorJourneyId;
    if (savedJourney && ["recruiter", "client", "director", "student"].includes(savedJourney)) {
      setVisitorJourney(savedJourney);
    }

    const savedLens = localStorage.getItem("xportfolio_lens") as ExperienceLensId;
    if (savedLens && ["complete", "recruiter", "ux", "director", "client", "technical"].includes(savedLens)) {
      setExperienceLensState(savedLens);
    }

    // Load session shortlist with URL share parameter validation & expiry check
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const urlShortlist = urlParams.get("shortlist");
      if (urlShortlist) {
        const validProjects = resolveShortlistProjects(urlShortlist.split(",").map((s) => s.trim()));
        if (validProjects.length) {
          setShortlistIds(validProjects.map((p) => p.id));
        }
      } else {
        const rawShortlist = localStorage.getItem(SHORTLIST_STORAGE_KEY);
        if (rawShortlist) {
          const parsed = JSON.parse(rawShortlist) as { ids?: string[]; expiresAt?: number };
          if (parsed.expiresAt && parsed.expiresAt > Date.now() && Array.isArray(parsed.ids)) {
            const validProjects = resolveShortlistProjects(parsed.ids);
            setShortlistIds(validProjects.map((p) => p.id));
          } else {
            localStorage.removeItem(SHORTLIST_STORAGE_KEY);
          }
        }
      }
    } catch {
      // Ignore corrupt shortlist storage
    }

    const isAudioOn = soundManager.getEnabled();
    setSoundEnabled(isAudioOn);

    const osReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const savedMotion = localStorage.getItem("motion_mode") as "full" | "reduced" | "minimal" | null;
    const savedVisual = localStorage.getItem("visual_fx") as "full" | "optimized" | null;
    const savedCursor = localStorage.getItem("cursor_fx");
    const savedDensity = localStorage.getItem("reading_density") as "comfortable" | "compact" | null;
    const savedTextScale = localStorage.getItem("text_scale") as "default" | "large" | null;
    const savedContrast = localStorage.getItem("contrast_mode") as "standard" | "high" | null;

    const resolvedPrefs: ExperiencePreferences = {
      motion: savedMotion || (osReducedMotion ? "reduced" : "full"),
      visualFx: savedVisual || "full",
      cursor: savedCursor !== null ? savedCursor === "true" : true,
      sound: isAudioOn,
      accent: activeAccent,
      readingDensity: savedDensity || "comfortable",
      textScale: savedTextScale || "default",
      contrast: savedContrast || "standard",
    };

    setPreferences(resolvedPrefs);
    applyPersonalizerDom(resolvedPrefs);

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "u") {
        e.preventDefault();
        setUploadModalOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    // @ts-expect-error window.electronAPI is injected via Electron preload
    const unsubscribeElectron = typeof window !== "undefined" && window.electronAPI?.onTriggerUpload?.(() => {
      setUploadModalOpen(true);
    });

    const [activeVideo, setActiveVideo] = useState<VideoPlayerPayload | null>(null);
  const openVideoPlayer = useCallback((video: VideoPlayerPayload) => {
    setActiveVideo(video);
  }, []);
  const closeVideoPlayer = useCallback(() => {
    setActiveVideo(null);
  }, []);

  return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (typeof unsubscribeElectron === "function") unsubscribeElectron();
    };
  }, []);

  useEffect(() => {
    if (mounted) {
      document.documentElement.setAttribute("data-accent", profile.accent);
    }
  }, [profile.accent, mounted]);

  const persistShortlist = (ids: string[]) => {
    try {
      localStorage.setItem(
        SHORTLIST_STORAGE_KEY,
        JSON.stringify({ ids, expiresAt: Date.now() + SHORTLIST_TTL_MS })
      );
    } catch {
      // Ignore quota errors
    }
  };

  const addToShortlist = useCallback((projectId: string) => {
    setShortlistIds((prev) => {
      if (prev.includes(projectId)) return prev;
      const valid = resolveShortlistProjects([...prev, projectId]).map((p) => p.id);
      persistShortlist(valid);
      return valid;
    });
  }, []);

  const removeFromShortlist = useCallback((projectId: string) => {
    setShortlistIds((prev) => {
      const next = prev.filter((id) => id !== projectId);
      persistShortlist(next);
      return next;
    });
  }, []);

  const toggleShortlist = useCallback((projectId: string) => {
    setShortlistIds((prev) => {
      const exists = prev.includes(projectId);
      const nextRaw = exists ? prev.filter((id) => id !== projectId) : [...prev, projectId];
      const next = resolveShortlistProjects(nextRaw).map((p) => p.id);
      persistShortlist(next);
      return next;
    });
  }, []);

  const clearShortlist = useCallback(() => {
    setShortlistIds([]);
    if (typeof window !== "undefined") localStorage.removeItem(SHORTLIST_STORAGE_KEY);
  }, []);

  const isInShortlist = useCallback(
    (projectId: string) => shortlistIds.includes(projectId),
    [shortlistIds]
  );

  const updateProfile = (newProfile: ProfileData) => {
    setProfile(newProfile);
    localStorage.setItem("profile", JSON.stringify(newProfile));
  };

  const toggleRecruiterMode = (val: boolean) => {
    setRecruiterMode(val);
    localStorage.setItem("recruiterMode", String(val));
  };

  const updatePreferences = (newPrefs: ExperiencePreferences) => {
    setPreferences(newPrefs);
    setSoundEnabled(newPrefs.sound);
    localStorage.setItem("motion_mode", newPrefs.motion);
    localStorage.setItem("visual_fx", newPrefs.visualFx);
    localStorage.setItem("cursor_fx", String(newPrefs.cursor));
    localStorage.setItem("reading_density", newPrefs.readingDensity || "comfortable");
    localStorage.setItem("text_scale", newPrefs.textScale || "default");
    localStorage.setItem("contrast_mode", newPrefs.contrast || "standard");
    applyPersonalizerDom(newPrefs);
    if (newPrefs.accent !== profile.accent) {
      updateProfile({ ...profile, accent: newPrefs.accent });
    }
  };

  const toggleSound = () => {
    const next = soundManager.toggle();
    setSoundEnabled(next);
    setPreferences((prev) => ({ ...prev, sound: next }));
  };

  const selectJourney = (j: VisitorJourneyId) => {
    setVisitorJourney(j);
    if (typeof window !== "undefined") {
      localStorage.setItem("visitor_journey", j);
    }
  };

  const setExperienceLens = (lens: ExperienceLensId) => {
    setExperienceLensState(lens);
    if (typeof window !== "undefined") {
      localStorage.setItem("xportfolio_lens", lens);
    }
  };

  const [activeVideo, setActiveVideo] = useState<VideoPlayerPayload | null>(null);
  const openVideoPlayer = useCallback((video: VideoPlayerPayload) => {
    setActiveVideo(video);
  }, []);
  const closeVideoPlayer = useCallback(() => {
    setActiveVideo(null);
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        profile,
        updateProfile,
        recruiterMode,
        toggleRecruiterMode,
        uploadModalOpen,
        setUploadModalOpen,
        commandPaletteOpen,
        setCommandPaletteOpen,
        controlCenterOpen,
        setControlCenterOpen,
        visitorJourney,
        selectJourney,
        experienceLens,
        setExperienceLens,
        shortlistIds,
        shortlistDrawerOpen,
        setShortlistDrawerOpen,
        addToShortlist,
        removeFromShortlist,
        toggleShortlist,
        clearShortlist,
        isInShortlist,
        soundEnabled,
        toggleSound,
        preferences,
        updatePreferences,
        mounted,
        activeVideo,
        openVideoPlayer,
        closeVideoPlayer,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used inside PortfolioProvider");
  }
  return ctx;
}
