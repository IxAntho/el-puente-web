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
        <span className="menu-icon" aria-hidden="true">
          <Menu className="menu-open-icon" size={20} />
          <X className="menu-close-icon" size={20} />
        </span>
        Menú
      </summary>
      <nav className="menu-panel" aria-label="Menú principal">
        {navigation.map(({ label, id }) => (
          <Link href={`/#${id}`} onClick={closeMenu} key={id}><span className="bridge-label">{label}</span></Link>
        ))}
        <Link href="/politicas" onClick={closeMenu}><span className="bridge-label">Políticas comerciales</span></Link>
        <Link href="/request-product" className="button" onClick={closeMenu}>Cotizá un producto</Link>
      </nav>
    </details>
  );
}
