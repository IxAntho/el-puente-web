"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import { stageQuoteProduct } from "../lib/quotes/prefill";
import { quoteFieldLimits } from "../lib/quotes/shared";

export function QuickRequestForm({ quotePath }: { quotePath: string }) {
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();

  return (
    <>
      <form
        action={quotePath}
        className="quick-form"
        onSubmit={(event) => {
          event.preventDefault();
          stageQuoteProduct(input.current?.value.trim() ?? "");
          router.push(`${quotePath}?source=home`, { scroll: false });
        }}
      >
        <div className="search-field">
          <Search size={20} aria-hidden="true" />
          <label className="sr-only" htmlFor="quick-query">Enlace o nombre del producto</label>
          <input ref={input} id="quick-query" required pattern={".*\\S.*"} maxLength={quoteFieldLimits.description} aria-describedby="quick-help" placeholder="Ej. Tenis blancos talla 38" autoComplete="off" />
        </div>
        <button className="button" type="submit">Continuá tu solicitud</button>
      </form>
      <noscript>
        <style>{".quick-form { display: none; } #quick-help { display: none; }"}</style>
        <a className="button" href={quotePath}>Continuá tu solicitud</a>
      </noscript>
    </>
  );
}
