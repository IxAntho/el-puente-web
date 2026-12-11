"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

const topZone = 24;
const retractDistance = 26;
const revealDistance = 14;

export function NavigationIsland({ children }: { children: ReactNode }) {
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    header.setAttribute("data-scroll-ready", "");
    const menu = header.querySelector<HTMLDetailsElement>(".mobile-menu");
    const sectionLinks = [...header.querySelectorAll<HTMLAnchorElement>("[data-nav-section]")];
    const sectionIds = new Set(sectionLinks.map(link => link.dataset.navSection));
    const sections = pathname === "/"
      ? [...document.querySelectorAll<HTMLElement>("main [id]")].filter(section => sectionIds.has(section.id))
      : [];

    for (const link of header.querySelectorAll<HTMLAnchorElement>("[data-nav-page]")) {
      if (link.pathname === pathname) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    for (const link of sectionLinks) link.removeAttribute("aria-current");

    header.removeAttribute("data-retracted");
    if (menu) menu.open = false;

    let retracted = false;
    let turnAt = Math.max(0, window.scrollY);
    let currentSection: string | undefined;
    let frame = 0;

    const syncIsland = () => {
      frame = 0;

      const scrollLimit = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, scrollLimit));
      const marker = header.offsetHeight + 40;
      const section = sections.findLast(target => target.getBoundingClientRect().top <= marker)?.id;

      // Measure from the most recent turning point so small reversals do not toggle the island.
      turnAt = retracted ? Math.max(turnAt, y) : Math.min(turnAt, y);
      const shouldRetract = y > topZone && (retracted ? turnAt - y < revealDistance : y - turnAt >= retractDistance);
      if (shouldRetract !== retracted || y <= topZone) turnAt = y;
      if (shouldRetract !== retracted) {
        retracted = shouldRetract;
        header.toggleAttribute("data-retracted", retracted);
      }

      if (section !== currentSection) {
        currentSection = section;
        for (const link of sectionLinks) {
          if (link.dataset.navSection === section) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        }
      }
    };

    function scheduleSync() {
      if (!frame) frame = window.requestAnimationFrame(syncIsland);
    }

    syncIsland();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync);
    window.addEventListener("hashchange", scheduleSync);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      window.removeEventListener("hashchange", scheduleSync);
    };
  }, [pathname]);

  return <header className="site-header" ref={headerRef}>{children}</header>;
}
