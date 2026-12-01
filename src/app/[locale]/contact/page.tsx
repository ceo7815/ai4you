import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { alternatesFor } from "@/lib/site";
import { serviceSlugs } from "@/lib/services";
import { whatsappHref } from "@/lib/whatsapp";
import { ContactForm, type FormCopy } from "@/components/forms/contact-form";
import { PageHero, Sec, WhatsAppGlyph, pad } from "@/components/r/page";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale });
  return { title: t("contact.heading"), description: t("contact.paragraph"), alternates: alternatesFor(locale as Locale, "/contact") };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return null;
  const t = await getTranslations();
  const after = t.raw("contact.after") as { title: string; text: string }[];
  const form: FormCopy = {
    name: t("form.fullName"),
    phone: t("form.phone"),
    prefix: t("form.phonePrefix"),
    business: t("form.business"),
    interest: t("form.interest"),
    notSure: t("form.notSure"),
    message: t("form.message"),
    note: t("form.note"),
    send: t("cta.send"),
    sending: t("form.sending"),
    errorRequired: t("form.errorRequired"),
    errorPhone: t("form.errorPhone"),
    errorServer: t("form.errorServer"),
    options: [
      ...serviceSlugs.map((slug) => ({ value: slug, label: t(`services.${slug}.name`) })),
      { value: "not-sure", label: t("form.notSure") },
    ],
    successTitle: t("contact.afterTitle"),
    success: after,
  };

  return (
    <>
      <PageHero crumb={t("r.nav.letsTalk")} title={t("contact.heading")} lead={t("contact.paragraph")} />
      <Sec tight>
        <div className="e-contact">
          <div className="e-panel e-ticks e-form" data-reveal>
            <ContactForm copy={form} locale={locale} withMessage />
          </div>
          <aside data-reveal style={{ ["--i" as string]: 1 }}>
            <p className="e-label e-side-h">
              <span className="e-num">01</span>
              <span className="e-label-txt">{t("contact.afterTitle")}</span>
            </p>
            <ol className="e-after" data-stagger>
              {after.map((step, i) => (
                <li key={step.title} data-reveal>
                  <span className="e-row-num">{pad(i + 1)}</span>
                  <div>
                    <p className="e-after-t">{step.title}</p>
                    <p className="e-body">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="e-now">
              <p className="e-after-t">{t("contact.talkTitle")}</p>
              <a href={whatsappHref(t("whatsapp.prefill"))} className="e-link" target="_blank" rel="noopener noreferrer">
                <WhatsAppGlyph />
                <span>{t("cta.whatsapp")}</span>
              </a>
              {/* Phone, email and office stay hidden until Thomas supplies them ([חסר]). */}
            </div>
          </aside>
        </div>
      </Sec>
    </>
  );
}
