import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { alternatesFor, siteUrl } from "@/lib/site";
import { serviceSlugs } from "@/lib/services";
import {
  CasesSection,
  CompareSection,
  ControlSection,
  ExperienceSection,
  FaqSection,
  HowSection,
  InsightsSection,
  LastingSection,
  OwnershipSection,
  ServicesSection,
} from "@/components/r/home";
import { ArrowIcon, CtaBand, pad } from "@/components/r/page";
import { Split } from "@/components/r/split";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "r.hero" });
  return {
    title: { absolute: `${t("title")} · AI4U` },
    description: t("sub"),
    alternates: alternatesFor(locale as Locale, "/"),
    openGraph: {
      title: t("title"),
      description: t("sub"),
      url: `${siteUrl}/${locale}`,
      type: "website",
      images: ["/og.jpg"],
    },
    twitter: { card: "summary_large_image", title: t("title"), description: t("sub"), images: ["/og.jpg"] },
  };
}

export default async function HomePage() {
  const t = await getTranslations();
  const faq = t.raw("home.faq") as { q: string; a: string }[];

  return (
    <>
      <section data-hero className="e-hero" aria-labelledby="h-hero">
        <div className="r-wrap">
          <ol className="e-hero-meta e-mono p-load" aria-label={t("r.hero.tiles")}>
            {serviceSlugs.map((s, i) => (
              <li key={s}>
                <span>{pad(i + 1)}</span>
                <span dir="ltr">{t(`services.${s}.name`)}</span>
              </li>
            ))}
          </ol>
          <h1 id="h-hero" className="e-display p-split-load">
            <Split text={t("r.hero.title")} />
          </h1>
          <div className="e-hero-foot">
            <p className="e-lead p-load" style={{ ["--d" as string]: "520ms" }}>
              {t("r.hero.sub")}
            </p>
            <div className="e-actions p-load" style={{ ["--d" as string]: "640ms" }}>
              <a href="#talk" className="e-btn">
                <span>{t("r.hero.talk")}</span>
                <ArrowIcon />
              </a>
              <a href="#services" className="e-link">
                <span>{t("r.hero.explore")}</span>
                <ArrowIcon />
              </a>
            </div>
          </div>
        </div>
      </section>
      <ServicesSection n={1} />
      <ExperienceSection n={2} />
      <CompareSection n={3} />
      <HowSection n={4} />
      <ControlSection n={5} />
      <CasesSection n={6} />
      <LastingSection n={7} />
      <OwnershipSection n={8} />
      <InsightsSection n={9} />
      <FaqSection n={10} title={t("r.faq.title")} items={faq} />
      <CtaBand heading={t("r.cta.title")} line={t("r.cta.sub")} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "AI4U",
            url: siteUrl,
            description: t("r.hero.sub"),
          }),
        }}
      />
    </>
  );
}
