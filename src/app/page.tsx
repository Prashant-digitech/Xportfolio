"use client";

import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import ExperienceLens from "@/components/ExperienceLens";
import HomeDirectoryHub from "@/components/HomeDirectoryHub";
import Contact from "@/components/Contact";
import ThankYouSign from "@/components/ThankYouSign";
import SectionSeparator from "@/components/SectionSeparator";
import { usePortfolio, type ProfileData } from "@/components/PortfolioContext";

const PortfolioConstellation = dynamic(
  () => import("@/components/PortfolioConstellation"),
  { ssr: false }
);

export type { ProfileData };

export default function Home() {
  const { profile } = usePortfolio();

  return (
    <>
      {/* 01: HERO */}
      <Hero profile={profile} />
      <SectionSeparator />

      {/* 02: ADAPTIVE PERSPECTIVE LENS SWITCHER (XPORTFOLIO 4.0 FEATURE 01) */}
      <ExperienceLens />
      <SectionSeparator />

      {/* 03: HUB-AND-SPOKE DIRECTORY + PROJECT PORTALS */}
      <HomeDirectoryHub />
      <SectionSeparator />

      {/* 04: CONNECTED PORTFOLIO CONSTELLATION PREVIEW */}
      <PortfolioConstellation previewMode />
      <SectionSeparator />

      {/* 05: CONVERSION-FOCUSED CONTACT */}
      <Contact profile={profile} />
      <SectionSeparator />

      {/* 06: CLOSING SIGNATURE */}
      <ThankYouSign profile={profile} />
    </>
  );
}
