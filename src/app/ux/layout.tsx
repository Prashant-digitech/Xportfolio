import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UI/UX Case Studies & Design Systems | Prashant Sisodhiya",
  description:
    "Explore end-to-end UI/UX case studies including DeepAstro AI, TradeX Pro Financial Terminal, SecureX Zero-Trust Security, FutureMind Career OS, and Veronixx Retail POS.",
  alternates: { canonical: "https://xportfolio-sigma.vercel.app/ux" },
  openGraph: {
    title: "UI/UX Case Studies & Design Systems | Prashant Sisodhiya",
    description:
      "End-to-end product design case studies covering user research, information architecture, interactive Before/After UI sliders, and tokenized Figma systems.",
    url: "https://xportfolio-sigma.vercel.app/ux",
    images: [{ url: "/images/ux/projects/TradeX.png" }],
  },
};

export default function UXLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
