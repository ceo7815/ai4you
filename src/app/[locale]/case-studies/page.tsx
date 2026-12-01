import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { alternatesFor } from "@/lib/site";
import { CtaBand, PageHero, Sec } from "@/components/r/page";
import { CaseCards, CompareSection } from "@/components/r/home";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "r.pages" });
  return { title: t("casesTitle"), alternates: alternatesFor(locale as Locale, "/case-studies") };
}

export default async function CaseStudiesPage() {
  const t = await getTranslations();
  const items = t.raw("r.cases.items") as { t: string }[];
  return (
    <>
      <PageHero crumb={t("r.nav.caseStudies")} title={t("r.pages.casesTitle")} lead={t("r.services.sub")} />
      <Sec labelledBy="h-cases" tight>
        <h2 id="h-cases" className="sr-only">{t("r.pages.casesTitle")}</h2>
        <CaseCards items={items} withLine />
      </Sec>
      <CompareSection n={2} />
      <CtaBand heading={t("r.cta.title")} line={t("r.cta.sub")} />
    </>
  );
}
