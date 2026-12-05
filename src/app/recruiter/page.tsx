"use client";

import Link from "next/link";
import { ArrowLeft, Briefcase } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import RecruiterLayout from "@/components/RecruiterLayout";
import { usePortfolio } from "@/components/PortfolioContext";

export default function RecruiterPage() {
  const { profile } = usePortfolio();

  return (
    <div className="min-h-screen pt-20 pb-20 bg-[#FAFAF7] dark:bg-[#06070A] text-[#111318] dark:text-white transition-colors">
      <Breadcrumbs items={[{ label: "Recruiter View" }]} backHref="/" backLabel="Standard Portfolio" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-3 pb-2 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-gold text-[11px] font-mono font-bold uppercase tracking-wider">
          <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Dedicated Recruiter Evaluation Route (/recruiter)</span>
        </div>

        <Link
          href="/"
          className="text-xs font-mono font-bold uppercase tracking-wider text-[#003882] dark:text-[#00E5FF] hover:underline inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Return to Standard Portfolio Experience</span>
        </Link>
      </div>

      <RecruiterLayout profile={profile} />
    </div>
  );
}
