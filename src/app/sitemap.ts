import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { alternatesFor, siteUrl } from "@/lib/site";
import { serviceSlugs } from "@/lib/services";
import { insightSlugs } from "@/lib/f/content";

/** Every public page (locale-agnostic paths). The 404 page is left out. */
const paths = [
  "/",
  "/about",
  "/services",
  ...serviceSlugs.map((slug) => `/services/${slug}`),
  "/how-we-work",
  "/case-studies",
  "/insights",
  ...insightSlugs.map((slug) => `/insights/${slug}`),
  "/contact",
  "/privacy",
  "/terms",
];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    routing.locales.map((locale) => {
      const { canonical, languages } = alternatesFor(locale, path);
      return { url: canonical ?? `${siteUrl}/${locale}`, alternates: { languages } };
    }),
  );
}
