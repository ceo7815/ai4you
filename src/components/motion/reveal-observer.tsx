"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SELECTOR = "[data-reveal]:not(.is-in), [data-progress]:not(.is-in), [data-split]:not(.is-in), [data-inview]:not(.is-in)";

/**
 * One observer for the whole page: adds `is-in` to every [data-reveal] / [data-progress] / [data-split] /
 * [data-inview] element as it enters the viewport. Children of [data-stagger] get a sibling index (--i)
 * so lists cascade in without per-item props.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((list) => {
      Array.from(list.children).forEach((child, i) => {
        if (child instanceof HTMLElement && !child.style.getPropertyValue("--i")) child.style.setProperty("--i", String(Math.min(i, 8)));
      });
    });
    const targets = document.querySelectorAll<HTMLElement>(SELECTOR);
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
