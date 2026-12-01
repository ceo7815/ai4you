import type { Metadata } from "next";
import { Clock } from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { alternatesFor } from "@/lib/site";
import { imgProps, insightImgs } from "@/lib/redesign";
import { CtaBand, PageHero } from "@/components/r/page";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "r.pages" });
  return { title: t("insightsTitle"), alternates: alternatesFor(locale as Locale, "/insights") };
}

export default async function InsightsPage() {
  const t = await getTranslations();
  const items = t.raw("r.insights.items") as { tag: string; t: string; min: number }[];
  return (
    <>
      <PageHero crumb={t("r.nav.insights")} title={t("r.pages.insightsTitle")} lead={t("blog.heading")} />
      <section className="p-sec p-sec-tight">
        <div className="r-wrap">
          <ul className="r-ins-grid" data-stagger>
            {items.map((item, i) => (
              <li key={item.t} data-reveal>
                <article className="r-ins-card p-card" data-tilt>
                  <span className="p-spot" aria-hidden />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" loading="lazy" decoding="async" {...imgProps(insightImgs[i] ?? insightImgs[0], "200px", true)} />
                  <span className="r-ins-body">
                    <span className="r-ins-tag">{item.tag}</span>
                    <span className="r-ins-title">{item.t}</span>
                    <span className="r-ins-read">
                      <Clock size={12} aria-hidden />
                      {t("r.insights.read", { n: String(item.min) })}
                    </span>
                  </span>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand heading={t("r.cta.title")} line={t("r.cta.sub")} />
    </>
  );
}
