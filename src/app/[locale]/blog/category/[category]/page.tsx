import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { alternatesFor } from "@/lib/site";
import { isServiceSlug, serviceSlugs } from "@/lib/services";
import Link from "next/link";
import { ArrowIcon, PageHero, Sec, SecHead, pad } from "@/components/r/page";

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
        eyebrow={<span className="e-note">{t("r.soon.label")}</span>}
        actions={
          <>
            <Link href={`/${locale}/services/${category}`} className="e-btn">
              <span>{t("cta.details")}</span>
              <ArrowIcon />
            </Link>
            <Link href={`/${locale}/blog`} className="e-link">
              <span>{t("nav.blog")}</span>
              <ArrowIcon />
            </Link>
          </>
        }
      />
      <Sec labelledBy="h-more" tight>
        <SecHead id="h-more" n={1} title={t("r.soon.topics")} />
        <ol className="e-rows e-rows-sm" data-stagger>
          {serviceSlugs
            .filter((s) => s !== category)
            .map((slug, i) => (
              <li key={slug} data-reveal>
                <Link href={`/${locale}/blog/category/${slug}`} className="e-row">
                  <span className="e-row-num">{pad(i + 1)}</span>
                  <span className="e-row-name" dir="ltr">
                    {t(`services.${slug}.name`)}
                  </span>
                  <span className="e-row-text">{t(`r.services.lines.${slug}`)}</span>
                  <span className="e-row-arrow">
                    <ArrowIcon size={20} />
                  </span>
                </Link>
              </li>
            ))}
        </ol>
      </Sec>
    </>
  );
}
