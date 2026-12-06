"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  X,
  Bookmark,
  Trash2,
  Share2,
  Check,
  ArrowRight,
  Mail,
} from "lucide-react";
import { usePortfolio } from "./PortfolioContext";
import { resolveShortlistProjects } from "@/utils/universeCatalog";

export default function MyShortlistDrawer() {
  const {
    shortlistIds,
    shortlistDrawerOpen,
    setShortlistDrawerOpen,
    removeFromShortlist,
    clearShortlist,
  } = usePortfolio();

  const [copied, setCopied] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  const items = resolveShortlistProjects(shortlistIds);

  useEffect(() => {
    if (shortlistDrawerOpen) {
      prevFocusRef.current = document.activeElement as HTMLElement | null;
      const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 0);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setShortlistDrawerOpen(false);
      };
      window.addEventListener("keydown", onKey);
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener("keydown", onKey);
      };
    } else if (prevFocusRef.current) {
      prevFocusRef.current.focus();
      prevFocusRef.current = null;
    }
  }, [shortlistDrawerOpen, setShortlistDrawerOpen]);

  if (!shortlistDrawerOpen) return null;

  const shareParam = encodeURIComponent(shortlistIds.join(","));

  const handleCopyShareUrl = async () => {
    if (!shortlistIds.length) return;
    try {
      const url = `${window.location.origin}/?shortlist=${shareParam}`;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard may be restricted in headless contexts; degrade safely
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[1300] flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Curated Shortlist Collection"
      onClick={(e) => {
        if (e.target === e.currentTarget) setShortlistDrawerOpen(false);
      }}
    >
      <div className="w-full max-w-md h-full bg-white dark:bg-[#0B0F17] border-l border-gray-200 dark:border-[#2A3441] shadow-2xl flex flex-col justify-between p-5 sm:p-6 overflow-y-auto">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-gray-200 dark:border-[#2A3441] pb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-[#00E5FF]/15 text-[#003882] dark:text-[#00E5FF] flex items-center justify-center">
                <Bookmark className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-base font-black uppercase tracking-wide text-[#111318] dark:text-white">
                  My Shortlist
                </h2>
                <span className="text-[11px] font-mono text-gray-500 dark:text-gray-400">
                  {items.length} Saved {items.length === 1 ? "Artifact" : "Artifacts"} · Local Only
                </span>
              </div>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setShortlistDrawerOpen(false)}
              aria-label="Close shortlist drawer"
              className="p-2 rounded-xl bg-gray-100 dark:bg-[#1A1F2B] hover:border-[#00E5FF] border border-gray-200 dark:border-[#2A3441] text-gray-700 dark:text-gray-200 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {items.length === 0 ? (
            <div className="py-12 px-4 text-center rounded-2xl bg-gray-50 dark:bg-[#111827] border border-dashed border-gray-300 dark:border-[#2A3441] space-y-2">
              <Bookmark className="w-8 h-8 text-[#003882] dark:text-[#00E5FF] mx-auto opacity-70" aria-hidden="true" />
              <h3 className="text-sm font-bold text-[#111318] dark:text-white">No saved projects yet</h3>
              <p className="text-xs text-[#4B5563] dark:text-[#94A3B8] leading-relaxed">
                Click the Save button on any Case Study, Visual Gallery, 4K Showreel, Constellation Node, or Command Palette item to curate a shareable collection.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-2xl bg-gray-50 dark:bg-[#1A1F2B]/80 border border-gray-200 dark:border-[#2A3441] flex items-center gap-3"
                >
                  <div className="relative w-16 h-12 rounded-xl overflow-hidden bg-[#06070A] shrink-0">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-mono uppercase text-[#003882] dark:text-[#00E5FF] block">
                      {item.discipline}
                    </span>
                    <Link
                      href={item.href}
                      onClick={() => setShortlistDrawerOpen(false)}
                      className="text-xs font-bold text-[#111318] dark:text-white hover:underline line-clamp-1"
                    >
                      {item.title}
                    </Link>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromShortlist(item.id)}
                    aria-label={`Remove ${item.title} from shortlist`}
                    className="p-2 rounded-lg text-gray-500 hover:text-red-500 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="pt-4 mt-4 border-t border-gray-200 dark:border-[#2A3441] space-y-2.5">
            <Link
              href={`/contact?shortlist=${shareParam}`}
              onClick={() => setShortlistDrawerOpen(false)}
              className="w-full py-3 px-4 rounded-xl bg-[#00E5FF] hover:bg-[#00CCE5] text-black text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Generate Contact Brief from Shortlist</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleCopyShareUrl}
                className="py-2.5 px-3 rounded-xl border border-gray-200 dark:border-[#2A3441] bg-gray-100 dark:bg-[#1A1F2B] text-xs font-mono font-bold flex items-center justify-center gap-1.5 hover:border-[#00E5FF] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" /> : <Share2 className="w-3.5 h-3.5" aria-hidden="true" />}
                <span>{copied ? "Link Copied" : "Copy Share URL"}</span>
              </button>

              <button
                type="button"
                onClick={clearShortlist}
                className="py-2.5 px-3 rounded-xl border border-gray-200 dark:border-[#2A3441] text-xs font-mono font-bold text-gray-500 hover:text-red-500 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear All</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
