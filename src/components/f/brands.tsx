"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Icon } from "./icon";

export type Brand = {
  slug: string; name: string; region: string; regionLabel: string; ind: string; industry: string;
  overview: string; challenge: string; solution: string; impact: string;
};
export type BrandLabels = Record<"overview" | "challenge" | "solution" | "impact" | "industry" | "region", string>;
type Opt = { k: string; label: string };
export type BrandStrings = {
  title2: string; regionLabel: string; industryLabel: string; empty: string; reset: string; count: string; view: string; close: string; labels: BrandLabels;
};

/** Logo box: the original SVG file, unchanged, contained in a fixed 15:7 area (the logos are 1200x420 or similar). */
export function BrandLogo({ b, eager }: { b: Brand; eager?: boolean }) {
  return (
    <span className="f-brand__logo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/f/brands/${b.slug}.svg`} alt={`${b.name} logo`} width={300} height={60} loading={eager ? "eager" : "lazy"} decoding="async" />
    </span>
  );
}

/** Section 2: logo grid with combined region + industry filters and a detail dialog. Client-side only, no layout shift. */
export function BrandShowcase({ brands, regions, industries, t }: { brands: Brand[]; regions: Opt[]; industries: Opt[]; t: BrandStrings }) {
  const [region, setRegion] = useState("all");
  const [ind, setInd] = useState("all");
  const [open, setOpen] = useState<Brand | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const shown = brands.filter((b) => (region === "all" || b.region === region) && (ind === "all" || b.ind === ind));
  const visible = new Set(shown.map((b) => b.slug));
  const count = (k: string, by: "region" | "ind") =>
    brands.filter((b) => (k === "all" || b[by] === k) && (by === "region" ? ind === "all" || b.ind === ind : region === "all" || b.region === region)).length;

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const bar = (label: string, opts: Opt[], cur: string, set: (k: string) => void, by: "region" | "ind") => (
    <div className="f-bfil" role="group" aria-label={label}>
      <span className="f-label f-bfil__l">{label}</span>
      <div className="f-bfil__opts">
        {opts.map((o) => {
          const n = count(o.k, by);
          return (
            <button key={o.k} type="button" className="f-filter" aria-pressed={cur === o.k} onClick={() => set(o.k)}>
              {o.label}
              <span className="f-bfil__n f-mono" aria-hidden>{n}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="f-brands">
      <h3 className="f-h3 f-h3--lg f-brands__t2">{t.title2}</h3>
      <div className="f-brands__bars">
        {bar(t.regionLabel, regions, region, setRegion, "region")}
        {bar(t.industryLabel, industries, ind, setInd, "ind")}
      </div>
      <p className="f-sm f-brands__count" aria-live="polite">{t.count.replace("{n}", String(shown.length))}</p>
      <ul className="f-brands__grid" role="list">
        {brands.map((b, idx) => (
          <li key={b.slug} className="f-brand" hidden={!visible.has(b.slug)} style={{ "--i": idx } as CSSProperties}>
            <button type="button" className="f-brand__btn" onClick={() => setOpen(b)} aria-haspopup="dialog">
              <BrandLogo b={b} />
              <span className="f-brand__name">{b.name}</span>
              <span className="f-brand__meta">
                <span>{b.industry}</span>
                <span aria-hidden>·</span>
                <span>{b.regionLabel}</span>
              </span>
              <span className="f-brand__more f-label">
                {t.view}
                <Icon name="Arrow Right" size={14} />
              </span>
            </button>
          </li>
        ))}
      </ul>
      {shown.length === 0 ? (
        <div className="f-brands__empty">
          <p>{t.empty}</p>
          <button type="button" className="f-filter" onClick={() => { setRegion("all"); setInd("all"); }}>{t.reset}</button>
        </div>
      ) : null}
      <dialog ref={dlg} className="f-bdlg" aria-labelledby="f-bdlg-t" onClose={() => setOpen(null)} onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }}>
        {open ? (
          <div className="f-bdlg__in">
            <button type="button" className="f-bdlg__x" onClick={() => setOpen(null)} aria-label={t.close}>
              <Icon name="X" size={20} />
            </button>
            <BrandLogo b={open} eager />
            <h3 id="f-bdlg-t" className="f-h3 f-h3--lg">{open.name}</h3>
            <p className="f-brand__meta">
              <span>{t.labels.industry}: {open.industry}</span>
              <span aria-hidden>·</span>
              <span>{t.labels.region}: {open.regionLabel}</span>
            </p>
            <dl className="f-bdl">
              {(["overview", "challenge", "solution", "impact"] as const).map((k) => (
                <div key={k} className={`f-bdl__r f-bdl__r--${k}`}>
                  <dt className="f-label">{t.labels[k]}</dt>
                  <dd>{open[k]}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
