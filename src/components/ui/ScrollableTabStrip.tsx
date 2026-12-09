"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ScrollableTabStripProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  ariaLabel?: string;
}

export default function ScrollableTabStrip({
  children,
  className = "",
  innerClassName = "",
  ariaLabel,
}: ScrollableTabStripProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(maxScroll > 4 && el.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    const el = scrollerRef.current;
    if (!el) return;

    const ro = new ResizeObserver(updateScrollState);
    ro.observe(el);
    window.addEventListener("resize", updateScrollState);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState, children]);

  const scrollByAmount = (delta: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el) return;
    if (el.scrollWidth <= el.clientWidth) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      el.scrollLeft += e.deltaY;
    }
  };

  return (
    <div className={`relative flex items-center min-w-0 w-full ${className}`} aria-label={ariaLabel}>
      {canScrollLeft && (
        <button
          type="button"
          onClick={() => scrollByAmount(-200)}
          aria-label="Scroll items left"
          className="shrink-0 mr-1.5 w-8 h-8 rounded-full bg-white/95 dark:bg-[#111827]/95 border border-gray-200 dark:border-[#2A3441] shadow-md flex items-center justify-center text-[#0A0F1D] dark:text-[#00E5FF] hover:border-[#00E5FF] transition-colors cursor-pointer z-10"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      )}

      <div
        ref={scrollerRef}
        onScroll={updateScrollState}
        onWheel={handleWheel}
        className={`flex-1 min-w-0 flex items-center gap-2 overflow-x-auto touch-pan-x overscroll-x-contain thin-x-scrollbar ${innerClassName}`}
      >
        {children}
      </div>

      {canScrollRight && (
        <button
          type="button"
          onClick={() => scrollByAmount(200)}
          aria-label="Scroll items right"
          className="shrink-0 ml-1.5 w-8 h-8 rounded-full bg-white/95 dark:bg-[#111827]/95 border border-gray-200 dark:border-[#2A3441] shadow-md flex items-center justify-center text-[#0A0F1D] dark:text-[#00E5FF] hover:border-[#00E5FF] transition-colors cursor-pointer z-10"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
