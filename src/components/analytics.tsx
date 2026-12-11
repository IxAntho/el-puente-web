"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { setAnalyticsProvider, trackAnalytics, trackPage } from "../lib/analytics/client";
import type { AnalyticsConfig } from "../lib/analytics/config";
import { createVercelAnalytics } from "../lib/analytics/vercel";

function trackAction(element: HTMLElement) {
  if (!element.dataset.analyticsEvent) return;
  try {
    const properties: unknown = JSON.parse(element.dataset.analyticsProperties ?? "{}");
    trackAnalytics(element.dataset.analyticsEvent, properties, {
      category: element.dataset.analyticsCategory,
      product: element.dataset.analyticsProduct,
    });
  } catch {
    // Ignore invalid analytics metadata without affecting the action.
  }
}

export function Analytics({ config }: { config: AnalyticsConfig }) {
  const pathname = usePathname();

  useEffect(() => {
    if (window.location.origin !== config.origin) return;
    setAnalyticsProvider(createVercelAnalytics(config));
    if (config.mode === "views") return () => setAnalyticsProvider(undefined);

    function click(event: MouseEvent) {
      if (!event.isTrusted || !(event.target instanceof Element)) return;
      const target = event.target.closest<HTMLElement>("a, summary");
      if (!target || (target.tagName === "SUMMARY" && target.parentElement?.hasAttribute("open"))) return;

      trackAction(target);
      if (target instanceof HTMLAnchorElement && target.dataset.whatsappIntent === "contact_open" && target.dataset.analyticsPlacement) {
        const context = target.dataset.whatsappContext;
        const service = context === "clientes" || context === "casillero" || context === "negocios" ? context : undefined;
        const placement = target.dataset.analyticsPlacement;
        trackAnalytics("whatsapp_opened", { service, placement, handoff: "contact" });
      }
    }

    function change(event: Event) {
      if (event.isTrusted && event.target instanceof HTMLInputElement && event.target.type === "radio" && event.target.checked) {
        trackAction(event.target);
      }
    }

    document.addEventListener("click", click, true);
    document.addEventListener("change", change, true);
    return () => {
      document.removeEventListener("click", click, true);
      document.removeEventListener("change", change, true);
      setAnalyticsProvider(undefined);
    };
  }, [config]);

  useEffect(() => {
    trackPage();
  }, [pathname, config]);

  return null;
}
