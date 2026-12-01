import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowRight, BadgeCheck, BarChart3, Box, Check, Clock, GraduationCap, KeyRound, Layers, LifeBuoy, Minus, Play, Search, ShieldCheck } from "lucide-react";
import { Accordion } from "@/components/ui/accordion";
import type { ServiceSlug } from "@/lib/services";
import { AccentText } from "./accent";
import { serviceSlugs } from "@/lib/services";
import { cardImg, caseImgs, imgProps, insightImgs } from "@/lib/redesign";
import { whatsappHref } from "@/lib/whatsapp";
import { Split } from "./split";

function ArrowBtn() {
  return (
    <span className="r-arrow" aria-hidden>
      <ArrowRight size={16} className="r-arrow-ico rtl:-scale-x-100" />
    </span>
  );
}

export async function ServicesSection() {
  const locale = await getLocale();
  const t = await getTranslations();
  return (
    <section id="services" className="r-section" aria-labelledby="h-services">
      <div className="r-wrap">
        <div className="r-split-head">
          <h2 id="h-services" className="r-h2" data-split>
            <Split text={t("r.services.title")} />
          </h2>
          <p className="r-split-sub" data-reveal>{t("r.services.sub")}</p>
        </div>
          <ul className="r-svc-grid" data-stagger>
            {serviceSlugs.map((slug) => (
              <li key={slug} data-reveal>
                <Link href={`/${locale}/services/${slug}`} className="r-svc-card p-card" data-tilt>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" {...imgProps(cardImg[slug], "(max-width: 700px) 100vw, 20vw")} />
                  <span className="r-svc-shade" aria-hidden />
                  <span className="p-spot" aria-hidden />
                  <span className="r-svc-body">
                    <span className="r-svc-title">{t(`services.${slug}.name`)}</span>
                    <span className="r-svc-line">{t(`r.services.lines.${slug}`)}</span>
                  </span>
                  <ArrowBtn />
                </Link>
              </li>
            ))}
          </ul>
      </div>
    </section>
  );
}

const howIcons = [Search, Layers, Box, Play, BarChart3];

