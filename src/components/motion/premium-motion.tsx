"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const FINE = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/**
 * Pointer polish for mouse users only (no touch, no reduced motion). Plain DOM, no library:
 * - magnetic buttons: `.r-btn`, `.r-pill`, `[data-magnetic]` drift toward the cursor (transform only)
 * - spotlight + tilt cards: `[data-tilt]` get --mx/--my for a glow and a small 3D tilt
 * - hero pointer parallax: `[data-depth]` layers inside `[data-pointer-root]`
 * All writes happen in one rAF per frame.
 */
export function PremiumMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const mq = window.matchMedia(FINE);
    if (!mq.matches) return;

    let frame = 0;
    let last: PointerEvent | null = null;
    let activeMag: HTMLElement | null = null;
    let activeTilt: HTMLElement | null = null;
    let activeRoot: HTMLElement | null = null;

    const resetMag = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.removeProperty("--tx");
      el.style.removeProperty("--ty");
      el.classList.remove("is-mag");
    };
    const resetTilt = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
      el.classList.remove("is-tilt");
    };
    const resetRoot = (el: HTMLElement | null) => {
      el?.querySelectorAll<HTMLElement>("[data-depth]").forEach((layer) => layer.style.removeProperty("transform"));
    };

    const run = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      const target = e.target instanceof Element ? e.target : null;

      const mag = target?.closest<HTMLElement>(".r-btn, .r-pill, [data-magnetic]") ?? null;
      if (mag !== activeMag) {
        resetMag(activeMag);
        activeMag = mag;
      }
      if (mag) {
        const r = mag.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        mag.style.setProperty("--tx", `${(dx * 5).toFixed(2)}px`);
        mag.style.setProperty("--ty", `${(dy * 4).toFixed(2)}px`);
        mag.style.setProperty("--bx", `${(e.clientX - r.left).toFixed(0)}px`);
        mag.style.setProperty("--by", `${(e.clientY - r.top).toFixed(0)}px`);
        mag.classList.add("is-mag");
      }

      const tilt = target?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (tilt !== activeTilt) {
        resetTilt(activeTilt);
        activeTilt = tilt;
      }
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        tilt.style.setProperty("--mx", `${(px * r.width).toFixed(0)}px`);
        tilt.style.setProperty("--my", `${(py * r.height).toFixed(0)}px`);
        tilt.style.setProperty("--ry", `${((px - 0.5) * 7).toFixed(2)}deg`);
        tilt.style.setProperty("--rx", `${((0.5 - py) * 6).toFixed(2)}deg`);
        tilt.classList.add("is-tilt");
      }

      const root = target?.closest<HTMLElement>("[data-pointer-root]") ?? null;
      if (root !== activeRoot) {
        resetRoot(activeRoot);
        activeRoot = root;
      }
      if (root) {
        const r = root.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        root.querySelectorAll<HTMLElement>("[data-depth]").forEach((layer) => {
          const d = Number(layer.dataset.depth ?? 10);
          layer.style.transform = `translate3d(${(px * d).toFixed(2)}px, ${(py * d).toFixed(2)}px, 0)`;
        });
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      last = e;
      if (!frame) frame = requestAnimationFrame(run);
    };
    const onLeave = () => {
      resetMag(activeMag);
      resetTilt(activeTilt);
      resetRoot(activeRoot);
      activeMag = activeTilt = activeRoot = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
      onLeave();
    };
  }, [pathname]);

  return null;
}
