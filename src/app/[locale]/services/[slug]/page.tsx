import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { alternatesFor } from "@/lib/site";
import { isServiceSlug, serviceIcons, serviceSlugs, type ServiceSlug } from "@/lib/services";
import { cardImg, imgProps } from "@/lib/redesign";
import { Steps } from "@/components/ui/steps";
import Link from "next/link";
import { ArrowIcon, CtaBand, PageHero, SecHead, TalkButtons } from "@/components/r/page";
import { FaqSection } from "@/components/r/home";
import { Split } from "@/components/r/split";

type Example = { field: string; quote: string; answer: string };
type Step = { title: string; text: string };
type Faq = { q: string; a: string };

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => serviceSlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale) || !isServiceSlug(slug)) return {};
  const t = await getTranslations({ locale, namespace: "services" });
  return {
    title: t(`${slug}.name`),
    description: t(`${slug}.line`),
    alternates: alternatesFor(locale, `/services/${slug}`),
  };
}

export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale) || !isServiceSlug(slug)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations();
  const key = `servicePage.items.${slug as ServiceSlug}` as const;
  const Icon = serviceIcons[slug];
  const name = t(`services.${slug}.name`);
  const examples = t.raw(`${key}.examples`) as Example[];
  const steps = t.raw(`${key}.steps`) as Step[];
  const faq = t.raw(`${key}.faq`) as Faq[];

  return (
    <>
      <PageHero
        crumb={name}
        eyebrow={
          <>
            <Icon size={15} strokeWidth={2} aria-hidden />
            <span dir="ltr">{name}</span>
          </>
        }
        title={t(`services.${slug}.line`)}
        actions={<TalkButtons />}
        visual={
          <div className="p-frame" data-pointer-root>
            <div className="p-frame-img" data-depth="-12">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt=""
                {...imgProps(cardImg[slug], "(min-width: 960px) 40vw, 92vw")}
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <span className="p-frame-chip" data-depth="14">
              <span className="p-gcard-icon">
                <Icon size={20} strokeWidth={1.8} aria-hidden />
              </span>
              <span dir="ltr">{name}</span>
            </span>
            <span className="p-frame-dot" aria-hidden data-depth="22" />
          </div>
        }
      />

      <section className="p-sec p-sec-tint" aria-labelledby="h-problem">
        <div className="r-wrap p-statement">
          <h2 id="h-problem" className="p-label" data-reveal>
            <span className="p-ping" aria-hidden />
            {t("servicePage.problem")}
          </h2>
          <p className="p-statement-text" data-split>
            <Split text={t(`${key}.problem`)} />
          </p>
        </div>
      </section>

      <section className="p-sec" aria-labelledby="h-build">
        <div className="r-wrap p-build">
          <h2 id="h-build" className="r-h2" data-split>
            <Split text={t("servicePage.build")} />
          </h2>
          <div className="p-gcard p-build-card" data-reveal>
            <span className="p-gcard-icon">
              <Icon size={22} strokeWidth={1.8} aria-hidden />
            </span>
            <p>{t(`${key}.build`)}</p>
          </div>
        </div>
      </section>

      <section className="p-sec p-sec-tint">
        <div className="r-wrap">
          <ul className="p-grid p-grid-2" data-stagger>
            {examples.map((ex) => (
              <li key={ex.field} data-reveal>
                <article className="p-gcard p-quote p-card" data-tilt>
                  <span className="p-spot" aria-hidden />
                  <p className="p-label">{ex.field}</p>
                  <blockquote>“{ex.quote}”</blockquote>
                  <p>{ex.answer}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="p-sec">
        <div className="r-wrap">
          <Steps steps={steps} />
        </div>
      </section>

      <FaqSection title={t("r.faq.title")} items={faq} tint />

      <section className="p-sec" aria-labelledby="h-more">
        <div className="r-wrap">
          <SecHead id="h-more" title={t("r.services.title")} />
          <ul className="p-grid p-grid-4" data-stagger>
            {serviceSlugs
              .filter((s) => s !== slug)
              .map((s) => {
                const SIcon = serviceIcons[s];
                return (
                  <li key={s} data-reveal>
                    <Link href={`/${locale}/services/${s}`} className="p-gcard p-card" data-tilt>
                      <span className="p-gcard-icon">
                        <SIcon size={22} strokeWidth={1.8} aria-hidden />
                      </span>
                      <h3 dir="ltr">{t(`services.${s}.name`)}</h3>
                      <p className="p-topic-line">{t(`r.services.lines.${s}`)}</p>
                      <span className="p-gcard-link">
                        {t("cta.details")} <ArrowIcon size={15} />
                      </span>
                    </Link>
                  </li>
                );
              })}
          </ul>
        </div>
      </section>

      <CtaBand heading={t(`${key}.ctaHeading`)} line={t(`${key}.ctaLine`)} />
    </>
  );
}
