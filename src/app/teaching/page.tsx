"use client";

import Breadcrumbs from "@/components/Breadcrumbs";
import DisciplineHero from "@/components/DisciplineHero";
import JourneyTeachingSection from "@/components/journey/JourneyTeachingSection";
import SectionSeparator from "@/components/SectionSeparator";

export default function TeachingPage() {
  return (
    <div className="min-h-screen pt-20 pb-16 bg-[#FAFAF7] dark:bg-[#06070A] text-[#111318] dark:text-white">
      <Breadcrumbs items={[{ label: "Teaching & Mentorship" }]} backHref="/" backLabel="Home" />
      <DisciplineHero
        badge="Teaching & Mentorship"
        title="Design Education &"
        highlight="Mentorship"
        subtitle="Structured curriculum design, hands-on UI/UX & motion workshops, portfolio critiques, and 1-on-1 mentorship — focused exclusively on teaching and student outcomes."
        accentColor="#10B981"
        stats={[
          { label: "Workshops", value: "25+" },
          { label: "Students Mentored", value: "2,000+" },
          { label: "Focus", value: "UI/UX & Motion" },
        ]}
        promptTitle="Teaching & Curriculum Prompt"
        promptText={`Act as a Design Educator & Curriculum Architect. Structure a 4-week hands-on workshop for [Topic: UI/UX / Motion / Graphics] with weekly learning objectives, practical studio assignments, and rubric criteria.`}
        ctaLabel="Explore Teaching Work"
        ctaHref="#projects"
      />
      <div id="projects" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <JourneyTeachingSection />
      </div>
      <SectionSeparator />
    </div>
  );
}
