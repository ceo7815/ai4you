import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { alternatesFor } from "@/lib/site";
import { isServiceSlug, serviceSlugs } from "@/lib/services";
import { PageHero } from "@/components/r/page";

type Props = { params: Promise<{ locale: string; category: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => serviceSlugs.map((category) => ({ locale, category })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, category } = await params;
  if (!hasLocale(routing.locales, locale) || !isServiceSlug(category)) return {};
  const t = await getTranslations({ locale, namespace: "services" });
  return { title: t(`${category}.name`), alternates: alternatesFor(locale as Locale, `/blog/category/${category}`) };
}

export default async function BlogCategoryPage({ params }: Props) {
  const { locale, category } = await params;
  if (!hasLocale(routing.locales, locale) || !isServiceSlug(category)) notFound();
  const t = await getTranslations();

  return (
    <>
      <PageHero crumb={t("nav.blog")} title={t(`services.${category}.name`)} />
      <section className="p-sec p-sec-tight">
        <div className="r-wrap">
          <p className="p-lead p-empty">{t("blog.empty")}</p>
          <p className="r-page-back">
            <a href={`/${locale}/blog`}>{t("nav.blog")}</a>
          </p>
        </div>
      </section>
    </>
  );
}
