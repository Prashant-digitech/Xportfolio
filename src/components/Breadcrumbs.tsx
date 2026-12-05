"use client";

import Link from "next/link";
import { ChevronRight, Home, ArrowLeft } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  backHref?: string;
  backLabel?: string;
}

export default function Breadcrumbs({
  items,
  backHref = "/",
  backLabel = "Back to Home",
}: BreadcrumbsProps) {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2 flex flex-wrap items-center justify-between gap-3">
      <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-xs font-mono">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-gray-500 dark:text-gray-400 hover:text-[#003882] dark:hover:text-[#00E5FF] transition-colors font-bold uppercase tracking-wider"
        >
          <Home className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Home</span>
        </Link>

        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-gray-400 dark:text-gray-600" aria-hidden="true" />
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="text-gray-500 dark:text-gray-400 hover:text-[#003882] dark:hover:text-[#00E5FF] transition-colors font-bold uppercase tracking-wider"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className="text-[#003882] dark:text-[#00E5FF] font-extrabold uppercase tracking-wider"
                >
                  {item.label}
                </span>
              )}
            </span>
          );
        })}
      </nav>

      <Link
        href={backHref}
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-gray-200 dark:border-[#2A3441] bg-white/80 dark:bg-[#131824]/80 hover:border-[#003882] dark:hover:border-[#00E5FF] text-xs font-mono font-bold uppercase tracking-wider text-gray-700 dark:text-gray-200 hover:text-[#003882] dark:hover:text-[#00E5FF] transition-all shadow-sm"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{backLabel}</span>
      </Link>
    </div>
  );
}
