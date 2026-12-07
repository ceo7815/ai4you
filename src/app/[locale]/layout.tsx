import "@/styles/globals.css";
import "@/styles/f/base.css";
import "@/styles/f/ui.css";
import "@/styles/f/chrome.css";
import "@/styles/f/sections.css";
import "@/styles/f/blocks.css";
import "@/styles/f/pages.css";
import "@/styles/f/motion.css";
import "@/styles/f/hover.css";
import "@/styles/f/brands.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { preload } from "react-dom";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { localeDirection, routing, type Locale } from "@/i18n/routing";
import { siteUrl } from "@/lib/site";
import { Header } from "@/components/f/header";
import { Footer, WhatsAppFab } from "@/components/f/footer";
import { Reveal } from "@/components/f/reveal";
import { getCommon } from "@/lib/f/content";

/** 3.10: preload only the faces the first screen uses for the active locale. */
const firstFonts: Record<Locale, string[]> = {
  en: ["/fonts/schibsted-grotesk-latin.woff2", "/fonts/geist-latin.woff2"],
  ar: ["/fonts/plex-arabic-arabic-600.woff2", "/fonts/plex-arabic-arabic-400.woff2"],
};

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(siteUrl),
    title: { default: `${t("homeTitle")} · AI4U`, template: "%s · AI4U" },
    description: t("homeDescription"),
    applicationName: "AI4U",
    // Official mark/favicon still [TBC] in the spec; current icon is a temporary A mark.
    icons: { icon: "/icon.svg", apple: "/icon.png" },
    robots: process.env.NEXT_PUBLIC_NOINDEX === "1" ? { index: false, follow: false } : undefined,
    openGraph: { siteName: "AI4U", type: "website", images: ["/og.jpg"] },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  for (const href of firstFonts[locale]) preload(href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  const t = await getTranslations({ locale });
  const common = await getCommon(locale);
  const wa = t("whatsapp.prefill");

  return (
    <html lang={locale} dir={localeDirection[locale]} suppressHydrationWarning>
      <head>
        {/* Reveal styles only apply once JS is known to run; content stays visible without it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="f">
        <a href="#main" className="f-skip">
          {t("ui.skipToContent")}
        </a>
        <Header locale={locale} nav={common.nav} menu={common.menu} />
        <main id="main" tabIndex={-1} style={{ outline: "none" }}>
          {children}
        </main>
        <Footer locale={locale} common={common} wa={wa} />
        <WhatsAppFab wa={wa} label={t("whatsapp.floatLabel")} />
        <Reveal />
      </body>
    </html>
  );
}
