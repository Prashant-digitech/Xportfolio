"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { soundManager } from "@/utils/audioSystem";
import type { VisitorJourneyId } from "@/components/VisitorJourneyNavigator";
import type { ExperiencePreferences } from "@/components/ExperienceControlCenter";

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
  soundEnabled: boolean;
  toggleSound: () => void;
  preferences: ExperiencePreferences;
  updatePreferences: (next: ExperiencePreferences) => void;
  mounted: boolean;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE);
  const [recruiterMode, setRecruiterMode] = useState<boolean>(false);
  const [uploadModalOpen, setUploadModalOpen] = useState<boolean>(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);
  const [controlCenterOpen, setControlCenterOpen] = useState<boolean>(false);
  const [visitorJourney, setVisitorJourney] = useState<VisitorJourneyId>("all");
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [preferences, setPreferences] = useState<ExperiencePreferences>({
    motion: "full",
    cursor: true,
    sound: false,
    visualFx: "full",
    accent: "gold",
  });
  const [mounted, setMounted] = useState<boolean>(false);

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
    if (savedMode) {
      setRecruiterMode(savedMode === "true");
    }

    const savedJourney = localStorage.getItem("visitor_journey") as VisitorJourneyId;
    if (savedJourney && ["recruiter", "client", "director", "student"].includes(savedJourney)) {
      setVisitorJourney(savedJourney);
    }

    const isAudioOn = soundManager.getEnabled();
    setSoundEnabled(isAudioOn);

    const savedMotion = localStorage.getItem("motion_mode") as "full" | "reduced" | "minimal";
    const savedVisual = localStorage.getItem("visual_fx") as "full" | "optimized";
    const savedCursor = localStorage.getItem("cursor_fx");

    setPreferences({
      motion: savedMotion || "full",
      visualFx: savedVisual || "full",
      cursor: savedCursor !== null ? savedCursor === "true" : true,
      sound: isAudioOn,
      accent: activeAccent,
    });

    if (savedMotion) {
      document.documentElement.setAttribute("data-motion", savedMotion);
    }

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
    document.documentElement.setAttribute("data-motion", newPrefs.motion);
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
        soundEnabled,
        toggleSound,
        preferences,
        updatePreferences,
        mounted,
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
