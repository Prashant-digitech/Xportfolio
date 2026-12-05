import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recruiter Hiring Cockpit & Dossier | Prashant Sisodhiya",
  description:
    "Fast-track recruiter evaluation dossier for Prashant Sisodhiya: flagship UX case studies, verified MTech & Google UX credentials, interactive skill-matching tool, and official CV download.",
  openGraph: {
    title: "Recruiter Hiring Cockpit | Prashant Sisodhiya",
    description:
      "Inspect flagship UX case studies, career timeline, verified credentials, and downloadable PDF resume.",
  },
};

export default function RecruiterRouteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
