import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { alternatesFor } from "@/lib/site";
import { serviceIcons, type ServiceSlug } from "@/lib/services";
import { CtaBand, Orbit, PageHero, SecHead } from "@/components/r/page";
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
      <PageHero crumb={t("r.nav.about")} title={t("about.heading")} lead={t("about.paragraph")} visual={<Orbit id="about-orb" />} />

      <section className="p-sec" aria-labelledby="h-what">
        <div className="r-wrap">
          <SecHead id="h-what" title={t("about.whatTitle")} />
          <ul className="p-grid p-grid-3" data-stagger>
            {what.map((item) => {
              const Icon = serviceIcons[item.slug];
              return (
                <li key={item.slug} data-reveal>
                  <Link href={`/${locale}/services/${item.slug}`} className="p-gcard p-card" data-tilt>
                    <span className="p-spot" aria-hidden />
                    <span className="p-gcard-icon">
                      <Icon size={22} strokeWidth={1.8} aria-hidden />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <span className="p-gcard-link">
                      {t("cta.details")} <ArrowRight size={15} className="r-btn-ico rtl:-scale-x-100" aria-hidden />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="p-sec p-sec-tint" aria-labelledby="h-why">
        <div className="r-wrap">
          <SecHead id="h-why" title={t("about.whyTitle")} />
          <ul className="p-grid p-grid-3" data-stagger>
            {why.map((item, i) => (
              <li key={item.title} data-reveal>
                <article className="p-gcard p-card" data-tilt>
                  <span className="p-spot" aria-hidden />
                  <span className="p-gcard-num" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <OwnershipSection />
      <CtaBand heading={t("about.ctaHeading")} line={t("about.ctaLine")} />
    </>
  );
}
