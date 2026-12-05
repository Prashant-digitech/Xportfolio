"use client";

import Breadcrumbs from "@/components/Breadcrumbs";
import Contact from "@/components/Contact";
import ThankYouSign from "@/components/ThankYouSign";
import SectionSeparator from "@/components/SectionSeparator";
import { usePortfolio } from "@/components/PortfolioContext";

export default function ContactPage() {
  const { profile } = usePortfolio();

  return (
    <div className="min-h-screen pt-20 pb-16 bg-[#FAFAF7] dark:bg-[#06070A] text-[#111318] dark:text-white">
      <Breadcrumbs items={[{ label: "Contact" }]} backHref="/" backLabel="Home" />
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
        <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]">
          Get in <span className="text-[#003882] dark:text-[#00E5FF]">Touch</span>
        </h1>
        <p className="text-sm text-gray-600 dark:text-[#94A3B8] mt-2 max-w-2xl">
          Reach out for Senior Product / UI/UX Designer roles, design system sprints, commercial branding, or mentorship inquiries.
        </p>
      </header>
      <Contact profile={profile} />
      <SectionSeparator />
      <ThankYouSign profile={profile} />
    </div>
  );
}
