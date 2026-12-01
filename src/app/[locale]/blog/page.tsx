import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { alternatesFor } from "@/lib/site";
import { serviceSlugs } from "@/lib/services";
import Link from "next/link";
import { ArrowIcon, CtaBand, PageHero, Sec, SecHead, pad } from "@/components/r/page";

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
      <PageHero
        crumb={t("nav.blog")}
        title={t("blog.heading")}
        lead={t("r.soon.blog")}
        eyebrow={<span className="e-note">{t("r.soon.label")}</span>}
      />
      <Sec labelledBy="h-topics" tight>
        <SecHead id="h-topics" n={1} title={t("r.soon.topics")} />
        <ol className="e-rows" data-stagger>
          {serviceSlugs.map((slug, i) => (
            <li key={slug} data-reveal>
              <Link href={`/${locale}/blog/category/${slug}`} className="e-row">
                <span className="e-row-num">{pad(i + 1)}</span>
                <span className="e-row-name" dir="ltr">
                  {t(`services.${slug}.name`)}
                </span>
                <span className="e-row-text">{t(`r.services.lines.${slug}`)}</span>
                <span className="e-row-arrow">
                  <ArrowIcon size={22} />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </Sec>
      <CtaBand heading={t("r.cta.title")} line={t("r.cta.sub")} />
    </>
  );
}
