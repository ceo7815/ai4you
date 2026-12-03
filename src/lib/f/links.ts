import { whatsappHref } from "@/lib/whatsapp";
import { insightSlugs, type InsightSlug } from "@/lib/f/content";

/** Figma hrefs are locale-agnostic ("/contact") or "wa" for WhatsApp. */
export function link(locale: string, href: string | undefined, waText: string): string {
  if (!href) return `/${locale}`;
  if (href === "wa") return whatsappHref(waText);
  if (href.startsWith("http")) return href;
  return `/${locale}${href === "/" ? "" : href}`;
}

export const isExternal = (href: string) => href.startsWith("http");

/** Insight cards carry their image key; it maps 1:1 to the article slug. */
const insightByImg: Record<string, InsightSlug> = {
  "insight-use-cases": insightSlugs[0],
  "insight-strategy": insightSlugs[1],
  "insight-content": insightSlugs[2],
};
export const insightHref = (locale: string, img?: string) => `/${locale}/insights/${insightByImg[img ?? ""] ?? insightSlugs[0]}`;

/** Our Services rows/cards: icon name per service slug (Figma row 02 carries a stray "Arrow Right"). */
export const serviceIcon: Record<string, string> = {
  "ai-agents": "Agents",
  "conversational-ai": "Conversational",
  "ai-video-content": "Video",
  "ai-systems-automation": "Systems",
  "ai-strategy-consulting": "Strategy",
};
