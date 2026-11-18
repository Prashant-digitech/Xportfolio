"use client";

import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isHidden, setIsHidden] = useState(true);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsHidden(false);
    };

    const handleMouseLeave = () => {
      setIsHidden(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const cursorAttr = target.getAttribute("data-cursor") || target.closest("[data-cursor]")?.getAttribute("data-cursor");
      if (cursorAttr) {
        setCursorLabel(cursorAttr.toUpperCase());
        setIsHovered(true);
        return;
      } else {
        setCursorLabel(null);
      }

      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.classList.contains("cursor-pointer") ||
        target.closest(".cursor-pointer")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  // Smooth trail effect
  useEffect(() => {
    let animationFrameId: number;

    const updateTrail = () => {
      setTrail((prev) => {
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        return {
          x: prev.x + dx * 0.15,
          y: prev.y + dy * 0.15,
        };
      });
      animationFrameId = requestAnimationFrame(updateTrail);
    };

    animationFrameId = requestAnimationFrame(updateTrail);
    return () => cancelAnimationFrame(animationFrameId);
  }, [position]);

  if (isHidden) return null;

  return (
    <>
      {/* Outer cursor ring */}
      <div
        className={`fixed pointer-events-none z-[9999] rounded-full border border-gold/60 transition-all duration-300 ease-out transform -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center ${
          cursorLabel
            ? "w-16 h-16 bg-black/85 border-[#00E5FF] shadow-[0_0_20px_rgba(0,229,255,0.4)]"
            : isHovered
            ? "w-12 h-12 bg-gold/10 border-gold shadow-[0_0_15px_rgba(212,160,23,0.4)]"
            : "w-6 h-6 shadow-[0_0_8px_rgba(212,160,23,0.15)]"
        }`}
        style={{
          left: `${trail.x}px`,
          top: `${trail.y}px`,
        }}
      >
        {cursorLabel && (
          <span className="text-[9px] font-mono font-black text-[#00E5FF] tracking-wider select-none animate-fade-in">
            {cursorLabel}
          </span>
        )}
      </div>
      {/* Inner cursor dot */}
      <div
        className={`fixed w-1.5 h-1.5 bg-gold pointer-events-none z-[10000] rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-200 hidden md:block ${
          cursorLabel
            ? "opacity-0"
            : isHovered ? "scale-[1.8] bg-[#00F0FF]" : ""
        }`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />
    </>
  );
}
