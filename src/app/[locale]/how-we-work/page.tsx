import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { alternatesFor } from "@/lib/site";
import { CtaBand, PageHero, Sec, SecHead, pad } from "@/components/r/page";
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
      <PageHero crumb={t("nav.howWeWork")} title={t("howWeWork.heading")} lead={t("howWeWork.line")} />
      <Sec labelledBy="h-practice">
        <SecHead id="h-practice" n={1} title={t("howWeWork.practiceTitle")} />
        <ol className="e-cols" data-cols="3" data-stagger>
          {steps.map((step, i) => (
            <li key={step.title} data-reveal>
              <span className="e-col-big">{pad(i + 1)}</span>
              <h3 className="e-h3">{step.title}</h3>
              <p className="e-body">{step.text}</p>
            </li>
          ))}
        </ol>
      </Sec>
      <Sec labelledBy="h-values" paper>
        <SecHead id="h-values" n={2} title={t("howWeWork.valuesTitle")} />
        <ul className="e-cols" data-cols="4" data-stagger>
          {values.map((value, i) => (
            <li key={value.title} data-reveal>
              <span className="e-col-n">{pad(i + 1)}</span>
              <h3 className="e-h3">{value.title}</h3>
              <p className="e-body">{value.text}</p>
            </li>
          ))}
        </ul>
      </Sec>
      <ControlSection n={3} />
      <LastingSection n={4} />
      <CtaBand heading={t("howWeWork.ctaHeading")} line={t("howWeWork.ctaLine")} />
    </>
  );
}
