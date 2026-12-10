"use client";

import { useSyncExternalStore } from "react";
import { getCopyrightYear } from "../data/brand";

function subscribe(notify: () => void) {
  document.addEventListener("visibilitychange", notify);
  return () => document.removeEventListener("visibilitychange", notify);
}

export function CopyrightYear({ initialYear }: { initialYear: string }) {
  // Static pages show the rendered year until the browser can read the current one.
  const year = useSyncExternalStore(subscribe, getCopyrightYear, () => initialYear);
  return <time dateTime={year}>{year}</time>;
}
