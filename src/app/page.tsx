"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackgroundParticles from "@/components/BackgroundParticles";
import SectionSeparator from "@/components/SectionSeparator";
import FloatingAssistant from "@/components/FloatingAssistant";

// Advanced Sections
import CustomCursor from "@/components/CustomCursor";
import RecruiterLayout from "@/components/RecruiterLayout";
import CommandCenter from "@/components/CommandCenter";
import DesignDNA from "@/components/DesignDNA";
import SkillUniverse from "@/components/SkillUniverse";
import DesignProcess from "@/components/DesignProcess";
import BeforeAfter from "@/components/BeforeAfter";
import DesignSystemShowcase from "@/components/DesignSystemShowcase";
import VisualSystems from "@/components/VisualSystems";
import MotionLab from "@/components/MotionLab";
import FigmaLab from "@/components/FigmaLab";
import CertificationVault from "@/components/CertificationVault";
import ClientTrust from "@/components/ClientTrust";
import ProjectShowcase from "@/components/ProjectShowcase";
import CanvaPortfolioDeck from "@/components/CanvaPortfolioDeck";
import CareerTimeline from "@/components/CareerTimeline";
import DesignEvolution from "@/components/DesignEvolution";
import ClientWebsites from "@/components/ClientWebsites";
import AstroSageShowcase from "@/components/AstroSageShowcase";
import AILab from "@/components/AILab";
import ThankYouSign from "@/components/ThankYouSign";
import SmartUploadModal from "@/components/SmartUploadModal";
import CreativeWorkGallery from "@/components/CreativeWorkGallery";
import DisciplineSections from "@/components/DisciplineSections";
import CommandPalette from "@/components/CommandPalette";
import VisitorJourneyNavigator, { VisitorJourneyId } from "@/components/VisitorJourneyNavigator";
import ExperienceControlCenter, { ExperiencePreferences } from "@/components/ExperienceControlCenter";
import { soundManager } from "@/utils/audioSystem";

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

