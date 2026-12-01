import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { alternatesFor } from "@/lib/site";
import { caseImgs, imgProps } from "@/lib/redesign";
import Link from "next/link";
import { getLocale } from "next-intl/server";
import { CtaBand, PageHero } from "@/components/r/page";
import { CompareSection, caseService } from "@/components/r/home";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "r.pages" });
  return { title: t("casesTitle"), alternates: alternatesFor(locale as Locale, "/case-studies") };
}

export default async function CaseStudiesPage() {
  const t = await getTranslations();
  const locale = await getLocale();
  const items = t.raw("r.cases.items") as { t: string }[];
  return (
    <>
      <PageHero crumb={t("r.nav.caseStudies")} title={t("r.pages.casesTitle")} lead={t("r.services.sub")} />
      <section className="p-sec p-sec-tight">
        <div className="r-wrap">
          <ul className="r-case-grid" data-stagger>
            {items.map((item, i) => (
              <li key={item.t} data-reveal>
                <Link href={`/${locale}/services/${caseService[i] ?? "conversational-ai"}`} className="r-case-card p-card" data-tilt>
                  <span className="p-case-tag" dir="ltr">{t(`services.${caseService[i] ?? "conversational-ai"}.name`)}</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" loading="lazy" decoding="async" {...imgProps(caseImgs[i] ?? caseImgs[0], "(max-width: 700px) 100vw, 30vw", true)} />
                  <span className="r-case-shade" aria-hidden />
                  <span className="p-spot" aria-hidden />
                  <span className="r-case-title">{item.t}</span>
                  <span className="r-arrow" aria-hidden>
                    <ArrowRight size={16} className="r-arrow-ico rtl:-scale-x-100" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CompareSection />
      <CtaBand heading={t("r.cta.title")} line={t("r.cta.sub")} />
    </>
  );
}
