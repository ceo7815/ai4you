import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { whatsappHref } from "@/lib/whatsapp";
import { Split } from "./split";

export const pad = (n: number) => String(n).padStart(2, "0");

export function ArrowIcon({ size = 16 }: { size?: number }) {
  return <ArrowRight size={size} strokeWidth={1.6} className="e-ico" aria-hidden />;
}

/** 1px rule that draws in from the reading start when it scrolls into view. */
export function Rule({ ink = false, className = "" }: { ink?: boolean; className?: string }) {
  return <span aria-hidden data-inview className={`e-rule ${ink ? "e-rule-ink" : ""} ${className}`} />;
}

/** Numbered mono label, e.g. (03) */
export function Label({ n, text }: { n: number | string; text?: string }) {
  return (
    <p className="e-label" data-reveal>
      <span className="e-num">{typeof n === "number" ? pad(n) : n}</span>
      {text ? <span className="e-label-txt">{text}</span> : null}
    </p>
  );
}

/** Section shell: top rule that draws in, generous vertical rhythm. */
export function Sec({
  id,
  labelledBy,
  paper = false,
  tight = false,
  children,
}: {
  id?: string;
  labelledBy?: string;
  paper?: boolean;
  tight?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`e-sec ${paper ? "e-sec-paper" : ""} ${tight ? "e-sec-tight" : ""}`}>
      <div className="r-wrap">
        {paper ? null : <Rule />}
        <div className="e-sec-body">{children}</div>
      </div>
    </section>
  );
}

/** Section heading on the 12-col grid: label in the first quarter, title and sub after it. */
export function SecHead({
  id,
  n,
  title,
  sub,
  children,
}: {
  id: string;
  n: number;
  title: string;
  sub?: string;
  children?: ReactNode;
}) {
  return (
    <header className="e-head">
      <Label n={n} />
      <div className="e-head-main">
        <h2 id={id} className="e-h2" data-split>
          <Split text={title} />
        </h2>
        {sub ? (
          <p className="e-lead" data-reveal>
            {sub}
          </p>
        ) : null}
      </div>
      {children ? <div className="e-head-aside" data-reveal>{children}</div> : null}
    </header>
  );
}

/** Shared hero for every inner page: crumbs + label row, big masked title, lead and actions on the grid. */
export async function PageHero({
  crumb,
  title,
  lead,
  eyebrow,
  actions,
}: {
  crumb: string;
  title: string;
  lead?: string;
  eyebrow?: ReactNode;
  actions?: ReactNode;
}) {
  const locale = await getLocale();
  const t = await getTranslations();
  return (
    <section className="e-phero" aria-labelledby="h-page">
      <div className="r-wrap">
        <div className="e-phero-top p-load">
          <nav className="e-crumbs" aria-label="Breadcrumb">
            <Link href={`/${locale}`}>{t("r.nav.home")}</Link>
            <span aria-hidden>/</span>
            <span aria-current="page">{crumb}</span>
          </nav>
          {eyebrow ? <p className="e-mono">{eyebrow}</p> : null}
        </div>
        <h1 id="h-page" className="e-title p-split-load">
          <Split text={title} />
        </h1>
        {lead || actions ? (
          <div className="e-phero-foot">
            {lead ? (
              <p className="e-lead p-load" style={{ ["--d" as string]: "420ms" }}>
                {lead}
              </p>
            ) : null}
            {actions ? (
              <div className="e-actions p-load" style={{ ["--d" as string]: "560ms" }}>
                {actions}
              </div>
            ) : null}
          </div>
        ) : null}
        <span aria-hidden className="e-rule e-rule-ink e-rule-load e-phero-rule" />
      </div>
    </section>
  );
}

/** Primary (solid) + WhatsApp (underlined text link). */
export async function TalkButtons({ toForm = false, inverse = false }: { toForm?: boolean; inverse?: boolean }) {
  const locale = await getLocale();
  const t = await getTranslations();
  return (
    <>
      <Link href={toForm ? "#contact-form" : `/${locale}/contact`} className="e-btn">
        <span>{t("cta.letsTalk")}</span>
        <ArrowIcon />
      </Link>
      <a
        href={whatsappHref(t("whatsapp.prefill"))}
        className={`e-link ${inverse ? "e-link-inv" : ""}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <WhatsAppGlyph />
        <span>{t("cta.whatsapp")}</span>
      </a>
    </>
  );
}

export function WhatsAppGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden fill="currentColor">
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.02Zm-7.01 15.24h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.55-3.7 8.23-8.24 8.23Zm4.51-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.98-.15.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.17-.48-.29Z" />
    </svg>
  );
}

/** Closing call to action: near-black band, big type, one solid button and one text link. */
export async function CtaBand({ heading, line, toForm = false, id = "talk" }: { heading: string; line: string; toForm?: boolean; id?: string }) {
  return (
    <section id={id} className="e-cta" aria-labelledby={`h-${id}`}>
      <div className="r-wrap">
        <p className="e-label" data-reveal>
          <span className="e-num">AI4U</span>
        </p>
        <h2 id={`h-${id}`} className="e-cta-title" data-split>
          <Split text={heading} />
        </h2>
        <div className="e-cta-foot" data-reveal>
          <p>{line}</p>
          <div className="e-actions">
            <TalkButtons toForm={toForm} inverse />
          </div>
        </div>
      </div>
    </section>
  );
}
