"use client";

import dynamic from "next/dynamic";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProjectShowcase from "@/components/ProjectShowcase";
import CreativeProcessExplorer from "@/components/CreativeProcessExplorer";
import AstroSageShowcase from "@/components/AstroSageShowcase";
import BeforeAfter from "@/components/BeforeAfter";
import DesignProcess from "@/components/DesignProcess";
import DesignSystemShowcase from "@/components/DesignSystemShowcase";
import FigmaLab from "@/components/FigmaLab";
import SectionSeparator from "@/components/SectionSeparator";
import { usePortfolio } from "@/components/PortfolioContext";

const ImpactSimulator = dynamic(() => import("@/components/ImpactSimulator"), { ssr: false });
const CreativeTimeMachine = dynamic(() => import("@/components/CreativeTimeMachine"), { ssr: false });
const LivingCaseStudy = dynamic(() => import("@/components/LivingCaseStudy"), { ssr: false });

export default function UXCaseStudiesPage() {
  const { profile } = usePortfolio();

  return (
    <div className="min-h-screen pt-20 pb-16 bg-[#FAFAF7] dark:bg-[#06070A] text-[#111318] dark:text-white">
      <Breadcrumbs items={[{ label: "UI/UX Case Studies & Systems" }]} backHref="/" backLabel="Home" />
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
        <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]">
          UI/UX Projects &amp; <span className="text-[#003882] dark:text-[#00E5FF]">Design Systems</span>
        </h1>
        <p className="text-sm text-gray-600 dark:text-[#94A3B8] mt-2 max-w-2xl">
          Complete product case studies spanning problem definition, user research, information architecture, design tokens, and interactive Before/After comparisons.
        </p>
      </header>
      <ProjectShowcase profile={profile} />
      <SectionSeparator />
      <CreativeProcessExplorer />
      <SectionSeparator />
      <CreativeTimeMachine />
      <SectionSeparator />
      <ImpactSimulator />
      <SectionSeparator />
      <section id="living-case-study" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <LivingCaseStudy />
      </section>
      <SectionSeparator />
      <AstroSageShowcase />
      <SectionSeparator />
      <BeforeAfter />
      <SectionSeparator />
      <DesignProcess />
      <SectionSeparator />
      <DesignSystemShowcase />
      <SectionSeparator />
      <FigmaLab />
    </div>
  );
}
