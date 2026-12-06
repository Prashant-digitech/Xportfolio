"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Compass,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Bookmark,
  ArrowRight,
  LayoutGrid,
  Network,
} from "lucide-react";
import { UNIVERSE_PROJECTS, UniverseProject } from "@/utils/universeCatalog";
import { usePortfolio } from "./PortfolioContext";

interface PortfolioConstellationProps {
  previewMode?: boolean;
}

interface PositionedNode {
  project: UniverseProject;
  x: number; // 0..1000 SVG space
  y: number; // 0..560 SVG space
  color: string;
  radius: number;
}

const KIND_COLOR: Record<UniverseProject["kind"], string> = {
  ux: "#00E5FF",
  gallery: "#D4AF37",
  motion: "#3B82F6",
};

export default function PortfolioConstellation({ previewMode = false }: PortfolioConstellationProps) {
  const { isInShortlist, toggleShortlist, preferences } = usePortfolio();
  const [viewMode, setViewMode] = useState<"map" | "directory">(
    preferences.motion !== "full" ? "directory" : "map"
  );
  const [filterKind, setFilterKind] = useState<"all" | "ux" | "gallery" | "motion">("all");
  const [zoom, setZoom] = useState<number>(1);
  const [selectedId, setSelectedId] = useState<string>("ux-deepastro");

  // Curate representative nodes for previewMode or full 20+ universe constellation
  const nodes = useMemo<PositionedNode[]>(() => {
    const ux = UNIVERSE_PROJECTS.filter((p) => p.kind === "ux").slice(0, previewMode ? 6 : 12);
    const gal = UNIVERSE_PROJECTS.filter((p) => p.kind === "gallery").slice(0, previewMode ? 4 : 8);
    const mot = UNIVERSE_PROJECTS.filter((p) => p.kind === "motion").slice(0, previewMode ? 3 : 5);
    const combined = [...ux, ...gal, ...mot];

    // Deterministic golden-angle / orbital arrangement across SVG 1000x540 space
    const cx = 500;
    const cy = 270;
    return combined.map((project, idx) => {
      const ring = project.kind === "ux" ? 135 : project.kind === "motion" ? 215 : 275;
      const angle = (idx / combined.length) * Math.PI * 2 - Math.PI / 2;
      const x = Math.round(cx + Math.cos(angle) * ring * 1.45);
      const y = Math.round(cy + Math.sin(angle) * ring * 0.78);
      return {
        project,
        x: Math.max(70, Math.min(930, x)),
        y: Math.max(60, Math.min(480, y)),
        color: KIND_COLOR[project.kind],
        radius: project.kind === "ux" ? 10 : 8,
      };
    });
  }, [previewMode]);

  const filteredNodes = useMemo(
    () => (filterKind === "all" ? nodes : nodes.filter((n) => n.project.kind === filterKind)),
    [nodes, filterKind]
  );

  const selectedNode = useMemo(
    () =>
      nodes.find((n) => n.project.id === selectedId) ||
      filteredNodes[0] ||
      nodes[0],
    [nodes, filteredNodes, selectedId]
  );

  // Build authentic edges between projects that share a capability or tool
  const edges = useMemo(() => {
    const links: { from: PositionedNode; to: PositionedNode }[] = [];
    for (let i = 0; i < filteredNodes.length; i++) {
      for (let j = i + 1; j < filteredNodes.length; j++) {
        const a = filteredNodes[i];
        const b = filteredNodes[j];
        const sharedCap = a.project.capabilities.some((c) => b.project.capabilities.includes(c));
        const sharedTool = a.project.tools.some((t) => b.project.tools.includes(t));
        if ((sharedCap && sharedTool) || (a.project.id === selectedNode?.project.id && sharedCap)) {
          if (links.length < 38) links.push({ from: a, to: b });
        }
      }
    }
    return links;
  }, [filteredNodes, selectedNode]);

  return (
    <section
      id="constellation"
      aria-label="Interactive Portfolio Constellation Map"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="rounded-3xl bg-white dark:bg-[#0B0F17]/95 border border-gray-200 dark:border-[#2A3441] p-6 sm:p-8 shadow-2xl space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-gray-200 dark:border-[#2A3441] pb-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF]">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Portfolio Constellation // Connected Archive</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#111318] dark:text-white tracking-tight mt-1">
              Explore the Creative Universe
            </h2>
            <p className="text-sm text-[#4B5563] dark:text-[#94A3B8] mt-1">
              Navigate UX architectures, visual galleries, and motion reels by shared tools and creative disciplines.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Discipline Filter */}
            {(["all", "ux", "gallery", "motion"] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setFilterKind(k)}
                aria-pressed={filterKind === k}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-mono font-bold uppercase transition-colors cursor-pointer ${
                  filterKind === k
                    ? "bg-[#00E5FF] text-black"
                    : "bg-gray-100 dark:bg-[#1A1F2B] text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-[#2A3441]"
                }`}
              >
                {k === "all" ? "All Nodes" : k === "ux" ? "UX Systems" : k === "gallery" ? "Visual Galleries" : "4K Motion"}
              </button>
            ))}

            {/* View Mode Toggle */}
            <div className="flex items-center rounded-xl bg-gray-100 dark:bg-[#1A1F2B] p-1 border border-gray-200 dark:border-[#2A3441]">
              <button
                type="button"
                onClick={() => setViewMode("map")}
                aria-pressed={viewMode === "map"}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold flex items-center gap-1 cursor-pointer ${
                  viewMode === "map" ? "bg-white dark:bg-[#06070A] text-[#003882] dark:text-[#00E5FF] shadow-sm" : "text-gray-500"
                }`}
              >
                <Network className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Map</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("directory")}
                aria-pressed={viewMode === "directory"}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold flex items-center gap-1 cursor-pointer ${
                  viewMode === "directory" ? "bg-white dark:bg-[#06070A] text-[#003882] dark:text-[#00E5FF] shadow-sm" : "text-gray-500"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>List</span>
              </button>
            </div>
          </div>
        </div>

        {/* Map or Accessible Directory */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8">
            {viewMode === "map" ? (
              <div className="relative rounded-2xl bg-[#06080D] border border-[#2A3441] overflow-hidden min-h-[380px] sm:min-h-[440px] flex items-center justify-center">
                {/* Zoom Controls */}
                <div className="absolute top-3 right-3 z-20 flex items-center gap-1 bg-black/80 border border-white/15 rounded-xl p-1">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
                    aria-label="Zoom out constellation"
                    className="p-1.5 text-gray-300 hover:text-[#00E5FF] cursor-pointer"
                  >
                    <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    aria-label="Reset constellation zoom"
                    className="p-1.5 text-gray-300 hover:text-[#00E5FF] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
                    aria-label="Zoom in constellation"
                    className="p-1.5 text-gray-300 hover:text-[#00E5FF] cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                {/* Legend */}
                <div className="absolute bottom-3 left-3 z-20 flex flex-wrap gap-3 px-3 py-1.5 rounded-xl bg-black/75 border border-white/10 text-[10px] font-mono text-gray-300">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#00E5FF]" /> UX Systems
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" /> Visual Galleries
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]" /> 4K Motion
                  </span>
                </div>

                <svg
                  viewBox="0 0 1000 540"
                  role="img"
                  aria-label="Interactive portfolio constellation connecting UX systems, visual galleries, and motion reels"
                  className="w-full h-full max-h-[440px] select-none transition-transform duration-300"
                  style={{ transform: `scale(${zoom})` }}
                >
                  {/* Orbital Reference Ellipses */}
                  <ellipse cx="500" cy="270" rx="195" ry="105" fill="none" stroke="rgba(0,229,255,0.10)" strokeDasharray="4 6" />
                  <ellipse cx="500" cy="270" rx="315" ry="170" fill="none" stroke="rgba(59,130,246,0.10)" strokeDasharray="4 6" />
                  <ellipse cx="500" cy="270" rx="410" ry="220" fill="none" stroke="rgba(212,175,55,0.08)" />

                  {/* Connection Lines */}
                  {edges.map((edge, idx) => {
                    const isActive =
                      edge.from.project.id === selectedNode?.project.id ||
                      edge.to.project.id === selectedNode?.project.id;
                    return (
                      <line
                        key={`${edge.from.project.id}-${edge.to.project.id}-${idx}`}
                        x1={edge.from.x}
                        y1={edge.from.y}
                        x2={edge.to.x}
                        y2={edge.to.y}
                        stroke={isActive ? "#00E5FF" : "rgba(148,163,184,0.14)"}
                        strokeWidth={isActive ? 1.6 : 0.8}
                      />
                    );
                  })}

                  {/* Project Nodes */}
                  {filteredNodes.map((n) => {
                    const isSelected = n.project.id === selectedNode?.project.id;
                    return (
                      <g
                        key={n.project.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`Select ${n.project.title} (${n.project.discipline})`}
                        onClick={() => setSelectedId(n.project.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedId(n.project.id);
                          }
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        {isSelected && (
                          <circle cx={n.x} cy={n.y} r={n.radius + 9} fill="none" stroke={n.color} strokeWidth={1.5} opacity={0.75} />
                        )}
                        <circle
                          cx={n.x}
                          cy={n.y}
                          r={isSelected ? n.radius + 3 : n.radius}
                          fill={n.color}
                          stroke="#06070A"
                          strokeWidth={2}
                        />
                        <text
                          x={n.x}
                          y={n.y + n.radius + 14}
                          textAnchor="middle"
                          fill={isSelected ? "#FFFFFF" : "#94A3B8"}
                          fontSize="11"
                          fontWeight={isSelected ? "700" : "500"}
                          fontFamily="ui-monospace, monospace"
                        >
                          {n.project.title.split("//")[0].slice(0, 18)}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            ) : (
              /* Accessible Searchable Grid Fallback */
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[440px] overflow-y-auto pr-1">
                {filteredNodes.map(({ project, color }) => {
                  const isSelected = project.id === selectedNode?.project.id;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setSelectedId(project.id)}
                      className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#00E5FF]/10 border-[#00E5FF]"
                          : "bg-gray-50 dark:bg-[#1A1F2B] border-gray-200 dark:border-[#2A3441] hover:border-[#00E5FF]/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[10px] font-mono font-bold uppercase" style={{ color }}>
                          {project.discipline}
                        </span>
                        <span className="text-[10px] font-mono text-gray-500 dark:text-gray-400">
                          {project.badge}
                        </span>
                      </div>
                      <div className="font-bold text-sm text-[#111318] dark:text-white line-clamp-1">
                        {project.title}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Inspector Card (4 cols) */}
          {selectedNode && (
            <div className="lg:col-span-4 rounded-2xl bg-gray-50 dark:bg-[#1A1F2B]/90 border border-gray-200 dark:border-[#2A3441] p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#06070A] border border-white/10">
                  <Image
                    src={selectedNode.project.image}
                    alt={selectedNode.project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/80 border border-white/15 text-[10px] font-mono font-bold text-[#00E5FF]">
                    {selectedNode.project.proofStatus}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#003882] dark:text-[#00E5FF]">
                    {selectedNode.project.discipline} · {selectedNode.project.badge}
                  </span>
                  <h3 className="text-lg font-black text-[#111318] dark:text-white mt-0.5">
                    {selectedNode.project.title}
                  </h3>
                  <p className="text-xs text-[#4B5563] dark:text-[#94A3B8] mt-1 leading-relaxed">
                    {selectedNode.project.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {selectedNode.project.tools.slice(0, 5).map((tool) => (
                    <span
                      key={tool}
                      className="px-2 py-0.5 rounded-md bg-white dark:bg-[#0B0E14] border border-gray-200 dark:border-[#2A3441] text-[10px] font-mono text-gray-600 dark:text-gray-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-gray-200 dark:border-[#2A3441] flex items-center gap-2">
                <Link
                  href={selectedNode.project.href}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-[#00E5FF] hover:bg-[#00CCE5] text-black text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Open Artifact</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => toggleShortlist(selectedNode.project.id)}
                  aria-pressed={isInShortlist(selectedNode.project.id)}
                  aria-label={isInShortlist(selectedNode.project.id) ? "Remove from shortlist" : "Save to shortlist"}
                  className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                    isInShortlist(selectedNode.project.id)
                      ? "bg-[#00E5FF]/20 border-[#00E5FF] text-[#003882] dark:text-[#00E5FF]"
                      : "bg-white dark:bg-[#0B0E14] border-gray-200 dark:border-[#2A3441] text-gray-600 dark:text-gray-300 hover:border-[#00E5FF]"
                  }`}
                >
                  <Bookmark className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>

        {previewMode && (
          <div className="flex items-center justify-end">
            <Link
              href="/gallery#constellation"
              className="text-xs font-mono font-bold uppercase text-[#003882] dark:text-[#00E5FF] flex items-center gap-1 hover:underline"
            >
              <span>Inspect Full Portfolio Constellation</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
