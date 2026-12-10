import { routing, type Locale } from "@/i18n/routing";

/** The site's one canonical origin (custom domain). No trailing slash. Used for canonical, hreflang, OG, sitemap and robots. */
export const siteUrl = "https://ai4u.ae";

/** Canonical and hreflang alternates for a locale-agnostic path such as "/" or "/about". */
export function alternatesFor(locale: Locale, path: string) {
  const suffix = path === "/" ? "" : path;
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = `${siteUrl}/${l}${suffix}`;
  languages["x-default"] = `${siteUrl}/${routing.defaultLocale}${suffix}`;
  return {
    canonical: `${siteUrl}/${locale}${suffix}`,
    languages,
  };
}
