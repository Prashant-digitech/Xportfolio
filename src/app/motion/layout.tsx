import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Motion Graphics, Video Editing & 4K VFX Lab | Prashant Sisodhiya",
  description:
    "Watch 4K showreels, commercial launches, movie trailers, 3D CGI compositing breakdowns, and color grading projects by Prashant Sisodhiya.",
  alternates: { canonical: "https://xportfolio-sigma.vercel.app/motion" },
  openGraph: {
    title: "Motion Graphics, Video Editing & 4K VFX Lab | Prashant Sisodhiya",
    description:
      "4K showreels, commercial brand videos, speed ramping edits, and After Effects VFX compositing.",
    url: "https://xportfolio-sigma.vercel.app/motion",
    images: [{ url: "/images/vfx_showreel_thumbnail.png" }],
  },
};

export default function MotionLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
