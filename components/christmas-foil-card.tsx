"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import "./christmas-foil-card.css";

const clamp = (value: number, min = -1, max = 1) => Math.max(min, Math.min(max, value));
const DURATION = 5200;
type Phase = "rest" | "playing" | "paused";
type Tilt = { x: number; y: number; shine: number; hover: number };
const REST: Tilt = { x: 0, y: 0, shine: .5, hover: 0 };

function demoTilt(time: number): Tilt {
  const t = Math.min(1, time / DURATION);
  const fade = Math.min(1, t * 5, (1 - t) * 5);
  const angle = 2 * Math.PI * (t * 1.35);
  return {
    x: Math.sin(angle) * .78 * fade,
    y: Math.cos(angle) * .55 * fade,
    shine: clamp(.5 + Math.sin(angle + .5) * .47, 0, 1),
    hover: Math.max(0, fade),
  };
}

export function ChristmasFoilCard() {
  const card = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);
  const started = useRef(0);
  const elapsed = useRef(0);
  const pointerStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const touchAxis = useRef(false);
  const phaseRef = useRef<Phase>("rest");
  const [phase, setPhase] = useState<Phase>("rest");
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(false);
  const reducedRef = useRef(false);

  const writeTilt = useCallback((tilt: Tilt) => {
    const el = card.current;
    if (!el || reducedRef.current) return;
    const hover = clamp(tilt.hover, 0, 1);
    const angleX = -9 * clamp(tilt.y);
    const angleY = 13 * clamp(tilt.x);
    const styles: Record<string, string> = {
      "--foil-rx": angleX + "deg",
      "--foil-ry": angleY + "deg",
      "--foil-z": 46 * hover + "px",
      "--foil-scale": String(1 + .05 * hover),
      "--foil-hover": String(hover),
      "--foil-shine-x": clamp(tilt.shine, 0, 1) * 100 + "%",
      "--foil-shadow-y": 8 + 26 * hover + "px",
      "--foil-shadow-blur": 16 + 34 * hover + "px",
      "--foil-shadow-color": `rgba(0, 0, 0, ${.28 + .32 * hover})`,
      "--foil-rim": String(.5 * hover),
      "--foil-glow": 18 * hover + "px",
      "--foil-glow-alpha": String(.18 * hover),
    };
    for (const [key, value] of Object.entries(styles)) el.style.setProperty(key, value);
  }, []);

  const stopFrame = useCallback(() => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
  }, []);

  const reset = useCallback(() => {
    stopFrame();
    phaseRef.current = "rest";
    setPhase("rest");
    elapsed.current = 0;
    pointerStart.current = null;
    touchAxis.current = false;
    if (card.current) { card.current.dataset.x = "0"; card.current.dataset.y = "0"; }
    writeTilt(REST);
  }, [stopFrame, writeTilt]);

  const tick = useCallback((now: number) => {
    if (phaseRef.current !== "playing") return;
    const progress = elapsed.current + (now - started.current);
    if (progress >= DURATION) {
      reset();
      return;
    }
    writeTilt(demoTilt(progress));
    frame.current = requestAnimationFrame(tick);
  }, [reset, writeTilt]);

  const play = useCallback(() => {
    if (!ready || !active || reducedRef.current) return;
    if (phaseRef.current !== "paused") elapsed.current = 0;
    stopFrame();
    started.current = performance.now();
    phaseRef.current = "playing";
    setPhase("playing");
    frame.current = requestAnimationFrame(tick);
  }, [ready, active, stopFrame, tick]);

  const pause = useCallback(() => {
    if (phaseRef.current !== "playing") return;
    elapsed.current = Math.min(DURATION, elapsed.current + performance.now() - started.current);
    stopFrame();
    phaseRef.current = "paused";
    setPhase("paused");
  }, [stopFrame]);

  const fromPointer = useCallback((clientX: number, clientY: number) => {
    const el = card.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const x = clamp((clientX - cx) / (window.innerWidth / 2));
    const y = clamp((clientY - cy) / (window.innerHeight / 2));
    el.dataset.x = String(x);
    el.dataset.y = String(y);
    writeTilt({ x, y, shine: clamp((clientX - rect.left) / rect.width, 0, 1), hover: 1 });
  }, [writeTilt]);

  const interrupt = useCallback(() => {
    if (phaseRef.current !== "rest") {
      stopFrame();
      phaseRef.current = "rest";
      elapsed.current = 0;
      setPhase("rest");
    }
  }, [stopFrame]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedRef.current) return;
    interrupt();
    if (event.pointerType !== "mouse") {
      pointerStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
      touchAxis.current = false;
      event.currentTarget.setPointerCapture(event.pointerId);
    } else {
      fromPointer(event.clientX, event.clientY);
    }
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedRef.current) return;
    interrupt();
    const start = pointerStart.current;
    if (start && start.id === event.pointerId) {
      const rect = event.currentTarget.getBoundingClientRect();
      const deltaX = event.clientX - start.x;
      const deltaY = event.clientY - start.y;
      if (!touchAxis.current && Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 7) return;
      if (Math.abs(deltaX) > 6) touchAxis.current = true;
      writeTilt({
        x: clamp(deltaX / (rect.width * .55)),
        y: clamp(deltaY / (rect.height * .55)),
        shine: clamp((event.clientX - rect.left) / rect.width, 0, 1),
        hover: 1,
      });
    } else if (event.pointerType === "mouse" || event.pointerType === "pen") {
      fromPointer(event.clientX, event.clientY);
    }
  };
  const endPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStart.current?.id === event.pointerId) {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
      pointerStart.current = null;
    }
    reset();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "Escape", " ", "Enter"].includes(event.key)) event.preventDefault();
    if (reducedRef.current) return;
    if (event.key === "Home" || event.key === "Escape") return reset();
    if (event.key === "Enter" || event.key === " ") return play();
    if (!event.key.startsWith("Arrow")) return;
    interrupt();
    const el = card.current;
    if (!el) return;
    const x = Number(el.dataset.x || 0);
    const y = Number(el.dataset.y || 0);
    const nextX = clamp(x + (event.key === "ArrowLeft" ? -.25 : event.key === "ArrowRight" ? .25 : 0));
    const nextY = clamp(y + (event.key === "ArrowUp" ? -.25 : event.key === "ArrowDown" ? .25 : 0));
    el.dataset.x = String(nextX);
    el.dataset.y = String(nextY);
    writeTilt({ x: nextX, y: nextY, shine: clamp(.5 + nextX / 2, 0, 1), hover: 1 });
  };

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      reducedRef.current = media.matches;
      if (media.matches) reset();
    };
    updateMotion();
    media.addEventListener("change", updateMotion);
    return () => media.removeEventListener("change", updateMotion);
  }, [reset]);

  useEffect(() => {
    const element = card.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: "220px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!active) { setReady(false); reset(); return; }
    const image = new Image();
    let cancelled = false;
    image.src = "/images/christmas-foil-art.svg";
    image.decode().then(() => { if (!cancelled) setReady(true); }).catch(() => { if (!cancelled) setReady(false); });
    return () => { cancelled = true; };
  }, [active, reset]);

  useEffect(() => {
    if (!active) reset();
  }, [active, reset]);

  useEffect(() => {
    const onVisibility = () => { if (document.hidden) reset(); };
    document.addEventListener("visibilitychange", onVisibility);
    return () => { document.removeEventListener("visibilitychange", onVisibility); stopFrame(); };
  }, [reset, stopFrame]);

  return <div className="christmas-foil-section">
    <div className="christmas-foil-perspective">
      <div
        ref={card}
        className="christmas-foil-card"
        role="img"
        aria-label="Tarjeta navideña de edición especial en obsidiana, con un regalo grabado en metal champán y el lema La noche es nuestra. Interactúa con el cursor, arrastra para inclinarla o usa las flechas del teclado. Enter reproduce el efecto; Inicio o Escape la restablecen."
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerLeave={reset}
        onPointerCancel={endPointer}
        onPointerUp={endPointer}
        onBlur={reset}
        onKeyDown={onKeyDown}
      >
        <div className="christmas-foil-face">
          {active && ready && <img src="/images/christmas-foil-art.svg" alt="" draggable={false} className="christmas-foil-art"/>}
          <div className="christmas-foil-word" aria-hidden="true"><span>La noche es</span><strong>nuestra.</strong></div>
          <div className="christmas-foil-shimmer" aria-hidden="true"/>
          <div className="christmas-foil-iridescence" aria-hidden="true"/>
          <div className="christmas-foil-rim" aria-hidden="true"/>
        </div>
      </div>
    </div>
    <div className="christmas-foil-controls" aria-label="Controles de animación de tarjeta navideña">
      <button type="button" onClick={phase === "playing" ? pause : play} disabled={!ready || !active} aria-label={phase === "playing" ? "Pausar demostración" : phase === "paused" ? "Reanudar demostración" : "Reproducir demostración"}>
        {phase === "playing" ? <Pause size={17}/> : <Play size={17}/>}
        <span>{phase === "playing" ? "Pausar" : phase === "paused" ? "Continuar" : "Ver efecto"}</span>
      </button>
      <button type="button" onClick={reset} aria-label="Restablecer tarjeta"><RotateCcw size={16}/><span>Restablecer</span></button>
    </div>
  </div>;
}
