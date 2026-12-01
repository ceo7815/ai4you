import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { alternatesFor } from "@/lib/site";
import { PageHero } from "@/components/r/page";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "privacy" });
  return {
    title: t("heading"),
    robots: { index: false, follow: false },
    alternates: alternatesFor(locale as Locale, "/privacy"),
  };
}

/** 12: EN and AR copy wait on Thomas's decisions and legal review (spec 14, items 11 to 22). */
export default async function PrivacyPage() {
  const t = await getTranslations();
  return (
    <>
      <PageHero crumb={t("r.footer.privacy")} title={t("privacy.heading")} />
      <section className="p-sec p-sec-tight">
        <div className="r-wrap">
          <p className="p-lead p-empty">{t("privacy.body")}</p>
        </div>
      </section>
    </>
  );
}
