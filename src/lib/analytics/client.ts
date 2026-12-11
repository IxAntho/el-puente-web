"use client";

import { analyticsPath, normalizeEvent, type AnalyticsEvent, type AnalyticsPath, type PublicAnalyticsContext } from "./contract";

export type AnalyticsProvider = {
  view: (path: AnalyticsPath) => void;
  event: (path: AnalyticsPath, event: AnalyticsEvent, properties: Record<string, string>) => void;
};

let provider: AnalyticsProvider | undefined;
let currentPath: AnalyticsPath | undefined;
let lastView: AnalyticsPath | undefined;
const seen = new Set<string>();

export function setAnalyticsProvider(next: AnalyticsProvider | undefined) {
  provider = next;
}

function activePath() {
  const path = analyticsPath(window.location.pathname);
  if (path !== currentPath) {
    currentPath = path;
    seen.clear();
  }
  return path;
}

export function trackPage() {
  if (!provider) return;
  const path = activePath();
  if (path && path !== lastView) {
    try {
      provider.view(path);
    } catch {
      // An unavailable provider must not affect page navigation.
    }
  }
  lastView = path;
  if (path === "/politicas") trackAnalytics("policies_viewed");
}

export function trackAnalytics(name: string, input: unknown = {}, catalog?: PublicAnalyticsContext) {
  if (!provider) return;
  const path = activePath();
  const entry = normalizeEvent(name, input, catalog);
  if (!path || !entry) return;

  // A fallback click after a quoted handoff is the same conversion intent.
  const eventKey = JSON.stringify([entry.event, Object.entries(entry.properties).filter(([key]) => key !== "handoff")]);
  if (seen.has(eventKey)) return;
  seen.add(eventKey);
  try {
    provider.event(path, entry.event, entry.properties);
  } catch {
    // Tracking is never required to complete an interaction.
  }
}
