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
