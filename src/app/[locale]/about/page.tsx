import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { alternatesFor } from "@/lib/site";
import { serviceIcons, type ServiceSlug } from "@/lib/services";
import Link from "next/link";
import { ArrowIcon, CtaBand, PageHero, Sec, SecHead, pad } from "@/components/r/page";
import { OwnershipSection } from "@/components/r/home";

type Item = { title: string; text: string };
type What = Item & { slug: ServiceSlug };
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "nav" });
  return { title: t("about"), alternates: alternatesFor(locale as Locale, "/about") };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return null;
  const t = await getTranslations();
  const what = t.raw("about.what") as What[];
  const why = t.raw("about.why") as Item[];
  return (
    <>
      <PageHero crumb={t("r.nav.about")} title={t("about.heading")} lead={t("about.paragraph")} />
      <Sec labelledBy="h-what">
        <SecHead id="h-what" n={1} title={t("about.whatTitle")} />
        <ol className="e-rows" data-stagger>
          {what.map((item, i) => (
            <li key={item.slug} data-reveal>
              <Link href={`/${locale}/services/${item.slug}`} className="e-row">
                <span className="e-row-num">{pad(i + 1)}</span>
                <span className="e-row-name e-rows-mid">{item.title}</span>
                <span className="e-row-text">{item.text}</span>
                <span className="e-row-arrow">
                  <ArrowIcon size={22} />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </Sec>
      <Sec labelledBy="h-why" paper>
        <SecHead id="h-why" n={2} title={t("about.whyTitle")} />
        <ul className="e-cols" data-cols="3" data-stagger>
          {why.map((item, i) => (
            <li key={item.title} data-reveal>
              <span className="e-col-n">{pad(i + 1)}</span>
              <h3 className="e-h3">{item.title}</h3>
              <p className="e-body">{item.text}</p>
            </li>
          ))}
        </ul>
      </Sec>
      <OwnershipSection n={3} />
      <CtaBand heading={t("about.ctaHeading")} line={t("about.ctaLine")} />
    </>
  );
}
