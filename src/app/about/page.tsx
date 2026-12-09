"use client";

import Breadcrumbs from "@/components/Breadcrumbs";
import About from "@/components/About";
import CareerTimeline from "@/components/CareerTimeline";
import CertificationVault from "@/components/CertificationVault";
import CommandCenter from "@/components/CommandCenter";
import DesignDNA from "@/components/DesignDNA";
import SkillUniverse from "@/components/SkillUniverse";
import ClientTrust from "@/components/ClientTrust";
import SectionSeparator from "@/components/SectionSeparator";
import { usePortfolio } from "@/components/PortfolioContext";

export default function AboutPage() {
  const { profile } = usePortfolio();

  return (
    <div className="min-h-screen pt-20 pb-16 bg-[#FAFAF7] dark:bg-[#06070A] text-[#111318] dark:text-white">
      <Breadcrumbs items={[{ label: "About, Skills & Credentials" }]} backHref="/" backLabel="Home" />
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
        <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]">
          About, Career Timeline &amp; <span className="text-[#003882] dark:text-[#00E5FF]">Skills</span>
        </h1>
        <p className="text-sm text-gray-600 dark:text-[#94A3B8] mt-2 max-w-2xl">
          Verified career progression, academic MTech Silver Medal background, 2,000+ students mentored, interactive 8-group skill map, and industry credentials.
        </p>
      </header>
      <About profile={profile} />
      <SectionSeparator />
      <CareerTimeline profile={profile} />
      <SectionSeparator />
      <SkillUniverse profile={profile} />
      <SectionSeparator />
      <CertificationVault />
      <SectionSeparator />
      <DesignDNA />
      <SectionSeparator />
      <CommandCenter profile={profile} />
      <SectionSeparator />
      <ClientTrust />
    </div>
  );
}
