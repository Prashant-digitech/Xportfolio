"use client";

import Breadcrumbs from "@/components/Breadcrumbs";
import ProjectShowcase from "@/components/ProjectShowcase";
import AstroSageShowcase from "@/components/AstroSageShowcase";
import BeforeAfter from "@/components/BeforeAfter";
import DesignProcess from "@/components/DesignProcess";
import DesignSystemShowcase from "@/components/DesignSystemShowcase";
import FigmaLab from "@/components/FigmaLab";
import SectionSeparator from "@/components/SectionSeparator";
import { usePortfolio } from "@/components/PortfolioContext";

export default function UXCaseStudiesPage() {
  const { profile } = usePortfolio();

  return (
    <div className="min-h-screen pt-20 pb-16 bg-[#FAFAF7] dark:bg-[#06070A] text-[#111318] dark:text-white">
      <Breadcrumbs items={[{ label: "UI/UX Case Studies & Systems" }]} backHref="/" backLabel="Home" />
      <ProjectShowcase profile={profile} />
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
