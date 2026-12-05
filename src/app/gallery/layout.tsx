import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Creative Work & 13 Exhibition Galleries | Prashant Sisodhiya",
  description:
    "Browse 13 curated visual design galleries: movie posters, photo manipulation, brand identity, social media campaigns, editorial magazines, flyers, and vector illustrations.",
  alternates: { canonical: "https://xportfolio-sigma.vercel.app/gallery" },
  openGraph: {
    title: "Creative Work & 13 Exhibition Galleries | Prashant Sisodhiya",
    description:
      "Curated graphic design exhibition rooms covering movie posters, matte compositing, advertising, branding, and typography.",
    url: "https://xportfolio-sigma.vercel.app/gallery",
    images: [{ url: "/images/graphics/my-work/magazine.png" }],
  },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
