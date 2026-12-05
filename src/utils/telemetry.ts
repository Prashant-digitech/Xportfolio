"use client";

export type TelemetryEventType =
  | "page_view"
  | "nav_click"
  | "project_open"
  | "gallery_filter"
  | "contact_cta"
  | "resume_download"
  | "finder_select"
  | "process_stage";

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

function isDntEnabled(): boolean {
  if (typeof navigator === "undefined") return false;
  return navigator.doNotTrack === "1" || (window as unknown as { doNotTrack?: string }).doNotTrack === "1";
}

export function getTelemetryConsent(): boolean {
  if (typeof window === "undefined") return false;
  if (isDntEnabled()) return false;
  const saved = localStorage.getItem(STORAGE_KEY_CONSENT);
  // Respect privacy: enabled only if visitor has not opted out and DNT is off
  return saved !== "false";
}

export function setTelemetryConsent(enabled: boolean): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY_CONSENT, String(enabled));
}

function readRawSummary(): TelemetrySummary {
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
    if (!raw) return defaultSummary;
    const parsed = JSON.parse(raw) as Partial<TelemetrySummary>;
    return {
      ...defaultSummary,
      ...parsed,
      consentGranted: getTelemetryConsent(),
      doNotTrackRespected: isDntEnabled(),
      vitals: { ...defaultSummary.vitals, ...(parsed.vitals || {}) },
      recentEvents: Array.isArray(parsed.recentEvents) ? parsed.recentEvents : [],
    };
  } catch {
    return defaultSummary;
  }
}

function writeRawSummary(summary: TelemetrySummary): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY_DATA, JSON.stringify(summary));
    window.dispatchEvent(new CustomEvent("xportfolio-telemetry-update"));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function getTelemetrySummary(): TelemetrySummary {
  return readRawSummary();
}

export function clearTelemetryData(): void {
  if (typeof window === "undefined") return;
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
  writeRawSummary(current);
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
  writeRawSummary(current);
}
