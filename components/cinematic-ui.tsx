"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useTypewriter } from "./use-typewriter";

export function CinematicTypewriter({
  text,
  speed = 38,
  startDelay = 600,
  compact = false,
}: {
  text: string;
  speed?: number;
  startDelay?: number;
  compact?: boolean;
}) {
  const { displayed, done } = useTypewriter(text, speed, startDelay);
  return (
    <p className={"cinematic-typewriter" + (compact ? " cinematic-typewriter-compact" : "")}>
      {displayed}
      {!done && <span aria-hidden="true" className="cinematic-cursor" />}
      <span className="sr-only">{!done ? text : ""}</span>
    </p>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 14.5L14 4M6.5 4H14v7.5"/>
    </svg>
  );
}
function CopyIcon() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35">
      <rect x="5.5" y="5.5" width="8.5" height="8.5" rx="1.35"/>
      <path d="M10.5 5.5V3.5a2 2 0 0 0-2-2h-5a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h2"/>
    </svg>
  );
}

export function CinematicPills() {
  const [visible, setVisible] = useState(false);
  const [copyStatus, setCopyStatus] = useState("Copiar enlace");

  // Entrance is independent of typewriter progress.
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 400);
    return () => window.clearTimeout(timer);
  }, []);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      setCopyStatus("Enlace copiado");
    } catch {
      setCopyStatus("Copia la URL del navegador");
    }
  };

  return (
    <div className={"cinematic-pill-row" + (visible ? " cinematic-pill-row-visible" : "")}>
      <div className="cinematic-hero-primary-actions">
        <Link className="cinematic-hero-action cinematic-hero-action-primary" href="/organizar">
          <span>Crear mi evento</span><ArrowIcon />
        </Link>
        <Link className="cinematic-hero-action cinematic-hero-action-secondary" href="/participar">
          <span>Descubrir mi sorpresa</span><ArrowIcon />
        </Link>
      </div>
      <div className="cinematic-hero-secondary-actions">
        <Link href="/#como-funciona">Cómo funciona <ArrowIcon /></Link>
        <Link href="/#beneficios">La experiencia <ArrowIcon /></Link>
        <span aria-hidden="true" className="cinematic-links-rule"/>
        <button type="button" onClick={copyLink} className="cinematic-link-copy" aria-live="polite">
          <span>{copyStatus}</span><CopyIcon />
        </button>
      </div>
    </div>
  );
}
