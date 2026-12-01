import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { alternatesFor, siteUrl } from "@/lib/site";
import { serviceSlugs } from "@/lib/services";
import { HeroVisual } from "@/components/r/hero-visual";
import {
  CasesSection,
  CompareSection,
  ControlSection,
  ExperienceSection,
  FaqSection,
  HowSection,
  InsightsSection,
  LastingSection,
  Marquee,
  OwnershipSection,
  ServicesSection,
  TalkBand,
} from "@/components/r/home";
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
  const labels = Object.fromEntries(serviceSlugs.map((s) => [s, t(`services.${s}.name`)]));

  return (
    <>
      <section data-hero className="r-hero p-hero" aria-labelledby="h-hero">
        <div className="p-aurora" aria-hidden>
          <i />
          <i />
          <i />
        </div>
        <HeroVisual labels={labels} caption={t("r.hero.tiles")} />
        <div className="r-wrap r-hero-grid">
          <div className="r-hero-copy">
            <h1 id="h-hero" className="r-h1 p-split-load">
              <Split text={t("r.hero.title")} />
            </h1>
            <p className="r-hero-sub p-load" style={{ ["--d" as string]: "380ms" }}>
              {t("r.hero.sub")}
            </p>
            <div className="r-hero-btns p-load" style={{ ["--d" as string]: "520ms" }}>
              <a href="#talk" className="r-btn r-btn-primary">
                <span>{t("r.hero.talk")}</span> <ArrowRight size={16} className="r-btn-ico rtl:-scale-x-100" aria-hidden />
              </a>
              <a href="#services" className="r-btn r-btn-glass">
                {t("r.hero.explore")}
              </a>
            </div>
          </div>
        </div>
      </section>
      <Marquee items={serviceSlugs.map((s) => labels[s] ?? s)} />
      <ServicesSection />
      <ExperienceSection />
      <CompareSection />
      <HowSection />
      <ControlSection />
      <CasesSection />
      <LastingSection />
      <OwnershipSection />
      <InsightsSection />
      <FaqSection title={t("r.faq.title")} items={t.raw("home.faq") as { q: string; a: string }[]} tint />
      <TalkBand />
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
