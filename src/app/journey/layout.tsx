import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Journey — Illustrated Career Autobiography | Prashant Sisodhiya",
  description:
    "Every Chapter Shaped the Craft. Explore the 6-chapter illustrated career autobiography, academic honors, industry experience, 2,000+ mentored students, and verified credentials of Prashant Sisodhiya.",
  alternates: { canonical: "https://xportfolio-sigma.vercel.app/journey" },
  openGraph: {
    title: "My Journey — Illustrated Career Autobiography | Prashant Sisodhiya",
    description:
      "A 6-chapter illustrated journey through engineering, teaching, mentoring, UI/UX design, motion craft, and creative technology.",
    url: "https://xportfolio-sigma.vercel.app/journey",
    images: [{ url: "/illustrations/journey/journey-hero.svg" }],
  },
};

export default function JourneyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
