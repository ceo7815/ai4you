import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { alternatesFor } from "@/lib/site";
import { serviceSlugs } from "@/lib/services";
import { PageHero } from "@/components/r/page";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "blog" });
  return { title: t("heading"), alternates: alternatesFor(locale as Locale, "/blog") };
}

/** 11: no articles until keyword research (spec 14, item 25). Categories link onward. */
export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return null;
  const t = await getTranslations();

  return (
    <>
      <PageHero crumb={t("nav.blog")} title={t("blog.heading")} />
      <section className="p-sec p-sec-tight">
        <div className="r-wrap">
          <ul className="p-chips" data-stagger>
            {serviceSlugs.map((slug) => (
              <li key={slug} data-reveal>
                <a href={`/${locale}/blog/category/${slug}`} dir="ltr" className="p-chip" data-magnetic>
                  {t(`services.${slug}.name`)}
                </a>
              </li>
            ))}
          </ul>
          <p className="p-lead p-empty">{t("blog.empty")}</p>
        </div>
      </section>
    </>
  );
}
