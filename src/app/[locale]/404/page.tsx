import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import NotFound from "../not-found";

/**
 * Static export writes this to /<locale>/404.html. Cloudflare Pages serves the nearest 404.html for a missing
 * path, so /en/anything and /ar/anything get the branded, localized page instead of the bare Next.js default.
 */
export const metadata: Metadata = { title: "404", robots: { index: false, follow: false } };

export default async function LocaleNotFoundPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return <NotFound />;
}
