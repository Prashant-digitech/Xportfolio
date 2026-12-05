import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Collaboration | Prashant Sisodhiya",
  description:
    "Connect with Prashant Sisodhiya for full-time Senior Product / UI/UX Design roles, design sprint contracts, strategic advisory, or design mentorship.",
  alternates: { canonical: "https://xportfolio-sigma.vercel.app/contact" },
  openGraph: {
    title: "Contact & Collaboration | Prashant Sisodhiya",
    description:
      "Start a project conversation, copy email, or select your collaboration inquiry type.",
    url: "https://xportfolio-sigma.vercel.app/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
