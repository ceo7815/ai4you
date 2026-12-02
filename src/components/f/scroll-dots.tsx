"use client";

import { useEffect, useRef, useState } from "react";

/** Mobile carousel position dots for the .f-row just before it (hidden on desktop). */
export function ScrollDots({ count }: { count: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  useEffect(() => {
    const row = ref.current?.previousElementSibling as HTMLElement | null;
    if (!row) return;
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const first = row.firstElementChild as HTMLElement | null;
        const step = first ? first.offsetWidth + 14 : 1;
        setOn(Math.min(count - 1, Math.round(Math.abs(row.scrollLeft) / step)));
      });
    };
    row.addEventListener("scroll", update, { passive: true });
    return () => {
      row.removeEventListener("scroll", update);
      cancelAnimationFrame(raf);
    };
  }, [count]);
  return (
    <div className="f-dots" ref={ref} aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <span key={i} data-on={i === on} />
      ))}
    </div>
  );
}
