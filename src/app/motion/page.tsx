"use client";

import Breadcrumbs from "@/components/Breadcrumbs";
import DisciplineHero from "@/components/DisciplineHero";
import MotionLab from "@/components/MotionLab";
import SectionSeparator from "@/components/SectionSeparator";

export default function MotionPage() {
  return (
    <div className="min-h-screen pt-20 pb-16 bg-[#FAFAF7] dark:bg-[#06070A] text-[#111318] dark:text-white">
      <Breadcrumbs items={[{ label: "Motion, Video & VFX Lab" }]} backHref="/" backLabel="Home" />
      <DisciplineHero
        badge="Video Editing & Motion"
        title="Motion Graphics &"
        highlight="4K Film Lab"
        subtitle="Commercial brand spots, movie trailers, 3D CGI compositing breakdowns, speed ramping, and multi-track sound design — click any video to play it directly inside the app."
        accentColor="#EC4899"
        stats={[
          { label: "4K Showreels", value: "6+" },
          { label: "Playback", value: "In-App" },
          { label: "Pipeline", value: "Premiere / AE" },
        ]}
        promptTitle="Video Editing & VFX Prompt"
        promptText={`Act as a Senior Film Editor & Motion Director. Create a 45-second storyboard for [Brand/Topic] with beat-synced pacing cuts, 3D camera tracking callouts, LUT color-grading direction, and spatial sound design cues.`}
        ctaLabel="Watch Video Projects"
        ctaHref="#projects"
      />
      <div id="projects">
        <MotionLab />
      </div>
      <SectionSeparator />
    </div>
  );
}
