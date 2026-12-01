import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { alternatesFor } from "@/lib/site";
import { isServiceSlug, serviceIcons, serviceSlugs, type ServiceSlug } from "@/lib/services";
import { Accordion } from "@/components/ui/accordion";
import { Steps } from "@/components/ui/steps";
import Link from "next/link";
import { ArrowIcon, CtaBand, Label, PageHero, Sec, SecHead, TalkButtons, pad } from "@/components/r/page";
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
  const name = t(`services.${slug}.name`);
  const examples = t.raw(`${key}.examples`) as Example[];
  const steps = t.raw(`${key}.steps`) as Step[];
  const faq = t.raw(`${key}.faq`) as Faq[];
  const idx = serviceSlugs.indexOf(slug);

  return (
    <>
      <PageHero
        crumb={name}
        eyebrow={
          <>
            <span dir="ltr">
              {pad(idx + 1)} / {pad(serviceSlugs.length)}
            </span>{" "}
            <span dir="ltr">{name}</span>
          </>
        }
        title={t(`services.${slug}.line`)}
        actions={<TalkButtons />}
      />

      <Sec labelledBy="h-problem">
        <div className="e-state">
          <p className="e-label" data-reveal>
            <span className="e-num">01</span>
            <span className="e-label-txt" id="h-problem">
              {t("servicePage.problem")}
            </span>
          </p>
          <div className="e-state-main">
            <p className="e-statement e-statement-long" data-split>
              <Split text={t(`${key}.problem`)} />
            </p>
          </div>
        </div>
      </Sec>

      <Sec labelledBy="h-build" paper>
        <div className="e-build">
          <Label n={2} />
          <div className="e-head-main">
            <h2 id="h-build" className="e-h2" data-split>
              <Split text={t("servicePage.build")} />
            </h2>
            <p className="e-build-text" data-reveal>
              {t(`${key}.build`)}
            </p>
          </div>
        </div>
      </Sec>

      <Sec>
        <div className="e-head">
          <Label n={3} />
        </div>
        <ul className="e-quotes" data-stagger>
          {examples.map((ex) => (
            <li key={ex.field} data-reveal>
              <article className="e-quote">
                <p className="e-mono">{ex.field}</p>
                <blockquote>{ex.quote}</blockquote>
                <p className="e-body">{ex.answer}</p>
              </article>
            </li>
          ))}
        </ul>
      </Sec>

      <Sec labelledBy="h-steps" paper>
        <SecHead id="h-steps" n={4} title={t("howWeWork.practiceTitle")} />
        <Steps steps={steps} />
      </Sec>

      <FaqSection n={5} title={t("r.faq.title")} items={faq} />

      <Sec labelledBy="h-more">
        <SecHead id="h-more" n={6} title={t("r.services.title")} />
        <ol className="e-rows e-rows-sm" data-stagger>
          {serviceSlugs
            .filter((s) => s !== slug)
            .map((s) => (
              <li key={s} data-reveal>
                <Link href={`/${locale}/services/${s}`} className="e-row">
                  <span className="e-row-num">{pad(serviceSlugs.indexOf(s) + 1)}</span>
                  <span className="e-row-name" dir="ltr">
                    {t(`services.${s}.name`)}
                  </span>
                  <span className="e-row-text">{t(`r.services.lines.${s}`)}</span>
                  <span className="e-row-arrow">
                    <ArrowIcon size={20} />
                  </span>
                </Link>
              </li>
            ))}
        </ol>
      </Sec>

      <CtaBand heading={t(`${key}.ctaHeading`)} line={t(`${key}.ctaLine`)} />
    </>
  );
}
