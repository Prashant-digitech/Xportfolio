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
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
        <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]">
          AI Experiments &amp; <span className="text-[#003882] dark:text-[#00E5FF]">Client Websites</span>
        </h1>
        <p className="text-sm text-gray-600 dark:text-[#94A3B8] mt-2 max-w-2xl">
          Live generative UI experiments, production client websites (Veronixx storefront &amp; POS), 26-slide executive deck, and 2020–2026 design evolution.
        </p>
      </header>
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