export default function Home() {
  const [profile, setProfile] = useState<ProfileData>({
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
  });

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
    accent: "gold"
  });
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
    const savedProfile = localStorage.getItem("profile");
    if (savedProfile) {
      try {
        setProfile(JSON.parse(savedProfile));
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
    
    setPreferences((prev) => ({
      ...prev,
      motion: savedMotion || "full",
      visualFx: savedVisual || "full",
      cursor: savedCursor !== null ? savedCursor === "true" : true,
      sound: isAudioOn,
      accent: profile.accent || "gold"
    }));

    if (savedMotion) {
      document.documentElement.setAttribute("data-motion", savedMotion);
    }

    // Keyboard shortcuts:
    // Ctrl/Cmd + K: Command Palette
    // Ctrl/Cmd + U: Asset Intelligence Studio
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

    // Electron IPC listener if running in desktop app
    // @ts-expect-error window.electronAPI is injected via Electron preload
    const unsubscribeElectron = typeof window !== "undefined" && window.electronAPI?.onTriggerUpload?.(() => {
      setUploadModalOpen(true);
    });

    // Hash deep-linking handler for sections like #movie-posters, #photo-manipulation, etc.
    if (typeof window !== "undefined" && window.location.hash) {
      setTimeout(() => {
        const hash = window.location.hash.replace("#", "");
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 400);
    }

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

  const handleUpdatePreferences = (newPrefs: ExperiencePreferences) => {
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

  const handleToggleSound = () => {
    const next = soundManager.toggle();
    setSoundEnabled(next);
    setPreferences((prev) => ({ ...prev, sound: next }));
  };

  const handleSelectJourney = (j: VisitorJourneyId) => {
    setVisitorJourney(j);
    if (typeof window !== "undefined") {
      localStorage.setItem("visitor_journey", j);
    }
  };

  const updateProfile = (newProfile: ProfileData) => {
    setProfile(newProfile);
    localStorage.setItem("profile", JSON.stringify(newProfile));
  };

  const toggleRecruiterMode = (val: boolean) => {
    setRecruiterMode(val);
    localStorage.setItem("recruiterMode", String(val));
  };

  return (
    <>
      {/* Custom Cursor for Ultra Premium feel (disabled in recruiter mode) */}
      {mounted && !recruiterMode && preferences.cursor && <CustomCursor />}

      {/* Dynamic Animated Particles in Background (disabled in recruiter mode) */}
      {mounted && !recruiterMode && <BackgroundParticles accent={profile.accent} />}

      {/* Main layout */}
      <div className="relative z-10 min-h-screen flex flex-col text-[#171717] dark:text-white transition-colors duration-300">
        {/* Sticky Header */}
        <Navbar 
          profile={profile} 
          onUpdateProfile={updateProfile} 
          recruiterMode={recruiterMode}
          onToggleRecruiterMode={toggleRecruiterMode}
          onOpenUpload={() => setUploadModalOpen(true)}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
          onOpenControlCenter={() => setControlCenterOpen(true)}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
        />

        {/* Content sections */}
        <main id="main-content" tabIndex={-1} className="flex-grow focus:outline-none w-full max-w-full overflow-x-clip">
          {recruiterMode ? (
            <RecruiterLayout profile={profile} />
          ) : (
            <>
              {/* 01: HERO */}
              <Hero profile={profile} />
              <SectionSeparator />

              {/* 02: SELECTED PRODUCT WORK */}
              <ProjectShowcase profile={profile} />
              <SectionSeparator />

              {/* 03: MAJOR SYSTEM — CREATIVE WORK GALLERY (13 EXHIBITION ROOMS & DISCIPLINE HUBS) */}
              <CreativeWorkGallery />
              <SectionSeparator />

              {/* 03-A: DEDICATED DISCIPLINE SECTIONS (MOVIE POSTERS, PHOTO MANIPULATION, SOCIAL MEDIA, BRAND IDENTITY) */}
              <DisciplineSections />
              <SectionSeparator />

              {/* 03-B: VISUAL SYSTEMS & ART DIRECTION (Curated Previews + Complete 30-Artwork Master Archive) */}
              <VisualSystems />
              <SectionSeparator />

              {/* 04: MOTION & FILM LAB */}
              <MotionLab />
              <SectionSeparator />

              {/* 05: ASTROSAGE // DEEPASTRO SHOWCASE & GALLERY */}
              <AstroSageShowcase />
              <SectionSeparator />

              {/* 06: PROCESS & DESIGN SYSTEMS */}
              <DesignProcess />
              <SectionSeparator />
              <BeforeAfter />
              <SectionSeparator />
              <DesignSystemShowcase />
              <SectionSeparator />

              {/* 07: FIGMA LAB — INTERACTIVE PROCESS LAB */}
              <FigmaLab />
              <SectionSeparator />

              {/* 08: CLIENT WEBSITES & EXECUTIVE DECK */}
              <ClientWebsites />
              <SectionSeparator />
              <CanvaPortfolioDeck />
              <SectionSeparator />

              {/* 08-B: DESIGN EVOLUTION — 2020 → 2024 → 2026 & 21-ARTWORK CAROUSEL */}
              <DesignEvolution />
              <SectionSeparator />

              {/* 09: MULTIDISCIPLINARY JOURNEY & CREDENTIALS */}
              <About profile={profile} />
              <SectionSeparator />
              <CareerTimeline profile={profile} />
              <SectionSeparator />
              <CertificationVault />
              <SectionSeparator />
              <CommandCenter profile={profile} />
              <SectionSeparator />
              <DesignDNA />
              <SectionSeparator />
              <SkillUniverse profile={profile} />
              <SectionSeparator />

              {/* CLIENT TRUST & TESTIMONIALS */}
              <ClientTrust />
              <SectionSeparator />

              {/* 08: AI LAB & EXPERIMENTS */}
              <AILab />
              <SectionSeparator />
              
              {/* 09: EXTENDED MEDIA & SERVICES */}
              <Services />
              <SectionSeparator />
              
              {/* 10: CONTACT */}
              <Contact profile={profile} />
              <SectionSeparator />

              {/* THANK YOU */}
              <ThankYouSign profile={profile} />
            </>
          )}
        </main>

        {/* Brand Footer */}
        <Footer profile={profile} />

        {/* Floating Utilities */}
        <FloatingAssistant 
          profile={profile} 
          recruiterMode={recruiterMode}
          onToggleRecruiterMode={toggleRecruiterMode}
        />

        {/* Intelligent Asset Uploader Modal */}
        <SmartUploadModal 
          isOpen={uploadModalOpen} 
          onClose={() => setUploadModalOpen(false)} 
        />

        {/* Global Command Palette & Work Search (⌘K / Ctrl+K) */}
        <CommandPalette
          isOpen={commandPaletteOpen}
          onClose={() => setCommandPaletteOpen(false)}
        />

        {/* Adaptive Visitor Journey Navigator (Phase 2) */}
        {mounted && !recruiterMode && (
          <VisitorJourneyNavigator
            currentJourney={visitorJourney}
            onSelectJourney={handleSelectJourney}
            onOpenRecruiterDossier={() => setRecruiterMode(true)}
          />
        )}

        {/* Experience Control Center (Universal App Settings & Preferences Menu) */}
        <ExperienceControlCenter
          isOpen={controlCenterOpen}
          onClose={() => setControlCenterOpen(false)}
          preferences={preferences}
          onUpdatePreferences={handleUpdatePreferences}
          profile={profile}
          onUpdateProfile={updateProfile}
          recruiterMode={recruiterMode}
          onToggleRecruiterMode={toggleRecruiterMode}
          currentJourney={visitorJourney}
          onSelectJourney={handleSelectJourney}
          onOpenUpload={() => setUploadModalOpen(true)}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        />
      </div>
    </>
  );
}
