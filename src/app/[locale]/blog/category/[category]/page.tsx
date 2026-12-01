import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { alternatesFor } from "@/lib/site";
import { isServiceSlug, serviceSlugs } from "@/lib/services";
import Link from "next/link";
import { ArrowIcon, PageHero, SecHead } from "@/components/r/page";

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
      <PageHero
        crumb={t("nav.blog")}
        title={t(`services.${category}.name`)}
        lead={t("r.soon.blog")}
        eyebrow={t("r.soon.label")}
        actions={
          <>
            <Link href={`/${locale}/services/${category}`} className="r-btn r-btn-primary">
              <span>{t("cta.details")}</span> <ArrowIcon />
            </Link>
            <Link href={`/${locale}/blog`} className="r-btn r-btn-glass">
              {t("nav.blog")}
            </Link>
          </>
        }
      />
      <section className="p-sec p-sec-tight" aria-labelledby="h-more">
        <div className="r-wrap">
          <SecHead id="h-more" title={t("r.soon.topics")} />
          <ul className="p-chips" data-stagger>
            {serviceSlugs
              .filter((s) => s !== category)
              .map((slug) => (
                <li key={slug} data-reveal>
                  <Link href={`/${locale}/blog/category/${slug}`} dir="ltr" className="p-chip">
                    {t(`services.${slug}.name`)}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>
    </>
  );
}
