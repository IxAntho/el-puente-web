"use client";

import { useEffect } from "react";

export function ScrollReveals() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sections = document.querySelectorAll(".home [data-scroll-reveal]");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (!preference.matches && !entry.target.matches(":focus-within, :target")) {
          entry.target.setAttribute("data-scroll-revealed", "");
        }
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px 24px" });

    function clearReveals(event: MediaQueryListEvent) {
      if (event.matches) sections.forEach((element) => element.removeAttribute("data-scroll-revealed"));
    }

    sections.forEach((element) => observer.observe(element));
    preference.addEventListener("change", clearReveals);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", clearReveals);
    };
  }, []);

  return null;
}
