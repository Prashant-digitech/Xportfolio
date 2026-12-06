"use client";

import { useState, useMemo } from "react";
import { Sparkles, HelpCircle, CheckCircle2, Info, Send } from "lucide-react";
import { uxProjectsList, type UXProject } from "@/data/uxProjects";

interface LivingCaseStudyProps {
  project?: UXProject;
}

interface QAItem {
  id: string;
  question: string;
  answer: string;
  groundedSource: string;
  isDocumented: boolean;
}

function buildGroundedQA(project: UXProject): QAItem[] {
  const cs = project.caseStudy;
  const badgeUp = (project.credibilityBadge || "").toUpperCase();
  const isImplemented = badgeUp.includes("IMPLEMENTED");
  const isConcept = badgeUp.includes("CONCEPT") || badgeUp.includes("PROTOTYPE") || badgeUp.includes("EXPLORATION");

  return [
    {
      id: "problem",
      question: "What problem does this product address?",
      answer: cs.problem?.statement || "Unavailable in verified project record.",
      groundedSource: "Problem Statement",
      isDocumented: Boolean(cs.problem?.statement),
    },
    {
      id: "audience",
      question: "Who is its intended audience?",
      answer: cs.research?.personas?.length
        ? cs.research.personas.map((p) => `${p.name} (${p.role}): ${p.goal}`).join(" · ")
        : "No individual persona records are documented beyond general target scope.",
      groundedSource: "Research Personas",
      isDocumented: Boolean(cs.research?.personas?.length),
    },
    {
      id: "approach",
      question: "What was the design approach?",
      answer: cs.solution?.statement || "Unavailable in verified project record.",
      groundedSource: "Design Solution",
      isDocumented: Boolean(cs.solution?.statement),
    },
    {
      id: "ia",
      question: "Why is the information structured this way?",
      answer: cs.informationArchitecture?.description
        ? `${cs.informationArchitecture.description}${cs.informationArchitecture.hierarchy?.length ? ` Layers: ${cs.informationArchitecture.hierarchy.slice(0, 3).join(" → ")}` : ""}`
        : "Detailed information-architecture notes are unavailable in this record.",
      groundedSource: "Information Architecture",
      isDocumented: Boolean(cs.informationArchitecture?.description),
    },
    {
      id: "patterns",
      question: "What interaction patterns are used?",
      answer: cs.keyFeatures?.length
        ? cs.keyFeatures.map((f) => `${f.title}: ${f.desc}`).join(" | ")
        : "Interaction pattern breakdown is unavailable for this entry.",
      groundedSource: "Key Features",
      isDocumented: Boolean(cs.keyFeatures?.length),
    },
    {
      id: "challenge",
      question: "What was the design challenge?",
      answer: cs.problem?.points?.length
        ? cs.problem.points.slice(0, 3).join(" • ")
        : cs.problem?.statement || "Unavailable in verified project record.",
      groundedSource: "Friction Points",
      isDocumented: Boolean(cs.problem?.points?.length),
    },
    {
      id: "implemented",
      question: "Which parts are implemented?",
      answer: isImplemented
        ? `Confirmed implemented production system (${project.credibilityBadge}): ${cs.deliverables.join(", ")}.`
        : "This portfolio entry showcases design architecture, visual screens, and interactive prototypes; it is not documented as a live public production deployment here.",
      groundedSource: "Implementation Status",
      isDocumented: true,
    },
    {
      id: "conceptual",
      question: "Which parts are conceptual?",
      answer: isConcept
        ? `This entry is scoped as ${project.credibilityBadge || "Design Concept"} demonstrating product architecture and interface craft: ${cs.deliverables.join(", ")}.`
        : "Core visual architecture, component tokens, and case study boards are documented artifacts; live telemetry benchmarks outside production environments remain architectural targets.",
      groundedSource: "Proof Scope Classification",
      isDocumented: true,
    },
  ];
}

