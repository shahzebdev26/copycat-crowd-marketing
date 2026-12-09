"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide motion helper (no dependencies):
 * - reveals [data-reveal] / [data-stagger] elements once when they scroll into view (adds .is-in)
 * - numbers children of [data-stagger] (--i) so they come in one after another
 * - pauses [data-loop] animations while off-screen and every loop while the tab is hidden
 * - adds .scrolled to <html> after 40px of scroll (nav shrink)
 * The inline head script adds .js-anim before first paint; if this component never mounts it
 * removes .js-anim again after 2.5 s, so content can never stay hidden.
 */
export function MotionRoot() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    (window as unknown as { __ccMotion?: boolean }).__ccMotion = true;
    if (!root.classList.contains("js-anim")) return;

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            reveal.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll<HTMLElement>("[data-reveal], [data-stagger]").forEach((el) => {
      if (el.hasAttribute("data-stagger")) {
        Array.from(el.children).forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(i)));
        const s = el.getAttribute("data-stagger");
        if (s) el.style.setProperty("--stagger", `${s}ms`);
      }
      if (!el.classList.contains("is-in")) reveal.observe(el);
    });

    const loops = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.classList.toggle("off-screen", !e.isIntersecting);
    });
    document.querySelectorAll("[data-loop]").forEach((el) => loops.observe(el));

    return () => {
      reveal.disconnect();
      loops.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    const onVis = () => root.classList.toggle("cc-paused", document.hidden);
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        root.classList.toggle("scrolled", window.scrollY > 40);
        ticking = false;
      });
    };
    onScroll();
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
