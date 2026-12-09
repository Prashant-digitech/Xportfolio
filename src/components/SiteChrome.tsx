"use client";

import React from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { usePortfolio } from "@/components/PortfolioContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TelemetryTracker from "@/components/TelemetryTracker";
import MotionProvider from "@/components/motion/MotionProvider";
import ScrollProgress from "@/components/motion/ScrollProgress";
import PageTransition from "@/components/motion/PageTransition";

const CinematicPreloader = dynamic(() => import("@/components/motion/CinematicPreloader"), { ssr: false });

const BackgroundParticles = dynamic(() => import("@/components/BackgroundParticles"), { ssr: false });
const CustomCursor = dynamic(() => import("@/components/CustomCursor"), { ssr: false });
const FloatingAssistant = dynamic(() => import("@/components/FloatingAssistant"), { ssr: false });
const VoiceAssistantDock = dynamic(() => import("@/components/VoiceAssistantDock"), { ssr: false });
const SmartUploadModal = dynamic(() => import("@/components/SmartUploadModal"), { ssr: false });
const CommandPalette = dynamic(() => import("@/components/CommandPalette"), { ssr: false });
const VisitorJourneyNavigator = dynamic(() => import("@/components/VisitorJourneyNavigator"), { ssr: false });
const ExperienceControlCenter = dynamic(() => import("@/components/ExperienceControlCenter"), { ssr: false });
const RecruiterLayout = dynamic(() => import("@/components/RecruiterLayout"), { ssr: false });
const AdaptiveStorytelling = dynamic(() => import("@/components/AdaptiveStorytelling"), { ssr: false });
const MyShortlistDrawer = dynamic(() => import("@/components/MyShortlistDrawer"), { ssr: false });
const GlobalVideoPlayerModal = dynamic(() => import("@/components/GlobalVideoPlayerModal"), { ssr: false });

function resolveAtmosphere(pathname: string): string {
  if (pathname.startsWith("/ux")) return "editorial";
  if (pathname.startsWith("/gallery") || pathname.startsWith("/photoshop")) return "darkroom";
  if (pathname.startsWith("/motion")) return "cinema";
  if (pathname.startsWith("/recruiter")) return "executive";
  if (pathname.startsWith("/experiments")) return "playground";
  return "universe";
}

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const atmosphere = resolveAtmosphere(pathname);
  const {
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
    activeVideo,
    closeVideoPlayer,
  } = usePortfolio();

  return (
    <MotionProvider>
      <div data-atmosphere={atmosphere} className="xportfolio-atmosphere relative min-h-screen transition-colors duration-300">
        <CinematicPreloader />
        <ScrollProgress />
        <TelemetryTracker />
      {mounted && preferences.motion === "full" && (
        <div aria-hidden="true" className="xportfolio-grain" />
      )}
      {mounted && !recruiterMode && preferences.cursor && <CustomCursor />}
      {mounted && !recruiterMode && preferences.motion !== "minimal" && preferences.visualFx !== "optimized" && (
        <BackgroundParticles accent={profile.accent} />
      )}

      <div className="relative z-10 min-h-screen flex flex-col text-[#171717] dark:text-white transition-colors duration-300">
        <Navbar
          profile={profile}
          onUpdateProfile={updateProfile}
          recruiterMode={recruiterMode}
          onToggleRecruiterMode={toggleRecruiterMode}
          onOpenUpload={() => setUploadModalOpen(true)}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
          onOpenControlCenter={() => setControlCenterOpen(true)}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
        />

        <main id="main-content" tabIndex={-1} className="flex-grow focus:outline-none w-full max-w-full overflow-x-clip">
          {recruiterMode ? <RecruiterLayout profile={profile} /> : <PageTransition>{children}</PageTransition>}
          {!recruiterMode && <AdaptiveStorytelling />}
        </main>

        <Footer profile={profile} />
        <MyShortlistDrawer />

        <FloatingAssistant
          profile={profile}
          recruiterMode={recruiterMode}
          onToggleRecruiterMode={toggleRecruiterMode}
        />

        <VoiceAssistantDock />

        {uploadModalOpen && (
          <SmartUploadModal
            isOpen={uploadModalOpen}
            onClose={() => setUploadModalOpen(false)}
          />
        )}

        {activeVideo && (
          <GlobalVideoPlayerModal
            video={activeVideo}
            onClose={closeVideoPlayer}
          />
        )}

        {commandPaletteOpen && (
          <CommandPalette
            isOpen={commandPaletteOpen}
            onClose={() => setCommandPaletteOpen(false)}
          />
        )}

        {mounted && !recruiterMode && (
          <VisitorJourneyNavigator
            currentJourney={visitorJourney}
            onSelectJourney={selectJourney}
            onOpenRecruiterDossier={() => toggleRecruiterMode(true)}
          />
        )}

        <ExperienceControlCenter
          isOpen={controlCenterOpen}
          onClose={() => setControlCenterOpen(false)}
          preferences={preferences}
          onUpdatePreferences={updatePreferences}
          profile={profile}
          onUpdateProfile={updateProfile}
          recruiterMode={recruiterMode}
          onToggleRecruiterMode={toggleRecruiterMode}
          currentJourney={visitorJourney}
          onSelectJourney={selectJourney}
          onOpenUpload={() => setUploadModalOpen(true)}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        />
      </div>
    </div>
    </MotionProvider>
  );
}