export default function LivingCaseStudy({ project: fixedProject }: LivingCaseStudyProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(fixedProject?.id || uxProjectsList[0].id);
  const activeProject = fixedProject || uxProjectsList.find((p) => p.id === selectedProjectId) || uxProjectsList[0];

  const qaItems = useMemo(() => buildGroundedQA(activeProject), [activeProject]);
  const [activeQaId, setActiveQaId] = useState<string>(qaItems[0]?.id || "problem");
  const [customPrompt, setCustomPrompt] = useState("");
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const selectedQa = qaItems.find((q) => q.id === activeQaId) || qaItems[0];

  const handleAskGrounded = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = customPrompt.trim();
    if (!q) return;
    setLoadingAi(true);
    setAiResponse(null);

    const contextSummary = qaItems.map((i) => `${i.question}: ${i.answer}`).join("\n");
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Answer concisely using ONLY these verified project facts for ${activeProject.title}. If information is missing, explicitly state it is unavailable in the documented record. Facts:\n${contextSummary}\n\nQuestion: ${q}`,
          temperature: 0.1,
        }),
      });
      const data = await res.json();
      if (data.success && data.content) {
        setAiResponse(data.content);
      } else {
        setAiResponse(
          `Grounded record check (${activeProject.title}): ${selectedQa.answer} (Live AI service offline — showing verified deterministic answer.)`
        );
      }
    } catch {
      setAiResponse(
        `Offline fallback (${activeProject.title}): ${selectedQa.answer}`
      );
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <section
      aria-label={`Living Case Study Explorer for ${activeProject.title}`}
      className="rounded-3xl p-5 sm:p-7 bg-white dark:bg-[#0D1320] border border-gray-200 dark:border-[#2A3441] space-y-5 shadow-md"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-200 dark:border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            Living Case Study · Grounded Project Explorer
          </span>
          <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-[#0A0F1D] dark:text-white mt-1">
            Interrogate {activeProject.title} Documentation
          </h3>
        </div>

        {!fixedProject && (
          <select
            aria-label="Select project to query"
            value={activeProject.id}
            onChange={(e) => {
              setSelectedProjectId(e.target.value);
              setAiResponse(null);
            }}
            className="px-3 py-2 rounded-xl bg-gray-100 dark:bg-[#1A1F2B] border border-gray-200 dark:border-[#2A3441] text-xs font-mono font-bold text-[#0A0F1D] dark:text-white cursor-pointer"
          >
            {uxProjectsList.slice(0, 7).map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* 8 Guided Questions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-5 space-y-1.5" role="tablist" aria-label="Guided Project Questions">
          {qaItems.map((item) => {
            const active = item.id === activeQaId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveQaId(item.id);
                  setAiResponse(null);
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer ${
                  active
                    ? "bg-[#003882] border-[#003882] text-white dark:bg-[#00E5FF] dark:border-[#00E5FF] dark:text-[#06070A] font-bold"
                    : "bg-gray-50 dark:bg-[#111827] border-gray-200 dark:border-[#2A3441] text-[#1E293B] dark:text-[#CBD5E1] hover:border-[#00E5FF]"
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{item.question}</span>
              </button>
            );
          })}
        </div>

        {/* Grounded Answer Card */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-5 rounded-2xl bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-[#2A3441] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono uppercase">
              <span className="text-[#003882] dark:text-[#00E5FF] font-bold flex items-center gap-1">
                {selectedQa.isDocumented ? (
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Info className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
                )}
                Source: {selectedQa.groundedSource}
              </span>
              <span className="px-2 py-0.5 rounded bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300">
                {activeProject.credibilityBadge || "Case Record"}
              </span>
            </div>

            <h4 className="text-sm sm:text-base font-black text-[#0A0F1D] dark:text-white">
              {selectedQa.question}
            </h4>
            <p className="text-xs sm:text-sm text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
              {selectedQa.answer}
            </p>
          </div>

          {/* Optional Custom Question Form with Deterministic Fallback */}
          <form onSubmit={handleAskGrounded} className="flex gap-2">
            <input
              type="text"
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder={`Ask about ${activeProject.title} architecture, audience, or deliverables...`}
              aria-label={`Ask a custom question about ${activeProject.title}`}
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-[#2A3441] text-xs text-[#0A0F1D] dark:text-white focus:outline-none focus:border-[#00E5FF]"
            />
            <button
              type="submit"
              disabled={loadingAi}
              className="px-4 py-2.5 rounded-xl bg-[#003882] dark:bg-[#00E5FF] text-white dark:text-[#06070A] font-bold text-xs uppercase flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{loadingAi ? "..." : "Ask"}</span>
            </button>
          </form>

          {aiResponse && (
            <div className="p-3.5 rounded-xl bg-[#003882]/5 dark:bg-[#00E5FF]/5 border border-[#003882]/25 dark:border-[#00E5FF]/30 text-xs text-[#0A0F1D] dark:text-[#E2E8F0] leading-relaxed">
              {aiResponse}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
