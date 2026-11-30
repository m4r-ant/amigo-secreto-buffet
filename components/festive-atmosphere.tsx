"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Snowflake } from "lucide-react";
import "./festive-atmosphere.css";

// Deterministic particles: matching server/client HTML without a heavy canvas or dependency.
const flakes = Array.from({ length: 29 }, (_, index) => ({
  left: (index * 37 + 11) % 100,
  size: 3 + (index % 4) * 1.55,
  duration: 13 + (index % 6) * 3,
  delay: -(index * 1.17),
  drift: (index % 2 === 0 ? 1 : -1) * (15 + (index % 5) * 12),
  opacity: .2 + (index % 4) * .12,
}));
const lights = Array.from({ length: 17 }, (_, index) => index);

export function FestiveAtmosphere() {
  const root = useRef<HTMLDivElement>(null);
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [inView, setInView] = useState(true);
  const [documentVisible, setDocumentVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setReducedMotion(media.matches);
    syncPreference();
    media.addEventListener("change", syncPreference);
    return () => media.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    const current = root.current;
    if (!current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0, rootMargin: "80px" },
    );
    observer.observe(current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setDocumentVisible(!document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const animated = inView && documentVisible && !reducedMotion;
  const snowVisible = snowEnabled && !reducedMotion;

  return (
    <div ref={root} className="festive-atmosphere">
      <div className="festive-light-string" aria-hidden="true" data-running={animated}>
        {lights.map((light) => (
          <span className="festive-light" key={light} style={{ animationDelay: `${(light % 7) * -.37}s` }}>
            <span className="festive-bulb" />
          </span>
        ))}
      </div>

      <div className="festive-snow-field" aria-hidden="true" data-enabled={snowVisible} data-running={animated}>
        {flakes.map((flake, index) => (
          <span
            key={index}
            className="festive-snowflake"
            style={{
              left: `${flake.left}%`,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              "--festive-drift": `${flake.drift}px`,
            } as CSSProperties}
          />
        ))}
      </div>

      <button
        type="button"
        className="festive-snow-toggle"
        aria-pressed={snowVisible}
        aria-label={reducedMotion ? "Nieve animada desactivada por la preferencia de movimiento reducido" : snowEnabled ? "Desactivar nieve animada" : "Activar nieve animada"}
        disabled={reducedMotion}
        onClick={() => setSnowEnabled((current) => !current)}
      >
        <Snowflake size={15} aria-hidden="true" />
        <span>{reducedMotion ? "Nieve en pausa" : snowEnabled ? "Nieve activada" : "Activar nieve"}</span>
      </button>
    </div>
  );
}
