"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef } from "react";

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
          const fragment = new URLSearchParams({ producto: input.current?.value.trim() ?? "" });
          // Fragments stay in the browser and keep product details out of HTTP requests.
          router.push(`${quotePath}?source=home#${fragment}`, { scroll: false });
        }}
      >
        <div className="search-field">
          <Search size={20} aria-hidden="true" />
          <label className="sr-only" htmlFor="quick-query">Enlace o nombre del producto</label>
          <input ref={input} id="quick-query" required pattern={".*\\S.*"} maxLength={1000} aria-describedby="quick-help" placeholder="Ej. Tenis blancos talla 38" />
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
