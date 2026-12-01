"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  { label: "Inicio", href: "/" },
  { label: "Experiencia", href: "/#como-funciona" },
  { label: "Participar", href: "/participar" },
  { label: "Organizar", href: "/organizar" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="mainframe-nav-inner">
        <Link href="/" className="mainframe-brand" aria-label="Noche de Magia — Inicio" onClick={() => setOpen(false)}>
          <span>Noche de Magia<sup>®</sup></span>
          <span className="mainframe-brand-star" aria-hidden="true">✳︎</span>
        </Link>

        <nav className="mainframe-desktop-links" aria-label="Navegación principal">
          {links.map(({ href, label }, index) => (
            <span key={href}>
              <Link href={href}>{label}</Link>{index < links.length - 1 ? <span aria-hidden="true">, </span> : null}
            </span>
          ))}
        </nav>

        <Link href="/organizar" className="mainframe-contact">Crear celebración</Link>

        <button
          className={"mainframe-hamburger" + (open ? " mainframe-hamburger-open" : "")}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="mainframe-mobile-navigation"
        >
          <span/><span/><span/>
        </button>
      </div>

      <nav
        id="mainframe-mobile-navigation"
        className={"mainframe-mobile-menu" + (open ? " mainframe-mobile-menu-open" : "")}
        aria-label="Navegación móvil"
        aria-hidden={!open}
        inert={!open}
      >
        {links.map(({ href, label }) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
        ))}
        <Link className="mainframe-mobile-contact" href="/organizar" onClick={() => setOpen(false)}>
          Crear mi evento
        </Link>
        <span className="mainframe-mobile-tagline">LOS MEJORES REGALOS SE COMPARTEN.</span>
      </nav>
    </header>
  );
}
