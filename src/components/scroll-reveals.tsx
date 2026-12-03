"use client";

import { useEffect } from "react";

export function ScrollReveals() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window) || preference.matches) return;

    const minimumVisible = 0.15;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio < minimumVisible) continue;
        if (!preference.matches && !entry.target.matches(":focus-within")) {
          entry.target.setAttribute("data-scroll-revealed", "");
        }
        observer.unobserve(entry.target);
      }
    }, { threshold: minimumVisible });

    document.querySelectorAll("[data-scroll-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
