"use client";

import { useRef, useState, type ReactNode } from "react";

/** Filter bar for the insights list: hides cards whose data-tag does not match. Index 0 is "All". */
export function InsightsFilter({ filters, index, label, children }: { filters: string[]; index?: string; label?: string; children: ReactNode }) {
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const pick = (i: number) => {
    setActive(i);
    box.current?.querySelectorAll<HTMLElement>("[data-tag]").forEach((el) => {
      el.hidden = i !== 0 && el.dataset.tag !== String(i);
    });
  };
  return (
    <>
      <div className="f-filters" data-r>
        {label ? (
          <p className="f-eyebrow f-label" style={{ margin: 0 }}>
            {index ? <span className="f-mono f-eyebrow__i">{index}</span> : null}
            <span className="f-eyebrow__dash" aria-hidden />
            <span>{label}</span>
          </p>
        ) : null}
        {filters.map((f, i) => (
          <button key={f} type="button" className="f-filter" aria-pressed={active === i} onClick={() => pick(i)}>
            {f}
          </button>
        ))}
      </div>
      <div ref={box} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {children}
      </div>
    </>
  );
}
