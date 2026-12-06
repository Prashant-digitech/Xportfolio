"use client";

import { useState, useMemo } from "react";
import { Award, ExternalLink, Eye, ChevronDown, ChevronUp, ShieldCheck } from "lucide-react";
import {
  JOURNEY_RECORDS,
  type CredentialFilterGroup,
  type JourneyTimelineRecord,
} from "@/data/journey/journeyData";

interface JourneyCredentialArchiveProps {
  onPreviewRecord: (record: JourneyTimelineRecord) => void;
}

const FILTER_TABS: CredentialFilterGroup[] = [
  "All",
  "Academic",
  "Design",
  "Technology",
  "Professional",
  "Other",
];

export default function JourneyCredentialArchive({
  onPreviewRecord,
}: JourneyCredentialArchiveProps) {
  const [activeFilter, setActiveFilter] = useState<CredentialFilterGroup>("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const credentials = useMemo(
    () =>
      JOURNEY_RECORDS.filter((r) => Boolean(r.filterGroup)).sort(
        (a, b) => a.displayOrder - b.displayOrder
      ),
    []
  );

  const filtered = useMemo(
    () =>
      activeFilter === "All"
        ? credentials
        : credentials.filter((c) => c.filterGroup === activeFilter),
    [credentials, activeFilter]
  );

  return (
    <section
      id="journey-credentials"
      aria-labelledby="journey-credentials-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-gray-200 dark:border-[#2A3441] space-y-8"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF] inline-flex items-center gap-1.5">
            <Award className="w-4 h-4" aria-hidden="true" />
            <span>Certification Archive · {credentials.length} Verified Files</span>
          </span>
          <h2
            id="journey-credentials-heading"
            className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-[#F8FAFC]"
          >
            Credentials &amp; Verified Certifications
          </h2>
          <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#94A3B8]">
            Filter across Academic, Design, Technology, and Professional credentials. Every item links only to real certificate files and verifiable IDs on record.
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div
          role="group"
          aria-label="Filter certification records by discipline"
          className="flex flex-wrap gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(tab)}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl border text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  active
                    ? "bg-[#003882] border-[#003882] text-white dark:bg-[#00E5FF] dark:border-[#00E5FF] dark:text-[#06070A] shadow-sm"
                    : "bg-white dark:bg-[#111827] border-gray-200 dark:border-[#2A3441] text-[#1E293B] dark:text-[#94A3B8] hover:border-[#00E5FF]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filterable Credential Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((cred) => {
          const isExpanded = expandedId === cred.id;
          const dateDisplay =
            cred.issueDate ||
            cred.completionDate ||
            (cred.startDate && cred.endDate ? `${cred.startDate} – ${cred.endDate}` : "On Record");

          return (
            <article
              key={cred.id}
              className="group rounded-2xl p-5 bg-white dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] hover:border-[#003882] dark:hover:border-[#00E5FF]/70 transition-all flex flex-col justify-between gap-4 shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-[#003882]/10 dark:bg-[#00E5FF]/10 text-[#003882] dark:text-[#00E5FF] border border-[#003882]/25 dark:border-[#00E5FF]/30">
                    {cred.filterGroup}
                  </span>
                  <span className="text-[11px] font-mono text-[#4B5563] dark:text-[#94A3B8]">
                    {dateDisplay}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-black text-[#0A0F1D] dark:text-[#F8FAFC] leading-snug group-hover:text-[#003882] dark:group-hover:text-[#00E5FF] transition-colors">
                  {cred.title}
                </h3>

                <p className="text-xs font-semibold text-[#1E293B] dark:text-[#CBD5E1]">
                  {cred.institution}
                </p>

                {cred.credentialId && (
                  <p className="text-[11px] font-mono text-[#4B5563] dark:text-[#94A3B8] break-all">
                    ID: {cred.credentialId}
                  </p>
                )}

                {isExpanded && (
                  <div className="pt-2 border-t border-gray-200 dark:border-[#2A3441] space-y-2 text-xs text-[#374151] dark:text-[#94A3B8]">
                    <p className="leading-relaxed">{cred.description}</p>
                    <p className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Source: {cred.evidenceSource}</span>
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-gray-200 dark:border-[#2A3441] flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : cred.id)}
                  aria-expanded={isExpanded}
                  className="min-h-[36px] px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-bold text-[#4B5563] dark:text-[#94A3B8] hover:text-[#0A0F1D] dark:hover:text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{isExpanded ? "Less" : "Details"}</span>
                  {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>

                <div className="flex items-center gap-2">
                  {cred.verificationUrl && (
                    <a
                      href={cred.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[36px] px-2.5 py-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[11px] font-mono font-bold inline-flex items-center gap-1 hover:bg-emerald-500 hover:text-black transition-colors"
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}

                  {(cred.image || cred.pdfUrl) && (
                    <button
                      type="button"
                      onClick={() => onPreviewRecord(cred)}
                      className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#003882]/10 dark:bg-[#00E5FF]/15 border border-[#003882]/30 dark:border-[#00E5FF]/40 text-[#003882] dark:text-[#00E5FF] text-[11px] font-mono font-bold inline-flex items-center gap-1.5 hover:bg-[#003882] hover:text-white dark:hover:bg-[#00E5FF] dark:hover:text-[#06070A] cursor-pointer transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Preview</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
