"use client";

import dynamic from "next/dynamic";
import Breadcrumbs from "@/components/Breadcrumbs";
import DisciplineHero from "@/components/DisciplineHero";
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
      <DisciplineHero
        badge="UI/UX Design & Systems"
        title="UI/UX Projects &"
        highlight="Design Systems"
        subtitle="Complete product case studies spanning problem definition, user research, information architecture, design tokens, and interactive Before/After comparisons — filtered exclusively to UI/UX work."
        accentColor="#00E5FF"
        stats={[
          { label: "Case Studies", value: "4+" },
          { label: "Design Tokens", value: "120+" },
          { label: "Focus", value: "AI & FinTech" },
        ]}
        promptTitle="UI/UX Case Study Prompt"
        promptText={`Act as a Principal Product Designer. Analyze [Product/Feature] for [Target User]. Define the core UX bottleneck, propose an information architecture, design token hierarchy (color, type, spacing), and measurable conversion/usability KPIs.`}
        ctaLabel="View UI/UX Projects"
        ctaHref="#projects"
      />
      <div id="projects">
        <ProjectShowcase profile={profile} />
      </div>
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
