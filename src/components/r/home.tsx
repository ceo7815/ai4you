import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { serviceSlugs, type ServiceSlug } from "@/lib/services";
import { caseImgs, imgProps } from "@/lib/redesign";
import { Accordion } from "@/components/ui/accordion";
import { AccentText } from "./accent";
import { ArrowIcon, Label, Sec, SecHead, pad } from "./page";
import { Split } from "./split";

/** Which service each sample case belongs to (labels only, no invented results). */
export const caseService: ServiceSlug[] = ["conversational-ai", "ai-systems-automation", "ai-video-content"];

export async function ServicesSection({ n }: { n: number }) {
  const locale = await getLocale();
  const t = await getTranslations();
  return (
    <Sec id="services" labelledBy="h-services">
      <SecHead id="h-services" n={n} title={t("r.services.title")} sub={t("r.services.sub")} />
      <ol className="e-rows" data-stagger>
        {serviceSlugs.map((slug, i) => (
          <li key={slug} data-reveal>
            <Link href={`/${locale}/services/${slug}`} className="e-row">
              <span className="e-row-num">{pad(i + 1)}</span>
              <span className="e-row-name" dir="ltr">
                {t(`services.${slug}.name`)}
              </span>
              <span className="e-row-text">{t(`r.services.lines.${slug}`)}</span>
              <span className="e-row-arrow">
                <ArrowIcon size={22} />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </Sec>
  );
}

export async function ExperienceSection({ n }: { n: number }) {
  const t = await getTranslations();
  return (
    <Sec labelledBy="h-exp">
      <div className="e-state">
        <Label n={n} />
        <div className="e-state-main">
          <h2 id="h-exp" className="e-statement" data-split>
            <Split text={t("home.experience.heading")} />
          </h2>
          <p className="e-lead" data-reveal>
            {t("home.experience.line")}
          </p>
        </div>
      </div>
    </Sec>
  );
}

export async function CompareSection({ n }: { n: number }) {
  const t = await getTranslations();
  const rows = t.raw("home.withWithout.rows") as { without: string; with: string }[];
  const without = t("home.withWithout.without");
  const withL = t("home.withWithout.with");
  return (
    <Sec labelledBy="h-compare">
      <SecHead id="h-compare" n={n} title={t("home.withWithout.heading")} />
      <div className="e-compare" role="table" aria-labelledby="h-compare">
        <div className="e-compare-h" role="row">
          <span className="e-mono" role="columnheader">{without}</span>
          <span className="e-mono e-accent" role="columnheader">{withL} AI4U</span>
        </div>
        <div role="rowgroup" data-stagger>
          {rows.map((row) => (
            <div key={row.with} className="e-compare-row" role="row" data-reveal>
              <p className="e-compare-cell is-without" role="cell">
                <span>{without}</span>
                <span>{row.without}</span>
              </p>
              <p className="e-compare-cell is-with" role="cell">
                <span>{withL}</span>
                <span>{row.with}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </Sec>
  );
}

export async function HowSection({ n }: { n: number }) {
  const locale = await getLocale();
  const t = await getTranslations();
  const steps = t.raw("r.how.steps") as { n: string; t: string; d: string }[];
  return (
    <Sec labelledBy="h-how" paper>
      <SecHead id="h-how" n={n} title={t("r.how.title")} sub={t("r.how.sub")}>
        <Link href={`/${locale}/how-we-work`} className="e-link">
          <span>{t("cta.seeAllSteps")}</span>
          <ArrowIcon />
        </Link>
      </SecHead>
      <ol className="e-cols e-cols-tall" data-cols={String(steps.length)} data-stagger>
        {steps.map((step) => (
          <li key={step.n} data-reveal>
            <span className="e-col-big">{step.n}</span>
            <span />
            <h3 className="e-h3">{step.t}</h3>
            <p className="e-body">{step.d}</p>
          </li>
        ))}
      </ol>
    </Sec>
  );
}

export async function ControlSection({ n }: { n: number }) {
  const t = await getTranslations();
  const toggles = t.raw("home.control.toggles") as string[];
  return (
    <Sec labelledBy="h-control">
      <div className="e-split">
        <div className="e-split-copy">
          <Label n={n} />
          <h2 id="h-control" className="e-h2" data-split>
            <Split text={t("home.control.heading")} />
          </h2>
          <p className="e-lead" data-reveal>
            {t("home.control.line")}
          </p>
        </div>
        <ol className="e-rows e-rows-sm" data-stagger>
          {toggles.map((item, i) => (
            <li key={item} data-reveal>
              <div className="e-row">
                <span className="e-row-num">{pad(i + 1)}</span>
                <span className="e-row-name">{item}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Sec>
  );
}

export async function CasesSection({ n }: { n: number }) {
  const locale = await getLocale();
  const t = await getTranslations();
  const items = t.raw("r.cases.items") as { t: string }[];
  return (
    <Sec labelledBy="h-cases">
      <SecHead id="h-cases" n={n} title={t("r.cases.title")}>
        <Link href={`/${locale}/case-studies`} className="e-link">
          <span>{t("r.cases.all")}</span>
          <ArrowIcon />
        </Link>
      </SecHead>
      <CaseCards items={items} />
    </Sec>
  );
}

/** Framed, grayscale case images with a clip reveal; tag is the related service. */
export async function CaseCards({ items, withLine = false }: { items: { t: string }[]; withLine?: boolean }) {
  const locale = await getLocale();
  const t = await getTranslations();
  return (
    <ul className="e-cards" data-stagger>
      {items.map((item, i) => {
        const slug: ServiceSlug = caseService[i] ?? "conversational-ai";
        return (
          <li key={item.t} data-reveal>
            <Link href={`/${locale}/services/${slug}`} className="e-card">
              <span className="e-media" data-inview>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" loading="lazy" decoding="async" {...imgProps(caseImgs[i] ?? caseImgs[0], "(max-width: 900px) 100vw, 30vw", true)} />
              </span>
              <span className="e-card-meta">
                <span className="e-mono">{pad(i + 1)}</span>
                <span className="e-mono" dir="ltr">
                  {t(`services.${slug}.name`)}
                </span>
              </span>
              <span className="e-card-title">
                <span className="e-h3">{item.t}</span>
                <span className="e-card-arrow">
                  <ArrowIcon size={20} />
                </span>
              </span>
              {withLine ? <span className="e-body e-card-text">{t(`r.services.lines.${slug}`)}</span> : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export async function LastingSection({ n }: { n: number }) {
  const t = await getTranslations();
  const items = t.raw("home.lasting.items") as string[];
  return (
    <Sec labelledBy="h-lasting" paper>
      <SecHead id="h-lasting" n={n} title={t("home.lasting.heading")} />
      <ul className="e-cols" data-cols={String(items.length)} data-stagger>
        {items.map((item, i) => (
          <li key={item} data-reveal>
            <span className="e-col-n">{pad(i + 1)}</span>
            <h3 className="e-h3">{item}</h3>
          </li>
        ))}
      </ul>
    </Sec>
  );
}

export async function OwnershipSection({ n }: { n: number }) {
  const t = await getTranslations();
  return (
    <Sec labelledBy="h-own">
      <Label n={n} />
      <h2 id="h-own" className="e-big" data-reveal style={{ marginTop: 28 }}>
        <AccentText value={t.raw("home.ownership.heading") as string} />
      </h2>
      <div className="e-big-foot">
        <p className="e-lead" data-reveal>
          {t("home.ownership.line")}
        </p>
      </div>
    </Sec>
  );
}

export async function InsightsSection({ n }: { n: number }) {
  const locale = await getLocale();
  const t = await getTranslations();
  return (
    <Sec labelledBy="h-insights">
      <SecHead id="h-insights" n={n} title={t("r.insights.title")}>
        <Link href={`/${locale}/insights`} className="e-link">
          <span>{t("r.insights.all")}</span>
          <ArrowIcon />
        </Link>
      </SecHead>
      <InsightRows />
    </Sec>
  );
}

export async function InsightRows({ asLinks = true }: { asLinks?: boolean }) {
  const locale = await getLocale();
  const t = await getTranslations();
  const items = t.raw("r.insights.items") as { tag: string; t: string; min: number }[];
  return (
    <ol className="e-rows e-rows-sm" data-stagger>
      {items.map((item, i) => (
        <li key={item.t} data-reveal>
          {asLinks ? (
            <Link href={`/${locale}/insights`} className="e-row">
              <InsightRow n={i + 1} title={item.t} meta={`${item.tag} / ${t("r.insights.read", { n: String(item.min) })}`} arrow />
            </Link>
          ) : (
            <div className="e-row">
              <InsightRow n={i + 1} title={item.t} meta={`${item.tag} / ${t("r.soon.label")}`} />
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}

export async function FaqSection({ n, title, items }: { n: number; title: string; items: { q: string; a: string }[] }) {
  return (
    <Sec labelledBy="h-faq">
      <div className="e-faq-grid">
        <div className="e-split-copy">
          <Label n={n} />
          <h2 id="h-faq" className="e-h2" data-split>
            <Split text={title} />
          </h2>
        </div>
        <Accordion items={items} defaultOpen={0} />
      </div>
    </Sec>
  );
}

function InsightRow({ n, title, meta, arrow = false }: { n: number; title: string; meta: string; arrow?: boolean }) {
  return (
    <>
      <span className="e-row-num">{pad(n)}</span>
      <span className="e-row-name">{title}</span>
      <span className="e-row-text e-row-meta">{meta}</span>
      {arrow ? (
        <span className="e-row-arrow">
          <ArrowIcon size={20} />
        </span>
      ) : null}
    </>
  );
}
