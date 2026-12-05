"use client";

import Breadcrumbs from "@/components/Breadcrumbs";
import MotionLab from "@/components/MotionLab";
import SectionSeparator from "@/components/SectionSeparator";

export default function MotionPage() {
  return (
    <div className="min-h-screen pt-20 pb-16 bg-[#FAFAF7] dark:bg-[#06070A] text-[#111318] dark:text-white">
      <Breadcrumbs items={[{ label: "Motion, Video & VFX Lab" }]} backHref="/" backLabel="Home" />
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
        <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]">
          Motion Graphics &amp; <span className="text-[#003882] dark:text-[#00E5FF]">4K Film Lab</span>
        </h1>
        <p className="text-sm text-gray-600 dark:text-[#94A3B8] mt-2 max-w-2xl">
          Commercial brand spots, movie trailers, 3D CGI compositing breakdowns, speed ramping, and multi-track sound design.
        </p>
      </header>
      <MotionLab />
      <SectionSeparator />
    </div>
  );
}
