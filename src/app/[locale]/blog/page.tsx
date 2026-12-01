import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { alternatesFor } from "@/lib/site";
import Link from "next/link";
import { serviceIcons, serviceSlugs } from "@/lib/services";
import { ArrowIcon, CtaBand, PageHero, SecHead } from "@/components/r/page";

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
      <PageHero crumb={t("nav.blog")} title={t("blog.heading")} lead={t("r.soon.blog")} eyebrow={t("r.soon.label")} />
      <section className="p-sec p-sec-tight" aria-labelledby="h-topics">
        <div className="r-wrap">
          <SecHead id="h-topics" title={t("r.soon.topics")} />
          <ul className="p-grid p-grid-3" data-stagger>
            {serviceSlugs.map((slug) => {
              const Icon = serviceIcons[slug];
              return (
                <li key={slug} data-reveal>
                  <Link href={`/${locale}/blog/category/${slug}`} className="p-gcard p-card" data-tilt>
                    <span className="p-gcard-icon">
                      <Icon size={22} strokeWidth={1.8} aria-hidden />
                    </span>
                    <h3 dir="ltr">{t(`services.${slug}.name`)}</h3>
                    <p className="p-topic-line">{t(`r.services.lines.${slug}`)}</p>
                    <span className="p-gcard-link">
                      {t("r.soon.label")} <ArrowIcon size={15} />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <CtaBand heading={t("r.cta.title")} line={t("r.cta.sub")} />
    </>
  );
}
