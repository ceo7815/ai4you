import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { getPage, insightSlugs, type InsightSlug, type Section } from "@/lib/f/content";
import { FPage, fMeta } from "@/components/f/page";

type Props = { params: Promise<{ locale: string; slug: string }> };
const isInsight = (s: string): s is InsightSlug => (insightSlugs as readonly string[]).includes(s);

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => insightSlugs.map((slug) => ({ locale, slug })));
}

/**
 * The Figma file has one full article (the first slug). The other two reuse its layout with their card copy
 * and a visible body placeholder until the article text is supplied.
 */
async function sectionsFor(locale: string, slug: InsightSlug): Promise<Section[]> {
  const article = await getPage(locale, "article");
  const i = insightSlugs.indexOf(slug);
  if (i === 0) return article;
  const list = (await getPage(locale, "insights")).find((s) => s.type === "insightsList");
  const card = list?.items?.[i] ?? {};
  const [hero = { type: "hero" }, body = { type: "article" }, related = { type: "related" }, cta = { type: "cta" }] = article;
  const ph = locale === "ar" ? "[يُستكمل: ARTICLE BODY]" : "[TBC: ARTICLE BODY]";
  const eyebrowBase = String(hero.eyebrow ?? "").split("·")[0]?.trim() ?? "";
  const metaRest = String(hero.meta ?? "").split("·").slice(1).join("·");
  const others = (list?.items ?? []).filter((_, j) => j !== i).map((c) => ({ img: c.img, tag: c.tag, title: c.title, link: c.link }));
  return [
    { ...hero, type: "hero", eyebrow: `${eyebrowBase}  ·  ${card.tag ?? ""}`, title: card.title, sub: card.excerpt, meta: `${card.time ?? ""}  ·${metaRest}` },
    { ...body, img: card.img, toc: undefined, blocks: [{ k: "closing", text: ph }] },
    { ...related, items: others },
    cta,
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale) || !isInsight(slug)) return {};
  return fMeta(locale, "article", `/insights/${slug}`, await sectionsFor(locale, slug));
}

export default async function InsightPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale) || !isInsight(slug)) notFound();
  return <FPage locale={locale} page="article" sections={await sectionsFor(locale, slug)} />;
}
