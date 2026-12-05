"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackEvent, updateWebVitals, getTelemetryConsent } from "@/utils/telemetry";

export default function TelemetryTracker() {
  const pathname = usePathname();

  // Track route page views without collecting any PII
  useEffect(() => {
    if (!getTelemetryConsent()) return;
    trackEvent("page_view", `Viewed ${pathname}`, pathname);
  }, [pathname]);

  // Observe real browser Core Web Vitals (LCP, CLS, INP)
  useEffect(() => {
    if (typeof window === "undefined" || typeof PerformanceObserver === "undefined") return;
    if (!getTelemetryConsent()) return;

    const observers: PerformanceObserver[] = [];

    try {
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last) {
          updateWebVitals({ lcpMs: Math.round(last.startTime) });
        }
      });
      lcpObserver.observe({ type: "largest-contentful-paint", buffered: true });
      observers.push(lcpObserver);
    } catch {
      // Unsupported entry type fallback
    }

    try {
      let clsTotal = 0;
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as Array<PerformanceEntry & { value?: number; hadRecentInput?: boolean }>) {
          if (!entry.hadRecentInput && typeof entry.value === "number") {
            clsTotal += entry.value;
          }
        }
        updateWebVitals({ cls: Number(clsTotal.toFixed(4)) });
      });
      clsObserver.observe({ type: "layout-shift", buffered: true });
      observers.push(clsObserver);
    } catch {
      // Unsupported entry type fallback
    }

    try {
      // Only measure real discrete user interactions per Core Web Vitals INP spec (interactionId > 0)
      let maxInp = 0;
      const inpObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as Array<PerformanceEntry & { duration?: number; interactionId?: number }>) {
          if (entry.interactionId && entry.interactionId > 0 && typeof entry.duration === "number") {
            if (entry.duration > maxInp) {
              maxInp = Math.round(entry.duration);
            }
          }
        }
        if (maxInp > 0) {
          updateWebVitals({ inpMs: maxInp });
        }
      });
      inpObserver.observe({ type: "event", durationThreshold: 40, buffered: true } as PerformanceObserverInit);
      observers.push(inpObserver);
    } catch {
      // Unsupported entry type fallback
    }

    return () => {
      observers.forEach((obs) => {
        try {
          obs.disconnect();
        } catch {
          // Ignore
        }
      });
    };
  }, []);

  return null;
}
