"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Film is intentionally paused. Horizontal cursor movement scrubs its timeline;
 * seeks are serialized so the decoder cannot be flooded by pointer events.
 */
const FILM = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260826_041744_63efcd78-bf7d-4039-99e2-2461e8a61903.mp4";
const SENSITIVITY = 0.8;
const clamp = (time: number, duration: number) => Math.max(0, Math.min(duration, time));

export function CinematicBackdrop() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prevX = useRef<number | null>(null);
  const targetTime = useRef(0);
  const seeking = useRef(false);
  const motionAllowed = useRef(true);
  const [failed, setFailed] = useState(false);

  const flushSeek = useCallback(() => {
    const video = videoRef.current;
    if (!video || seeking.current || !video.seekable.length) return;
    const duration = video.duration;
    if (!Number.isFinite(duration) || duration <= 0) return;
    const next = clamp(targetTime.current, duration);
    if (Math.abs(next - video.currentTime) < 0.028) return;

    seeking.current = true;
    try {
      video.currentTime = next;
    } catch {
      seeking.current = false;
    }
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      motionAllowed.current = !query.matches;
      prevX.current = null;
    };
    update();
    query.addEventListener("change", update);

    const onMove = (event: MouseEvent) => {
      if (!motionAllowed.current) return;
      const previous = prevX.current;
      prevX.current = event.clientX;
      if (previous === null || !window.innerWidth) return;
      const video = videoRef.current;
      if (!video) return;
      const duration = video.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;
      const delta = event.clientX - previous;
      if (!delta) return;
      targetTime.current = clamp(
        targetTime.current + (delta / window.innerWidth) * SENSITIVITY * duration,
        duration,
      );
      flushSeek();
    };

    const clearPrevious = () => { prevX.current = null; };
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("blur", clearPrevious);
    return () => {
      query.removeEventListener("change", update);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("blur", clearPrevious);
    };
  }, [flushSeek]);

  return (
    <div className={"cinematic-backdrop" + (failed ? " cinematic-backdrop-fallback" : "")} aria-hidden="true">
      <video
        ref={videoRef}
        className="cinematic-video"
        src={FILM}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        tabIndex={-1}
        onLoadedMetadata={() => {
          targetTime.current = 0;
          seeking.current = false;
        }}
        onSeeked={() => {
          seeking.current = false;
          flushSeek();
        }}
        onError={() => setFailed(true)}
      />
      <div className="cinematic-video-shade"/>
      <div className="cinematic-video-grain"/>
    </div>
  );
}
