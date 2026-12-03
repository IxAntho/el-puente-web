"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { navigation } from "../data/home";

export function MobileNav() {
  const disclosure = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  function closeMenu() {
    if (disclosure.current) disclosure.current.open = false;
  }

  return (
    <details
      className="mobile-menu"
      ref={disclosure}
      onKeyDown={(event) => {
        if (event.key === "Escape" && disclosure.current?.open) {
          closeMenu();
          trigger.current?.focus();
        }
      }}
    >
      <summary ref={trigger} className="menu-trigger">
        <Menu className="menu-open-icon" size={20} aria-hidden="true" />
        <X className="menu-close-icon" size={20} aria-hidden="true" />
        Menú
      </summary>
      <nav className="menu-panel" aria-label="Menú principal">
        {navigation.map(({ label, id }) => (
          <Link href={`/#${id}`} onClick={closeMenu} key={id}>{label}</Link>
        ))}
        <Link href="/request-product" className="button" onClick={closeMenu}>Solicitá un producto</Link>
      </nav>
    </details>
  );
}
