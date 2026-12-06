"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Sparkles,
  ExternalLink,
  Layers,
  Calendar,
  Wrench,
  UserCheck,
  Tag,
  Download,
  Scroll,
  Grid,
  Bookmark,
  Palette,
} from "lucide-react";
import { trackEvent } from "@/utils/telemetry";
import { GalleryCategory, GalleryItem } from "@/data/gallery/types";
import { usePortfolio } from "./PortfolioContext";

interface CinematicCategoryGalleryModalProps {
  category: GalleryCategory | null;
  isOpen: boolean;
  onClose: () => void;
  initialItemIndex?: number;
  onOpenScrollableFlyer?: () => void;
}

export default function CinematicCategoryGalleryModal({
  category,
  isOpen,
  onClose,
  initialItemIndex = 0,
  onOpenScrollableFlyer,
}: CinematicCategoryGalleryModalProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(initialItemIndex);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const [showCompositionGrid, setShowCompositionGrid] = useState<boolean>(false);
  const [inspectionSurface, setInspectionSurface] = useState<"studio" | "darkroom" | "light">("studio");
  const panOriginRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const { isInShortlist, toggleShortlist } = usePortfolio();
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const filmstripRef = useRef<HTMLDivElement>(null);
  const metadataPanelRef = useRef<HTMLDivElement>(null);

  const resetZoomPan = useCallback(() => {
    setZoomLevel(1);
    setPan({ x: 0, y: 0 });
  }, []);

  // Reset metadata scroll top when switching artworks
  useEffect(() => {
    if (metadataPanelRef.current) {
      metadataPanelRef.current.scrollTop = 0;
    }
  }, [currentIndex]);

  // Sync index when initialItemIndex changes or modal opens & restore focus on close
  useEffect(() => {
    if (isOpen) {
      prevFocusRef.current = document.activeElement as HTMLElement | null;
      setCurrentIndex(Math.max(0, Math.min(initialItemIndex, (category?.items.length || 1) - 1)));
      resetZoomPan();
      setIsFullscreen(false);
      setTimeout(() => containerRef.current?.focus(), 0);
    } else if (prevFocusRef.current) {
      prevFocusRef.current.focus();
      prevFocusRef.current = null;
    }
  }, [isOpen, initialItemIndex, category, resetZoomPan]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [isOpen]);

  const items = category?.items || [];
  const currentItem: GalleryItem | undefined = items[currentIndex];

  useEffect(() => {
    if (isOpen && currentItem && category) {
      trackEvent("project_open", `${category.title}: ${currentItem.title}`);
    }
  }, [isOpen, currentItem, category]);

  const handleNext = useCallback(() => {
    if (!items.length) return;
    setCurrentIndex((prev) => (prev + 1) % items.length);
    resetZoomPan();
  }, [items.length, resetZoomPan]);

  const handlePrev = useCallback(() => {
    if (!items.length) return;
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
    resetZoomPan();
  }, [items.length, resetZoomPan]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoomLevel <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsPanning(true);
    panOriginRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPanning || zoomLevel <= 1) return;
    setPan({
      x: Math.max(-420, Math.min(420, e.clientX - panOriginRef.current.x)),
      y: Math.max(-420, Math.min(420, e.clientY - panOriginRef.current.y)),
    });
  };

  const handlePointerUp = () => {
    setIsPanning(false);
  };

  const handleWheelZoom = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaY) < 4) return;
    const delta = e.deltaY < 0 ? 0.2 : -0.2;
    setZoomLevel((prev) => {
      const next = Math.max(1, Math.min(3, Number((prev + delta).toFixed(2))));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  // Keyboard navigation & accessibility
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isFullscreen) {
          setIsFullscreen(false);
        } else {
          onClose();
        }
      } else if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key.toLowerCase() === "f") {
        setIsFullscreen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isFullscreen, onClose, handleNext, handlePrev]);

  // Auto-scroll active thumbnail inside filmstrip container ONLY (never scrolls window)
  useEffect(() => {
    if (!isOpen || !filmstripRef.current) return;
    const container = filmstripRef.current;
    const activeThumb = container.children[currentIndex] as HTMLElement | undefined;
    if (activeThumb) {
      const targetLeft = activeThumb.offsetLeft - (container.clientWidth - activeThumb.clientWidth) / 2;
      container.scrollTo({ left: targetLeft, behavior: "smooth" });
    }
  }, [isOpen, currentIndex]);

  // Mobile Swipe Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    if (isLeftSwipe) handleNext();
    if (isRightSwipe) handlePrev();
  };

  if (!isOpen || !category || !currentItem) return null;

  return (
    <AnimatePresence>
      <div
        ref={containerRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={`${category.title} Gallery — ${currentItem.title}`}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#06070A]/95 backdrop-blur-2xl text-[#F8FAFC] font-sans overflow-hidden focus:outline-none"
      >
        {/* Fullscreen High-Resolution Inspection Mode */}
        {isFullscreen ? (
          <div className="absolute inset-0 z-60 bg-black flex flex-col justify-between p-4 sm:p-6 animate-fade-in">
            {/* Fullscreen Top Chrome */}
            <div className="flex items-center justify-between z-20 bg-black/60 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10">
              <div className="flex items-center space-x-3">
                <span className="text-xs font-mono text-[#00E5FF] font-bold uppercase tracking-widest">
                  FULLSCREEN INSPECTION // {currentIndex + 1} OF {items.length}
                </span>
                <span className="text-xs text-gray-400 hidden sm:inline">•</span>
                <span className="text-xs font-semibold text-white truncate max-w-[200px] sm:max-w-md">
                  {currentItem.title}
                </span>
              </div>

              {/* Zoom & Close Controls */}
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1 bg-white/10 rounded-xl px-2 py-1">
                  <button
                    onClick={() => {
                      const next = Math.max(1, Number((zoomLevel - 0.25).toFixed(2)));
                      setZoomLevel(next);
                      if (next === 1) setPan({ x: 0, y: 0 });
                    }}
                    aria-label="Zoom out"
                    className="p-1.5 min-w-[32px] min-h-[32px] flex items-center justify-center hover:text-[#00E5FF] transition-colors cursor-pointer"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="text-[11px] font-mono font-bold px-1.5" aria-live="polite">{Math.round(zoomLevel * 100)}%</span>
                  <button
                    onClick={() => setZoomLevel((z) => Math.min(3, Number((z + 0.25).toFixed(2))))}
                    aria-label="Zoom in"
                    className="p-1.5 min-w-[32px] min-h-[32px] flex items-center justify-center hover:text-[#00E5FF] transition-colors cursor-pointer"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <button
                    onClick={resetZoomPan}
                    aria-label="Reset zoom and pan"
                    className="p-1.5 min-w-[32px] min-h-[32px] flex items-center justify-center hover:text-[#00E5FF] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  onClick={() => setIsFullscreen(false)}
                  aria-label="Exit fullscreen"
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <Minimize2 className="w-4 h-4" />
                </button>
                <button
                  onClick={onClose}
                  aria-label="Close gallery"
                  className="p-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Centered High-Res Contain Viewport with Pan & Zoom */}
            <div
              className={`flex-grow flex items-center justify-center overflow-hidden relative p-2 select-none ${
                zoomLevel > 1 ? (isPanning ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in"
              }`}
              onTouchStart={zoomLevel === 1 ? handleTouchStart : undefined}
              onTouchMove={zoomLevel === 1 ? handleTouchMove : undefined}
              onTouchEnd={zoomLevel === 1 ? handleTouchEnd : undefined}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onWheel={handleWheelZoom}
              onDoubleClick={() => {
                if (zoomLevel > 1) {
                  resetZoomPan();
                } else {
                  setZoomLevel(2);
                }
              }}
            >
              <div
                style={{
                  transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoomLevel})`,
                  transition: isPanning ? "none" : "transform 0.16s ease-out",
                }}
                className="relative max-w-full max-h-[85vh] w-auto h-auto flex items-center justify-center"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentItem.image}
                  alt={currentItem.title}
                  draggable={false}
                  className="max-h-[82vh] max-w-[92vw] w-auto h-auto object-contain rounded-lg shadow-2xl"
                />
              </div>

              {/* Prev / Next Arrows */}
              <button
                onClick={handlePrev}
                aria-label="Previous artwork"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 hover:bg-[#00E5FF] hover:text-black border border-white/20 flex items-center justify-center transition-all shadow-xl"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next artwork"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 hover:bg-[#00E5FF] hover:text-black border border-white/20 flex items-center justify-center transition-all shadow-xl"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Keyboard Hint */}
            <div className="text-center text-[11px] font-mono text-gray-500 z-20">
              Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-gray-300">ESC</kbd> to exit fullscreen • <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-gray-300">←</kbd> <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-gray-300">→</kbd> to navigate
            </div>
          </div>
        ) : (
          /* Standard Cinematic Category Studio Viewport */
          <div className="relative w-full h-full max-w-7xl mx-auto flex flex-col justify-between p-3 sm:p-6 lg:p-8">
            
            {/* ── Top Header Chrome ── */}
            <div className="flex items-center justify-between border-b border-[#2A3441] pb-4 mb-4 gap-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span
                    className="w-2 h-2 rounded-full animate-ping"
                    style={{ backgroundColor: category.accent }}
                  />
                  <span
                    className="text-[10px] sm:text-xs font-mono font-black uppercase tracking-widest"
                    style={{ color: category.accent }}
                  >
                    {category.discipline}
                  </span>
                  <span className="text-xs text-gray-500">•</span>
                  <span className="text-xs font-mono text-gray-400">
                    {category.items.length} WORKS IN COLLECTION
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black uppercase tracking-tight text-white mt-1">
                  {category.title}
                </h2>
              </div>

              {/* Action Buttons: Shortlist, Scrollable Flyer (if flyers), Fullscreen, Close */}
              <div className="flex items-center space-x-2 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleShortlist(`gal-${category.id}`)}
                  aria-pressed={isInShortlist(`gal-${category.id}`)}
                  className={`px-3 py-2 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-colors cursor-pointer ${
                    isInShortlist(`gal-${category.id}`)
                      ? "bg-[#00E5FF] text-black border-[#00E5FF]"
                      : "bg-white/5 hover:bg-white/10 border-[#2A3441] text-gray-200 hover:border-[#00E5FF]"
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">
                    {isInShortlist(`gal-${category.id}`) ? "Saved" : "Shortlist"}
                  </span>
                </button>
                {category.id === "flyers" && onOpenScrollableFlyer && (
                  <button
                    onClick={onOpenScrollableFlyer}
                    title="Switch to continuous vertical scrollable flyer format"
                    className="px-3.5 py-2 rounded-xl bg-[#D4AF37] hover:bg-[#F5BA42] text-black font-extrabold text-xs uppercase tracking-wider flex items-center space-x-1.5 shadow-md cursor-pointer transition-transform hover:scale-105"
                  >
                    <Scroll className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Vertical Scroll View</span>
                  </button>
                )}

                <button
                  onClick={() => setIsFullscreen(true)}
                  aria-label="View Fullscreen"
                  className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-[#2A3441] hover:border-[#00E5FF] text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-colors"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#00E5FF]" />
                  <span className="hidden md:inline">Inspect Fullscreen</span>
                </button>

                <button
                  onClick={onClose}
                  aria-label="Close category gallery"
                  className="h-9 w-9 rounded-xl bg-white/5 hover:bg-white/10 border border-[#2A3441] hover:border-red-400 text-gray-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* ── Main Stage: Artwork + Side Metadata Panel ── */}
            <div className="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-6 items-center min-h-0 overflow-y-auto lg:overflow-visible my-auto">
              
              {/* Left / Center Artwork Display (8 cols) with Interactive Pan/Zoom & Artifact Microscope */}
              <div
                className={`lg:col-span-8 relative flex items-center justify-center h-[52vh] sm:h-[58vh] lg:h-[62vh] rounded-3xl border border-[#2A3441] p-3 sm:p-5 overflow-hidden group shadow-2xl select-none transition-colors ${
                  inspectionSurface === "darkroom"
                    ? "bg-[#040507]"
                    : inspectionSurface === "light"
                    ? "bg-[#E2E8F0]"
                    : "bg-[#111827]/80"
                } ${
                  zoomLevel > 1 ? (isPanning ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in"
                }`}
                onTouchStart={zoomLevel === 1 ? handleTouchStart : undefined}
                onTouchMove={zoomLevel === 1 ? handleTouchMove : undefined}
                onTouchEnd={zoomLevel === 1 ? handleTouchEnd : undefined}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onWheel={handleWheelZoom}
                onDoubleClick={(e) => {
                  // Ignore rapid clicks on toolbar controls inside the stage
                  if ((e.target as HTMLElement).closest("button")) return;
                  if (zoomLevel > 1) {
                    resetZoomPan();
                  } else {
                    setZoomLevel(2);
                  }
                }}
              >
                {/* Background Ambient Glow */}
                <div
                  className="absolute inset-0 opacity-15 blur-3xl pointer-events-none transition-all duration-700"
                  style={{
                    background: `radial-gradient(circle at center, ${category.accent} 0%, transparent 70%)`,
                  }}
                />

                {/* Animated Image Presentation */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentItem.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.14, ease: "easeOut" }}
                    className="relative w-full h-full flex items-center justify-center"
                  >
                    <div
                      style={{
                        transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoomLevel})`,
                        transition: isPanning ? "none" : "transform 0.16s ease-out",
                      }}
                      className="w-full h-full flex items-center justify-center"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={currentItem.image}
                        alt={currentItem.title}
                        draggable={false}
                        className="max-h-full max-w-full object-contain rounded-xl shadow-2xl"
                      />
                    </div>
                    {showCompositionGrid && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 pointer-events-none z-10 rounded-xl overflow-hidden"
                      >
                        <div className="absolute inset-y-0 left-1/3 w-px bg-[#00E5FF]/45" />
                        <div className="absolute inset-y-0 left-2/3 w-px bg-[#00E5FF]/45" />
                        <div className="absolute inset-x-0 top-1/3 h-px bg-[#00E5FF]/45" />
                        <div className="absolute inset-x-0 top-2/3 h-px bg-[#00E5FF]/45" />
                        <div className="absolute inset-x-0 top-1/2 h-px bg-white/15 border-t border-dashed border-white/25" />
                        <div className="absolute inset-y-0 left-1/2 w-px bg-white/15 border-l border-dashed border-white/25" />
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Inline Studio Zoom Bar */}
                <div
                  onDoubleClick={(e) => e.stopPropagation()}
                  onPointerDown={(e) => e.stopPropagation()}
                  className="absolute bottom-4 left-4 flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#06070A]/90 border border-white/15 backdrop-blur-md z-10"
                >
                  <button
                    type="button"
                    onClick={() => {
                      const next = Math.max(1, Number((zoomLevel - 0.25).toFixed(2)));
                      setZoomLevel(next);
                      if (next === 1) setPan({ x: 0, y: 0 });
                    }}
                    aria-label="Zoom out artwork"
                    className="p-1 text-gray-300 hover:text-[#00E5FF] cursor-pointer"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[10px] font-mono font-bold text-white min-w-[36px] text-center">
                    {Math.round(zoomLevel * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoomLevel((z) => Math.min(3, Number((z + 0.25).toFixed(2))))}
                    aria-label="Zoom in artwork"
                    className="p-1 text-gray-300 hover:text-[#00E5FF] cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  <span className="h-3.5 w-px bg-white/15 mx-0.5" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => setShowCompositionGrid((g) => !g)}
                    aria-pressed={showCompositionGrid}
                    aria-label="Toggle Rule-of-Thirds composition grid"
                    title="Rule-of-Thirds & Center Crosshair Overlay"
                    className={`p-1 rounded transition-colors cursor-pointer ${
                      showCompositionGrid ? "text-[#00E5FF] bg-[#00E5FF]/15" : "text-gray-300 hover:text-[#00E5FF]"
                    }`}
                  >
                    <Grid className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setInspectionSurface((s) =>
                        s === "studio" ? "darkroom" : s === "darkroom" ? "light" : "studio"
                      )
                    }
                    aria-label={`Inspection mat surface: ${inspectionSurface}`}
                    title="Cycle Backdrop (Studio / Darkroom / Light Paper)"
                    className="px-1.5 py-0.5 text-[10px] font-mono text-gray-300 hover:text-[#00E5FF] uppercase cursor-pointer"
                  >
                    {inspectionSurface}
                  </button>
                  {zoomLevel > 1 && (
                    <>
                      <div className="flex items-center gap-0.5 border-l border-white/15 pl-1.5 ml-1">
                        <button
                          type="button"
                          onClick={() => setPan((p) => ({ ...p, x: Math.min(360, p.x + 60) }))}
                          aria-label="Pan artwork left"
                          className="px-1.5 py-0.5 text-[10px] font-mono text-gray-300 hover:text-[#00E5FF] cursor-pointer"
                        >
                          ←
                        </button>
                        <button
                          type="button"
                          onClick={() => setPan((p) => ({ ...p, y: Math.min(360, p.y + 60) }))}
                          aria-label="Pan artwork up"
                          className="px-1.5 py-0.5 text-[10px] font-mono text-gray-300 hover:text-[#00E5FF] cursor-pointer"
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          onClick={() => setPan((p) => ({ ...p, y: Math.max(-360, p.y - 60) }))}
                          aria-label="Pan artwork down"
                          className="px-1.5 py-0.5 text-[10px] font-mono text-gray-300 hover:text-[#00E5FF] cursor-pointer"
                        >
                          ↓
                        </button>
                        <button
                          type="button"
                          onClick={() => setPan((p) => ({ ...p, x: Math.max(-360, p.x - 60) }))}
                          aria-label="Pan artwork right"
                          className="px-1.5 py-0.5 text-[10px] font-mono text-gray-300 hover:text-[#00E5FF] cursor-pointer"
                        >
                          →
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={resetZoomPan}
                        aria-label="Reset zoom and pan"
                        className="p-1 text-[#00E5FF] hover:text-white cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>

                {/* Left / Right Nav Arrows on Artwork */}
                <button
                  onClick={handlePrev}
                  aria-label="Previous artwork in collection"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#06070A]/80 hover:bg-[#00E5FF] hover:text-black border border-white/10 flex items-center justify-center transition-all duration-200 cursor-pointer shadow-lg z-10"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next artwork in collection"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#06070A]/80 hover:bg-[#00E5FF] hover:text-black border border-white/10 flex items-center justify-center transition-all duration-200 cursor-pointer shadow-lg z-10"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Quick Fullscreen Overlay Trigger */}
                <button
                  onClick={() => setIsFullscreen(true)}
                  className="absolute bottom-4 right-4 px-3 py-1.5 rounded-lg bg-[#06070A]/85 hover:bg-[#00E5FF] hover:text-black border border-white/15 text-[11px] font-mono font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-all shadow-md opacity-90 group-hover:opacity-100"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Inspect High-Res</span>
                </button>

                {/* Counter Pill in corner */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#06070A]/80 border border-white/15 text-[11px] font-mono font-bold text-gray-300">
                  {String(currentIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </div>
              </div>

              {/* Right Side Metadata Inspector (4 cols) */}
              <div
                ref={metadataPanelRef}
                className="lg:col-span-4 flex flex-col justify-start space-y-3 bg-[#1A1F2B]/90 border border-[#2A3441] rounded-3xl p-4 sm:p-5 shadow-xl lg:max-h-[68vh] overflow-y-auto"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#2A3441] pb-3 mb-3">
                    <span className="text-[10px] font-mono font-bold text-[#00E5FF] uppercase tracking-widest">
                      CURATED SPECIFICATION
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/30">
                      {currentItem.year}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-black text-white uppercase tracking-tight mb-2">
                    {currentItem.title}
                  </h3>

                  <p className="text-xs text-[#CBD5E1] leading-relaxed mb-4">
                    {currentItem.description}
                  </p>

                  {/* Metadata Specs Grid */}
                  <div className="space-y-2.5 text-xs">
                    <div className="p-2.5 rounded-xl bg-[#111827] border border-[#2A3441]/80 flex items-start space-x-2.5">
                      <UserCheck className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">ROLE</span>
                        <span className="text-gray-200 font-semibold">{currentItem.role}</span>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#111827] border border-[#2A3441]/80 flex items-start space-x-2.5">
                      <Wrench className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">TOOLS USED</span>
                        <span className="text-gray-200 font-semibold">{currentItem.tools.join(" • ")}</span>
                      </div>
                    </div>

                    {currentItem.dimensions && (
                      <div className="p-2.5 rounded-xl bg-[#111827] border border-[#2A3441]/80 flex items-start space-x-2.5">
                        <Layers className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">FORMAT &amp; DIMENSIONS</span>
                          <span className="text-gray-200 font-semibold">{currentItem.dimensions}</span>
                        </div>
                      </div>
                    )}

                    {currentItem.specs && (
                      <div className="p-2.5 rounded-xl bg-[#111827] border border-[#2A3441]/80">
                        <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">PRODUCTION SPEC</span>
                        <span className="text-gray-300 font-mono text-[11px]">{currentItem.specs}</span>
                      </div>
                    )}

                    {/* Artifact Microscope Palette & Inspection Surface */}
                    <div className="p-2.5 rounded-xl bg-[#111827] border border-[#2A3441]/80 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                          <Palette className="w-3.5 h-3.5 text-[#00E5FF]" aria-hidden="true" />
                          DISCIPLINE &amp; SURFACE PALETTE
                        </span>
                        <span className="text-[10px] font-mono text-[#00E5FF] uppercase">
                          {category.discipline}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        {[category.accent, "#06070A", "#1A1F2B", "#F8FAFC"].map((hex) => (
                          <div key={hex} className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-black/40 border border-white/10">
                            <span
                              className="w-2.5 h-2.5 rounded-full border border-white/25"
                              style={{ backgroundColor: hex }}
                              aria-hidden="true"
                            />
                            <span className="text-[9px] font-mono text-gray-300">{hex}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-3">
                    {currentItem.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-gray-300"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>

                  {/* Related Works in Collection */}
                  {items.length > 1 && (
                    <div className="pt-4 mt-4 border-t border-[#2A3441]">
                      <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest block mb-2.5">
                        Related Artwork in {category.title}
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {items
                          .map((item, idx) => ({ item, idx }))
                          .filter((entry) => entry.idx !== currentIndex)
                          .slice(0, 3)
                          .map(({ item, idx }) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => {
                                setCurrentIndex(idx);
                                resetZoomPan();
                              }}
                              aria-label={`View related artwork: ${item.title}`}
                              className="group/rel relative aspect-square rounded-lg overflow-hidden border border-[#2A3441] hover:border-[#00E5FF] bg-[#0B0F17] cursor-pointer transition-colors"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover opacity-80 group-hover/rel:opacity-100 group-hover/rel:scale-105 transition-all"
                              />
                            </button>
                          ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Actions: Fullscreen + Download */}
                <div className="pt-2 border-t border-[#2A3441] flex items-center space-x-2">
                  <button
                    onClick={() => setIsFullscreen(true)}
                    className="flex-grow py-2.5 rounded-xl bg-[#00E5FF] hover:bg-[#00c8e0] text-[#06070A] font-extrabold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-transform hover:scale-[1.02] cursor-pointer shadow-md"
                  >
                    <Maximize2 className="w-4 h-4 stroke-[2.5]" />
                    <span>View Fullscreen</span>
                  </button>

                  <a
                    href={currentItem.image}
                    download={`${currentItem.id}.png`}
                    className="px-3 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-[#2A3441] text-gray-300 hover:text-white transition-colors"
                    title="Download Authentic High-Res Image"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* ── Bottom Filmstrip Thumbnail Bar ── */}
            <div className="mt-4 pt-3 border-t border-[#2A3441] flex flex-col sm:flex-row items-center justify-between gap-3">
              {/* Progress & Quick Label */}
              <div className="text-[11px] font-mono text-gray-400 hidden sm:block shrink-0">
                <span className="text-white font-bold">{currentIndex + 1}</span> of {items.length} • {currentItem.title}
              </div>

              {/* Scrollable Filmstrip */}
              <div
                ref={filmstripRef}
                className="flex items-center space-x-2 overflow-x-auto max-w-full pb-1 scrollbar-thin scrollbar-thumb-gray-700"
              >
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentIndex(idx);
                      setZoomLevel(1);
                    }}
                    aria-label={`Jump to artwork ${idx + 1}: ${item.title}`}
                    className={`relative w-14 h-12 sm:w-16 sm:h-14 rounded-lg overflow-hidden border-2 transition-all duration-200 shrink-0 cursor-pointer ${
                      currentIndex === idx
                        ? "border-[#00E5FF] scale-105 shadow-[0_0_12px_rgba(0,229,255,0.5)]"
                        : "border-[#2A3441] opacity-50 hover:opacity-100 hover:border-gray-400"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-0.5 right-0.5 px-1 rounded text-[8px] font-mono bg-black/80 text-white font-bold">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </button>
                ))}
              </div>

              {/* Desktop Keyboard Hints */}
              <div className="hidden lg:flex items-center space-x-1.5 text-[10px] font-mono text-gray-500 shrink-0">
                <span>Navigate:</span>
                <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-gray-300">←</kbd>
                <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-gray-300">→</kbd>
                <span className="ml-1">Exit:</span>
                <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-gray-300">ESC</kbd>
              </div>
            </div>

          </div>
        )}
      </div>
    </AnimatePresence>
  );
}
