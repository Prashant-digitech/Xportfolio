"use client";

import Breadcrumbs from "@/components/Breadcrumbs";
import AILab from "@/components/AILab";
import ClientWebsites from "@/components/ClientWebsites";
import CanvaPortfolioDeck from "@/components/CanvaPortfolioDeck";
import DesignEvolution from "@/components/DesignEvolution";
import Services from "@/components/Services";
import SectionSeparator from "@/components/SectionSeparator";

export default function ExperimentsPage() {
  return (
    <div className="min-h-screen pt-20 pb-16 bg-[#FAFAF7] dark:bg-[#06070A] text-[#111318] dark:text-white">
      <Breadcrumbs items={[{ label: "AI Lab, Client Systems & Decks" }]} backHref="/" backLabel="Home" />
      <AILab />
      <SectionSeparator />
      <ClientWebsites />
      <SectionSeparator />
      <CanvaPortfolioDeck />
      <SectionSeparator />
      <DesignEvolution />
      <SectionSeparator />
      <Services />
    </div>
  );
}
