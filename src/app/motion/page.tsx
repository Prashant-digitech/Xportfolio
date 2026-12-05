"use client";

import Breadcrumbs from "@/components/Breadcrumbs";
import MotionLab from "@/components/MotionLab";
import SectionSeparator from "@/components/SectionSeparator";

export default function MotionPage() {
  return (
    <div className="min-h-screen pt-20 pb-16 bg-[#FAFAF7] dark:bg-[#06070A] text-[#111318] dark:text-white">
      <Breadcrumbs items={[{ label: "Motion, Video & VFX Lab" }]} backHref="/" backLabel="Home" />
      <MotionLab />
      <SectionSeparator />
    </div>
  );
}
