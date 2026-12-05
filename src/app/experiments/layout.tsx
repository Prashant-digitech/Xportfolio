import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Experiments, Client Websites & Executive Deck | Prashant Sisodhiya",
  description:
    "Explore AI UI experiments, production client websites (VS Veronixx), 26-slide Canva executive presentation deck, and 2020–2026 design evolution.",
  alternates: { canonical: "https://xportfolio-sigma.vercel.app/experiments" },
  openGraph: {
    title: "AI Experiments, Client Websites & Executive Deck | Prashant Sisodhiya",
    description:
      "Production client websites, interactive AI prompt lab, and multi-year design evolution.",
    url: "https://xportfolio-sigma.vercel.app/experiments",
    images: [{ url: "/images/clients/veronixx/veronixx.png" }],
  },
};

export default function ExperimentsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
