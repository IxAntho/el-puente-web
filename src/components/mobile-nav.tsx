"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { navigation } from "../data/home";

export function MobileNav() {
  const disclosure = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  useEffect(() => {
    function dismissOutside(event: PointerEvent) {
      const menu = disclosure.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
    }

    document.addEventListener("pointerdown", dismissOutside, { passive: true });
    return () => document.removeEventListener("pointerdown", dismissOutside);
  }, []);

  function closeMenu() {
    if (disclosure.current) disclosure.current.open = false;
  }

  return (
    <details
      className="mobile-menu"
      ref={disclosure}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}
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
          <a href={`/#${id}`} data-nav-section={id} onClick={closeMenu} key={id}><span className="bridge-label">{label}</span></a>
        ))}
        <Link href="/politicas" data-nav-page onClick={closeMenu}><span className="bridge-label">Políticas comerciales</span></Link>
        <Link href="/request-product" className="button" data-nav-page onClick={closeMenu}>Cotizá un producto</Link>
      </nav>
    </details>
  );
}
