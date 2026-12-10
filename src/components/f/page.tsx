import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Sections } from "./sections";
import type { Ctx } from "./hero";
import { getCommon, getPage, type PageKey, type Section } from "@/lib/f/content";
import { plain } from "./rich";
import { alternatesFor } from "@/lib/site";
import type { Locale } from "@/i18n/routing";

/** Strings the contact form needs on the client (no NextIntlClientProvider in the layout). */
async function formStrings(locale: string): Promise<Ctx["form"]> {
  const t = await getTranslations({ locale: locale as Locale, namespace: "form" });
  return {
    sending: t("sending"),
    errorRequired: t("errorRequired"),
    errorPhone: t("errorPhone"),
    errorServer: t("errorServer"),
    errorEmail: t("errorEmail"),
    success: t("success"),
  };
}

export async function ctxFor(locale: string, page: string): Promise<Ctx> {
  const t = await getTranslations({ locale: locale as Locale, namespace: "whatsapp" });
  return { locale, page, wa: t("prefill"), common: await getCommon(locale), form: page === "contact" ? await formStrings(locale) : undefined };
}

export async function FPage({ locale, page, sections, h1Key }: { locale: string; page: PageKey; sections?: Section[]; h1Key?: string }) {
  setRequestLocale(locale as Locale);
  const data = sections ?? (await getPage(locale, page));
  const ctx = await ctxFor(locale, h1Key ?? page);
  return <Sections sections={data} ctx={ctx} />;
}

export async function fMeta(locale: string, page: PageKey, path: string, sections?: Section[]): Promise<Metadata> {
  const data = sections ?? (await getPage(locale, page));
  const hero = data?.[0];
  const title = plain(hero?.title);
  const description = plain(hero?.sub);
  const alternates = alternatesFor(locale as Locale, path);
  return {
    title: page === "home" ? { absolute: `AI4U · ${title}` } : title,
    description,
    alternates,
    openGraph: { title, description, url: alternates.canonical, siteName: "AI4U", type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "AI4U" }] },
    twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  };
}
