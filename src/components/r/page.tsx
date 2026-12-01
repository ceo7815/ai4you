import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { serviceIcons, serviceSlugs } from "@/lib/services";
import { whatsappHref } from "@/lib/whatsapp";
import { LogoMark } from "./logo";
import { Split } from "./split";

/** Soft moving light behind a hero. Decorative. */
export function Aurora() {
  return (
    <div className="p-aurora" aria-hidden>
      <i />
      <i />
      <i />
    </div>
  );
}

/** Glass core with the five service icons orbiting it. Decorative, language neutral. */
export function Orbit({ id = "orb" }: { id?: string }) {
  return (
    <div className="p-orbit" aria-hidden data-pointer-root>
      <span className="p-orbit-ring" />
      <span className="p-orbit-ring" />
      <span className="p-orbit-ring" />
      <span className="p-orbit-spin" data-depth="10">
        {serviceSlugs.map((slug, i) => {
          const Icon = serviceIcons[slug];
          return (
            <span key={slug} className="p-orbit-pos" style={{ ["--a" as string]: `${i * 72}deg` }}>
              <span className="p-orbit-sat">
                <Icon size={20} strokeWidth={1.8} />
              </span>
            </span>
          );
        })}
      </span>
      <span className="p-orbit-core" data-depth="-16">
        <LogoMark id={id} className="p-orbit-mark" />
      </span>
    </div>
  );
}

/** Shared hero for every inner page: crumbs, word-split title, lead, optional actions and visual. */
export async function PageHero({
  crumb,
  title,
  lead,
  eyebrow,
  actions,
  visual,
}: {
  crumb: string;
  title: string;
  lead?: string;
  eyebrow?: ReactNode;
  actions?: ReactNode;
  visual?: ReactNode;
}) {
  const locale = await getLocale();
  const t = await getTranslations();
  return (
    <section className="p-page-hero" aria-labelledby="h-page">
      <Aurora />
      <div className="r-wrap p-page-grid" data-has-visual={visual ? "true" : undefined}>
        <div className="p-page-copy">
          <nav className="p-crumbs p-load" aria-label="Breadcrumb">
            <Link href={`/${locale}`}>{t("r.nav.home")}</Link>
            <span aria-hidden>/</span>
            <span aria-current="page">{crumb}</span>
          </nav>
          {eyebrow ? (
            <p className="p-eyebrow p-load" style={{ ["--d" as string]: "80ms" }}>
              <span className="p-ping" aria-hidden />
              {eyebrow}
            </p>
          ) : null}
          <h1 id="h-page" className="r-h1 p-page-title p-split-load">
            <Split text={title} />
          </h1>
          {lead ? (
            <p className="p-lead p-load" style={{ ["--d" as string]: "380ms" }}>
              {lead}
            </p>
          ) : null}
          {actions ? (
            <div className="r-hero-btns p-load" style={{ ["--d" as string]: "520ms" }}>
              {actions}
            </div>
          ) : null}
        </div>
        {visual ? (
          <div className="p-page-visual p-load" style={{ ["--d" as string]: "200ms" }}>
            {visual}
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** Section heading with the word-split reveal. */
export function SecHead({ id, title, sub, children }: { id: string; title: string; sub?: string; children?: ReactNode }) {
  return (
    <div className="r-split-head p-sec-head">
      <h2 id={id} className="r-h2" data-split>
        <Split text={title} />
      </h2>
      {sub ? (
        <p className="r-split-sub" data-reveal>
          {sub}
        </p>
      ) : null}
      {children}
    </div>
  );
}

export function ArrowIcon({ size = 16 }: { size?: number }) {
  return <ArrowRight size={size} className="r-btn-ico rtl:-scale-x-100" aria-hidden />;
}

/** Primary + WhatsApp pair used across pages. */
export async function TalkButtons({ toForm = false }: { toForm?: boolean }) {
  const locale = await getLocale();
  const t = await getTranslations();
  return (
    <>
      <span className="p-pulse">
        <Link href={toForm ? "#contact-form" : `/${locale}/contact`} className="r-btn r-btn-primary">
          <span>{t("cta.letsTalk")}</span> <ArrowIcon />
        </Link>
      </span>
      <a href={whatsappHref(t("whatsapp.prefill"))} className="r-btn r-btn-glass" target="_blank" rel="noopener noreferrer">
        <WhatsAppGlyph />
        {t("cta.whatsapp")}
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

/** Closing call to action: glass band with a slowly turning light border. */
export async function CtaBand({ heading, line, toForm = false }: { heading: string; line: string; toForm?: boolean }) {
  return (
    <section className="r-talk-wrap p-cta-sec" aria-labelledby="h-cta">
      <div className="r-wrap">
        <div className="r-talk p-talk" data-reveal>
          <span className="p-talk-ring" aria-hidden />
          <span className="p-talk-orb" aria-hidden />
          <div>
            <h2 id="h-cta" className="r-h2" data-split>
              <Split text={heading} />
            </h2>
            <p>{line}</p>
          </div>
          <div className="r-talk-btns">
            <TalkButtons toForm={toForm} />
          </div>
        </div>
      </div>
    </section>
  );
}
