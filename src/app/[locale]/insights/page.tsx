import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { alternatesFor } from "@/lib/site";
import { CtaBand, PageHero, Sec, SecHead } from "@/components/r/page";
import { InsightRows } from "@/components/r/home";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "r.pages" });
  return { title: t("insightsTitle"), alternates: alternatesFor(locale as Locale, "/insights") };
}

export default async function InsightsPage() {
  const t = await getTranslations();
  return (
    <>
      <PageHero
        crumb={t("r.nav.insights")}
        title={t("r.pages.insightsTitle")}
        lead={t("blog.heading")}
        eyebrow={<span className="e-note">{t("r.soon.label")}</span>}
      />
      <Sec labelledBy="h-ins" tight>
        <SecHead id="h-ins" n={1} title={t("r.soon.topics")} sub={t("r.soon.blog")} />
        <InsightRows asLinks={false} />
      </Sec>
      <CtaBand heading={t("r.cta.title")} line={t("r.cta.sub")} />
    </>
  );
}
