"use client";

export type TelemetryEventType =
  | "page_view"
  | "nav_click"
  | "project_open"
  | "gallery_filter"
  | "contact_cta"
  | "resume_download"
  | "finder_select"
  | "process_stage"
  | "voice_assistant_query";

export interface TelemetryEventRecord {
  id: string;
  type: TelemetryEventType;
  label: string;
  route: string;
  timestamp: number;
}

export interface CoreWebVitalsSnapshot {
  lcpMs: number | null;
  inpMs: number | null;
  cls: number | null;
}

export interface TelemetrySummary {
  consentGranted: boolean;
  doNotTrackRespected: boolean;
  pageViews: number;
  navInteractions: number;
  projectOpens: number;
  galleryFilters: number;
  contactClicks: number;
  resumeDownloads: number;
  vitals: CoreWebVitalsSnapshot;
  recentEvents: TelemetryEventRecord[];
}

const STORAGE_KEY_CONSENT = "xportfolio_telemetry_consent";
const STORAGE_KEY_DATA = "xportfolio_telemetry_data";

// In-memory cache avoids synchronous localStorage JSON.parse/stringify blocking click frames (protects INP <= 200ms)
let memoryCache: TelemetrySummary | null = null;
let pendingFlush = false;

function isDntEnabled(): boolean {
  if (typeof navigator === "undefined") return false;
  return navigator.doNotTrack === "1" || (window as unknown as { doNotTrack?: string }).doNotTrack === "1";
}

export function getTelemetryConsent(): boolean {
  if (typeof window === "undefined") return false;
  if (isDntEnabled()) return false;
  const saved = localStorage.getItem(STORAGE_KEY_CONSENT);
  return saved !== "false";
}

export function setTelemetryConsent(enabled: boolean): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY_CONSENT, String(enabled));
  if (memoryCache) {
    memoryCache.consentGranted = getTelemetryConsent();
  }
}

function readRawSummary(): TelemetrySummary {
  if (memoryCache) {
    memoryCache.consentGranted = getTelemetryConsent();
    memoryCache.doNotTrackRespected = isDntEnabled();
    return memoryCache;
  }

  const defaultSummary: TelemetrySummary = {
    consentGranted: getTelemetryConsent(),
    doNotTrackRespected: isDntEnabled(),
    pageViews: 0,
    navInteractions: 0,
    projectOpens: 0,
    galleryFilters: 0,
    contactClicks: 0,
    resumeDownloads: 0,
    vitals: { lcpMs: null, inpMs: null, cls: null },
    recentEvents: [],
  };

  if (typeof window === "undefined") return defaultSummary;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_DATA);
    if (!raw) {
      memoryCache = defaultSummary;
      return defaultSummary;
    }
    const parsed = JSON.parse(raw) as Partial<TelemetrySummary>;
    memoryCache = {
      ...defaultSummary,
      ...parsed,
      consentGranted: getTelemetryConsent(),
      doNotTrackRespected: isDntEnabled(),
      vitals: { ...defaultSummary.vitals, ...(parsed.vitals || {}) },
      recentEvents: Array.isArray(parsed.recentEvents) ? parsed.recentEvents : [],
    };
    return memoryCache;
  } catch {
    memoryCache = defaultSummary;
    return defaultSummary;
  }
}

function scheduleWrite(): void {
  if (typeof window === "undefined" || pendingFlush) return;
  pendingFlush = true;

  const commit = () => {
    pendingFlush = false;
    if (!memoryCache) return;
    try {
      localStorage.setItem(STORAGE_KEY_DATA, JSON.stringify(memoryCache));
      window.dispatchEvent(new CustomEvent("xportfolio-telemetry-update"));
    } catch {
      // Ignore quota errors gracefully
    }
  };

  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(commit, { timeout: 600 });
  } else {
    setTimeout(commit, 0);
  }
}

export function getTelemetrySummary(): TelemetrySummary {
  return readRawSummary();
}

export function clearTelemetryData(): void {
  if (typeof window === "undefined") return;
  memoryCache = null;
  localStorage.removeItem(STORAGE_KEY_DATA);
  window.dispatchEvent(new CustomEvent("xportfolio-telemetry-update"));
}

export function trackEvent(type: TelemetryEventType, label: string, route?: string): void {
  if (typeof window === "undefined") return;
  if (!getTelemetryConsent()) return;

  const current = readRawSummary();
  const activeRoute = route || window.location.pathname;

  if (type === "page_view") current.pageViews += 1;
  else if (type === "nav_click") current.navInteractions += 1;
  else if (type === "project_open" || type === "process_stage") current.projectOpens += 1;
  else if (type === "gallery_filter" || type === "finder_select") current.galleryFilters += 1;
  else if (type === "contact_cta") current.contactClicks += 1;
  else if (type === "resume_download") current.resumeDownloads += 1;

  const nextEvent: TelemetryEventRecord = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    type,
    label: label.slice(0, 80),
    route: activeRoute,
    timestamp: Date.now(),
  };

  current.recentEvents = [nextEvent, ...current.recentEvents].slice(0, 15);
  scheduleWrite();
}

export function updateWebVitals(partial: Partial<CoreWebVitalsSnapshot>): void {
  if (typeof window === "undefined") return;
  if (!getTelemetryConsent()) return;

  const current = readRawSummary();
  current.vitals = {
    lcpMs: partial.lcpMs !== undefined ? partial.lcpMs : current.vitals.lcpMs,
    inpMs: partial.inpMs !== undefined ? partial.inpMs : current.vitals.inpMs,
    cls: partial.cls !== undefined ? partial.cls : current.vitals.cls,
  };
  scheduleWrite();
}
