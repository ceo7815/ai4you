import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { alternatesFor } from "@/lib/site";
import { CtaBand, Orbit, PageHero, SecHead } from "@/components/r/page";
import { ControlSection, LastingSection } from "@/components/r/home";

type Step = { title: string; text: string };
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "nav" });
  return { title: t("howWeWork"), alternates: alternatesFor(locale as Locale, "/how-we-work") };
}

export default async function HowWeWorkPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return null;
  const t = await getTranslations();
  const steps = t.raw("howWeWork.steps") as Step[];
  const values = t.raw("howWeWork.values") as Step[];

  return (
    <>
      <PageHero crumb={t("nav.howWeWork")} title={t("howWeWork.heading")} lead={t("howWeWork.line")} visual={<Orbit id="how-orb" />} />

      <section data-scrub-root className="p-sec" aria-labelledby="h-practice">
        <div className="r-wrap">
          <SecHead id="h-practice" title={t("howWeWork.practiceTitle")} />
          <div className="p-tl">
            <span className="p-tl-line" aria-hidden>
              <span data-progress data-scrub data-axis="y" />
            </span>
            <ol className="p-tl-list" data-stagger>
              {steps.map((step, i) => (
                <li key={step.title} data-reveal className="p-tl-item">
                  <span className="p-tl-node" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <article className="p-gcard p-card" data-tilt>
                    <span className="p-spot" aria-hidden />
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="p-sec p-sec-tint" aria-labelledby="h-values">
        <div className="r-wrap">
          <SecHead id="h-values" title={t("howWeWork.valuesTitle")} />
          <ul className="p-grid p-grid-2" data-stagger>
            {values.map((value, i) => (
              <li key={value.title} data-reveal>
                <article className="p-gcard p-card" data-tilt>
                  <span className="p-spot" aria-hidden />
                  <span className="p-gcard-num" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ControlSection />
      <LastingSection />
      <CtaBand heading={t("howWeWork.ctaHeading")} line={t("howWeWork.ctaLine")} />
    </>
  );
}
