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
      {!done && <span aria-hidden="true" className="cinematic-cursor"/>}
      <span className="sr-only">{!done ? text : ""}</span>
    </p>
  );
}

const actions = [
  { label: "Crear mi evento", href: "/organizar" },
  { label: "Descubrir mi sorpresa", href: "/participar" },
  { label: "Cómo funciona", href: "/#como-funciona" },
  { label: "La experiencia", href: "/#beneficios" },
];

function CopyIcon() {
  return (
    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35">
      <rect x="5.5" y="5.5" width="8.5" height="8.5" rx="1.35"/>
      <path d="M10.5 5.5V3.5a2 2 0 0 0-2-2h-5a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h2"/>
    </svg>
  );
}

export function CinematicPills() {
  const [visible, setVisible] = useState(false);
  const [copyStatus, setCopyStatus] = useState("Copiar enlace");

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 400);
    return () => window.clearTimeout(timer);
  }, []);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      setCopyStatus("Enlace copiado");
    } catch {
      setCopyStatus("Copia la dirección del navegador");
    }
  };

  return (
    <div className={"cinematic-pill-row" + (visible ? " cinematic-pill-row-visible" : "")}>
      {actions.map(({ label, href }) => (
        <Link key={href} className="cinematic-pill cinematic-pill-white" href={href}>
          {label}
        </Link>
      ))}
      <button type="button" onClick={copyLink} className="cinematic-pill cinematic-pill-outline" aria-live="polite">
        <span>{copyStatus}</span><CopyIcon/>
      </button>
    </div>
  );
}
