"use client";

import { useEffect } from "react";

/**
 * Handles cursor spotlight glow (.glow -> --mx, --my) on hover-capable devices,
 * matching the original theme's assets/js/main.js behavior.
 * Scroll-reveal (.rv -> .in) is now React-owned via <Reveal /> to avoid hydration mismatches.
 */
export function ClientEnhancements() {
  useEffect(() => {
    let raf = 0;
    const supportsHover =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(hover:hover)").matches;

    if (!supportsHover) return;

    const onPointerMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const glow = target?.closest?.(".glow") as HTMLElement | null;
      if (!glow || raf) return;
      const cx = e.clientX;
      const cy = e.clientY;
      raf = window.requestAnimationFrame(() => {
        const rect = glow.getBoundingClientRect();
        glow.style.setProperty("--mx", `${cx - rect.left}px`);
        glow.style.setProperty("--my", `${cy - rect.top}px`);
        raf = 0;
      });
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return null;
}
