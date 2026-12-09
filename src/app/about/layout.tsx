import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About, Career Timeline & Verified Credentials | Prashant Sisodhiya",
  description:
    "Background, career timeline, 8-discipline interactive skill map, academic MTech Silver Medal, and verified industry certifications of Prashant Sisodhiya.",
  alternates: { canonical: "https://xportfolio-sigma.vercel.app/about" },
  openGraph: {
    title: "About, Career Timeline & Verified Credentials | Prashant Sisodhiya",
    description:
      "Explore Prashant Sisodhiya's multidisciplinary journey, 2,000+ student teaching impact, skill constellation, and credentials.",
    url: "https://xportfolio-sigma.vercel.app/about",
    images: [{ url: "/images/profile/pic.png" }],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