export async function HowSection() {
  const t = await getTranslations();
  const steps = t.raw("r.how.steps") as { n: string; t: string; d: string }[];
  return (
    <section className="r-how" aria-labelledby="h-how">
      <div className="r-wrap">
        <div className="r-split-head">
          <h2 id="h-how" className="r-h2" data-split>
            <Split text={t("r.how.title")} />
          </h2>
          <p className="r-split-sub" data-reveal>{t("r.how.sub")}</p>
        </div>
          <div className="p-steps-wrap">
          <span className="p-steps-line" aria-hidden data-inview><i /></span>
          <ol className="r-steps" data-stagger>
            {steps.map((step, i) => {
              const Icon = howIcons[i] ?? Search;
              return (
                <li key={step.n} data-reveal>
                  <div className="r-step p-card" data-tilt>
                  <span className="p-spot" aria-hidden />
                  <span className="r-step-icon">
                    <Icon size={22} strokeWidth={1.7} aria-hidden />
                  </span>
                  <h3>
                    <span className="r-step-n">{step.n}</span>
                    <span className="r-step-t">{step.t}</span>
                  </h3>
                  <p>{step.d}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          </div>
      </div>
    </section>
  );
}

export async function CasesSection() {
  const locale = await getLocale();
  const t = await getTranslations();
  const items = t.raw("r.cases.items") as { t: string }[];
  return (
    <section className="r-section" aria-labelledby="h-cases">
      <div className="r-wrap">
        <div className="r-split-head">
          <h2 id="h-cases" className="r-h2" data-split>
            <Split text={t("r.cases.title")} />
          </h2>
          <Link href={`/${locale}/case-studies`} className="r-viewall">
            {t("r.cases.all")} <ArrowRight size={16} className="rtl:-scale-x-100" aria-hidden />
          </Link>
        </div>
          <ul className="r-case-grid" data-stagger>
            {items.map((item, i) => (
              <li key={item.t} data-reveal>
                <Link href={`/${locale}/services/${caseService[i] ?? "conversational-ai"}`} className="r-case-card p-card" data-tilt>
                  <span className="p-case-tag" dir="ltr">{t(`services.${caseService[i] ?? "conversational-ai"}.name`)}</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" {...imgProps(caseImgs[i] ?? caseImgs[0], "(max-width: 700px) 100vw, 30vw", true)} />
                  <span className="r-case-shade" aria-hidden />
                  <span className="p-spot" aria-hidden />
                  <span className="r-case-title">{item.t}</span>
                  <ArrowBtn />
                </Link>
              </li>
            ))}
          </ul>
      </div>
    </section>
  );
}

export async function InsightsSection() {
  const locale = await getLocale();
  const t = await getTranslations();
  const items = t.raw("r.insights.items") as { tag: string; t: string; min: number }[];
  return (
    <section className="r-section r-insights" aria-labelledby="h-insights">
      <div className="r-wrap">
        <div className="r-split-head">
          <h2 id="h-insights" className="r-h2" data-split>
            <Split text={t("r.insights.title")} />
          </h2>
          <Link href={`/${locale}/insights`} className="r-viewall">
            {t("r.insights.all")} <ArrowRight size={16} className="rtl:-scale-x-100" aria-hidden />
          </Link>
        </div>
          <ul className="r-ins-grid" data-stagger>
            {items.map((item, i) => (
              <li key={item.t} data-reveal>
                <Link href={`/${locale}/insights`} className="r-ins-card p-card" data-tilt>
                  <span className="p-spot" aria-hidden />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" {...imgProps(insightImgs[i] ?? insightImgs[0], "160px", true)} />
                  <span className="r-ins-body">
                    <span className="r-ins-tag">{item.tag}</span>
                    <span className="r-ins-title">{item.t}</span>
                    <span className="r-ins-read"><Clock size={12} aria-hidden />{t("r.insights.read", { n: String(item.min) })}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
      </div>
    </section>
  );
}

export async function TalkBand() {
  const locale = await getLocale();
  const t = await getTranslations();
  return (
    <section id="talk" className="r-talk-wrap" aria-labelledby="h-talk">
      <div className="r-wrap">
        <div className="r-talk p-talk" data-reveal>
          <span className="p-talk-ring" aria-hidden />
          <span className="p-talk-orb" aria-hidden />
          <div>
            <h2 id="h-talk" className="r-h2" data-split>
              <Split text={t("r.cta.title")} />
            </h2>
            <p>{t("r.cta.sub")}</p>
          </div>
          <div className="r-talk-btns">
            <span className="p-pulse">
              <Link href={`/${locale}/contact`} className="r-btn r-btn-primary">
                <span>{t("r.cta.talk")}</span> <ArrowRight size={16} className="r-btn-ico rtl:-scale-x-100" aria-hidden />
              </Link>
            </span>
            <a href={whatsappHref(t("whatsapp.prefill"))} className="r-btn r-btn-glass" target="_blank" rel="noopener noreferrer">
              <WhatsAppGlyph />
              {t("r.cta.wa")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhatsAppGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden fill="currentColor">
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.02Zm-7.01 15.24h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.55-3.7 8.23-8.24 8.23Zm4.51-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.98-.15.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.17-.48-.29Z" />
    </svg>
  );
}

/** Endless strip of the five service names. Pauses on hover, reverses in RTL, stops for reduced motion. */
export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul className="p-marquee-row" aria-hidden={hidden || undefined}>
      {[...items, ...items].map((item, i) => (
        <li key={`${item}-${i}`}>
          <span dir="ltr">{item}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
            <path d="M12 0c.7 6.3 5.7 11.3 12 12-6.3.7-11.3 5.7-12 12-.7-6.3-5.7-11.3-12-12C6.3 11.3 11.3 6.3 12 0Z" fill="currentColor" />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="p-marquee" aria-hidden>
      <div className="p-marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/** Which service each sample case belongs to (labels only, no invented results). */
export const caseService: ServiceSlug[] = ["conversational-ai", "ai-systems-automation", "ai-video-content"];

export async function ExperienceSection() {
  const t = await getTranslations();
  return (
    <section className="r-section" aria-labelledby="h-exp">
      <div className="r-wrap">
        <div className="p-gcard p-exp" data-reveal>
          <h2 id="h-exp" className="r-h2 p-exp-title" data-split>
            <Split text={t("home.experience.heading")} />
          </h2>
          <p className="p-exp-line">{t("home.experience.line")}</p>
        </div>
      </div>
    </section>
  );
}

export async function CompareSection() {
  const t = await getTranslations();
  const rows = t.raw("home.withWithout.rows") as { without: string; with: string }[];
  return (
    <section className="r-section p-sec-tint" aria-labelledby="h-compare">
      <div className="r-wrap">
        <div className="r-split-head">
          <h2 id="h-compare" className="r-h2" data-split>
            <Split text={t("home.withWithout.heading")} />
          </h2>
        </div>
        <div className="p-compare" data-stagger>
          <div className="p-gcard p-compare-card is-without" data-reveal>
            <p className="p-compare-h">{t("home.withWithout.without")}</p>
            <ul>
              {rows.map((row) => (
                <li key={row.without}>
                  <span className="p-compare-ico" aria-hidden><Minus size={14} /></span>
                  {row.without}
                </li>
              ))}
            </ul>
          </div>
          <div className="p-gcard p-compare-card is-with" data-reveal>
            <p className="p-compare-h">{t("home.withWithout.with")} AI4U</p>
            <ul>
              {rows.map((row) => (
                <li key={row.with}>
                  <span className="p-compare-ico" aria-hidden><Check size={14} /></span>
                  {row.with}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export async function ControlSection() {
  const t = await getTranslations();
  const toggles = t.raw("home.control.toggles") as string[];
  return (
    <section className="r-section" aria-labelledby="h-control">
      <div className="r-wrap">
        <div className="r-split-head p-head-stack">
          <h2 id="h-control" className="r-h2" data-split>
            <Split text={t("home.control.heading")} />
          </h2>
          <p className="r-split-sub" data-reveal>{t("home.control.line")}</p>
        </div>
        <ul className="p-rules" data-stagger>
          {toggles.map((item, i) => (
            <li key={item} data-reveal className="p-rule">
              <span className="p-gcard-icon" aria-hidden><ShieldCheck size={18} strokeWidth={1.8} /></span>
              <span className="p-rule-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="p-rule-t">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const lastingIcons = [GraduationCap, KeyRound, BadgeCheck, LifeBuoy];

export async function LastingSection() {
  const t = await getTranslations();
  const items = t.raw("home.lasting.items") as string[];
  return (
    <section className="r-section p-sec-tint" aria-labelledby="h-lasting">
      <div className="r-wrap">
        <div className="r-split-head">
          <h2 id="h-lasting" className="r-h2" data-split>
            <Split text={t("home.lasting.heading")} />
          </h2>
        </div>
        <ul className="p-grid p-grid-4" data-stagger>
          {items.map((item, i) => {
            const Icon = lastingIcons[i] ?? BadgeCheck;
            return (
              <li key={item} data-reveal>
                <article className="p-gcard p-card" data-tilt>
                  <span className="p-gcard-icon"><Icon size={22} strokeWidth={1.8} aria-hidden /></span>
                  <h3>{item}</h3>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export async function OwnershipSection() {
  const t = await getTranslations();
  return (
    <section className="r-section" aria-labelledby="h-own">
      <div className="r-wrap">
        <div className="p-own" data-reveal>
          <h2 id="h-own" className="r-h2 p-own-title">
            <AccentText value={t.raw("home.ownership.heading") as string} />
          </h2>
          <p className="p-own-line">{t("home.ownership.line")}</p>
        </div>
      </div>
    </section>
  );
}

export async function FaqSection({ title, items, tint = false }: { title: string; items: { q: string; a: string }[]; tint?: boolean }) {
  return (
    <section className={`r-section ${tint ? "p-sec-tint" : ""}`} aria-labelledby="h-faq">
      <div className="r-wrap p-faq-grid">
        <div className="r-split-head p-faq-head">
          <h2 id="h-faq" className="r-h2" data-split>
            <Split text={title} />
          </h2>
        </div>
        <div className="p-faq-wrap">
          <Accordion items={items} defaultOpen={0} />
        </div>
      </div>
    </section>
  );
}
