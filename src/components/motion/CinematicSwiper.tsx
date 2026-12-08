"use client";

import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import {
  EffectCoverflow,
  EffectCards,
  Pagination,
  Autoplay,
  Keyboard,
  A11y,
} from "swiper/modules";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { usePortfolio } from "@/components/PortfolioContext";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/effect-cards";
import "swiper/css/pagination";

export interface CinematicSwiperProps<T> {
  items: T[];
  renderSlide: (item: T, index: number, isActive: boolean) => React.ReactNode;
  keyExtractor: (item: T, index: number) => string;
  variant?: "coverflow" | "cards";
  autoplay?: boolean;
  className?: string;
  onSlideChange?: (index: number) => void;
  ariaLabel?: string;
}

export default function CinematicSwiper<T>({
  items,
  renderSlide,
  keyExtractor,
  variant = "coverflow",
  autoplay = false,
  className = "",
  onSlideChange,
  ariaLabel = "Interactive project carousel",
}: CinematicSwiperProps<T>) {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const { preferences } = usePortfolio();

  const reduceMotion = Boolean(prefersReduced) || preferences.motion !== "full";
  const isCards = variant === "cards";

  if (items.length === 0) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      data-cinematic-swiper={variant}
      aria-label={ariaLabel}
      className={`relative swiper-cinematic overflow-x-clip ${className}`}
    >
      {/* Top status & custom navigation controls */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-[#003882] dark:text-[#00E5FF]">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            3D {isCards ? "Deck" : "Coverflow"} • Slide {activeIndex + 1} / {items.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            disabled={activeIndex === 0}
            aria-label="Previous slide"
            className="w-9 h-9 rounded-full border border-gray-300 dark:border-[#2A3441] bg-white/90 dark:bg-[#111827]/90 hover:border-[#00E5FF] text-[#0A0F1D] dark:text-white flex items-center justify-center transition-all cursor-pointer shadow-sm disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            disabled={activeIndex >= items.length - 1}
            aria-label="Next slide"
            className="w-9 h-9 rounded-full border border-gray-300 dark:border-[#2A3441] bg-white/90 dark:bg-[#111827]/90 hover:border-[#00E5FF] text-[#0A0F1D] dark:text-white flex items-center justify-center transition-all cursor-pointer shadow-sm disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <Swiper
        key={`${variant}-${reduceMotion ? "reduced" : "full"}-${autoplay ? "auto" : "manual"}`}
        modules={[EffectCoverflow, EffectCards, Pagination, Autoplay, Keyboard, A11y]}
        onSwiper={(sw) => {
          swiperRef.current = sw;
        }}
        onSlideChange={(sw) => {
          setActiveIndex(sw.realIndex);
          onSlideChange?.(sw.realIndex);
        }}
        initialSlide={activeIndex}
        speed={preferences.motion === "minimal" || prefersReduced ? 0 : 300}
        effect={reduceMotion ? "slide" : isCards ? "cards" : "coverflow"}
        grabCursor
        centeredSlides={reduceMotion || !isCards}
        slidesPerView={isCards && !reduceMotion ? 1 : "auto"}
        spaceBetween={isCards && !reduceMotion ? 0 : 24}
        keyboard={{ enabled: true }}
        pagination={{ clickable: true }}
        autoplay={
          autoplay && !reduceMotion
            ? { delay: 3800, disableOnInteraction: true, pauseOnMouseEnter: true }
            : false
        }
        coverflowEffect={{
          rotate: 20,
          stretch: 0,
          depth: 130,
          modifier: 1.15,
          slideShadows: false,
        }}
        cardsEffect={{
          perSlideOffset: 8,
          perSlideRotate: 3,
          rotate: true,
          slideShadows: false,
        }}
        className="!pb-12 !overflow-visible"
      >
        {items.map((item, idx) => (
          <SwiperSlide
            key={keyExtractor(item, idx)}
            className={
              isCards
                ? reduceMotion
                  ? "!w-full max-w-md"
                  : "!w-full max-w-md mx-auto"
                : "!w-[85%] sm:!w-[420px] lg:!w-[480px]"
            }
          >
            {renderSlide(item, idx, idx === activeIndex)}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
