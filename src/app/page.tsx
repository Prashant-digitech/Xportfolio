"use client";

import Hero from "@/components/Hero";
import HomeDirectoryHub from "@/components/HomeDirectoryHub";
import Contact from "@/components/Contact";
import ThankYouSign from "@/components/ThankYouSign";
import SectionSeparator from "@/components/SectionSeparator";
import { usePortfolio, type ProfileData } from "@/components/PortfolioContext";

export type { ProfileData };

export default function Home() {
  const { profile } = usePortfolio();

  return (
    <>
      {/* 01: HERO */}
      <Hero profile={profile} />
      <SectionSeparator />

      {/* 02: HUB-AND-SPOKE DIRECTORY (UX FLAGSHIPS + ALL 13 CREATIVE DISCIPLINE PORTALS + EXPERIENCE/AI PORTALS) */}
      <HomeDirectoryHub />
      <SectionSeparator />

      {/* 03: CONVERSION-FOCUSED CONTACT */}
      <Contact profile={profile} />
      <SectionSeparator />

      {/* 04: CLOSING SIGNATURE */}
      <ThankYouSign profile={profile} />
    </>
  );
}
