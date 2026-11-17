import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Photoshop & Graphic Design Masterworks (68 Deliverables) | Prashant Sisodhiya",
  description:
    "Explore 68 authentic commercial client artworks, theatrical movie posters, luxury advertising campaigns, publication editorial layouts, and surreal matte paintings designed by Prashant Sisodhiya.",
  openGraph: {
    title: "Photoshop & Graphic Design Masterworks (68 Deliverables) | Prashant Sisodhiya",
    description:
      "Explore 68 authentic commercial client artworks, theatrical movie posters, luxury advertising campaigns, publication editorial layouts, and surreal matte paintings designed by Prashant Sisodhiya.",
    url: "https://xportfolio-sigma.vercel.app/photoshop",
    siteName: "Prashant Sisodhiya Portfolio",
    images: [
      {
        url: "/images/graphics/movie poster.png",
        width: 1536,
        height: 1024,
        alt: "Theatrical Movie Posters & Graphic Masterworks - Prashant Sisodhiya",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Photoshop & Graphic Design Masterworks (68 Deliverables) | Prashant Sisodhiya",
    description:
      "Explore 68 authentic commercial client artworks, theatrical movie posters, luxury advertising campaigns, and surreal matte paintings.",
    images: ["/images/graphics/movie poster.png"],
  },
};

export default function PhotoshopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
