"use client";

import { useEffect } from "react";
import "./festive-enhancements.css";

export function FestiveScrollReveal() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || !("IntersectionObserver" in window)) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-festive-reveal]"));
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("festive-enter-show");
        observer.unobserve(entry.target);
      }
    }, { threshold: .12, rootMargin: "0px 0px -24px 0px" });

    for (const element of elements) {
      if (element.getBoundingClientRect().top > window.innerHeight - 30) {
        element.classList.add("festive-enter-wait");
        observer.observe(element);
      }
    }

    const onPreference = () => {
      if (!media.matches) return;
      for (const element of elements) {
        element.classList.remove("festive-enter-wait");
        element.classList.remove("festive-enter-show");
      }
      observer.disconnect();
    };
    media.addEventListener("change", onPreference);

    return () => {
      observer.disconnect();
      media.removeEventListener("change", onPreference);
      for (const element of elements) {
        element.classList.remove("festive-enter-wait");
        element.classList.remove("festive-enter-show");
      }
    };
  }, []);

  return null;
}
