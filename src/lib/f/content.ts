import { getMessages } from "next-intl/server";
import type { ServiceSlug } from "@/lib/services";
import type { Locale } from "@/i18n/routing";

/**
 * Content for the Figma "AI4U Website" build. Every string lives in messages/<locale>.json under "f",
 * generated from the Figma file (English copy 1:1). Arabic: approved strings where the English matches,
 * otherwise a visible [يُستكمل: ...] placeholder (AGENTS.md 3.4).
 */
export type Cta = { q?: string; label?: string; note?: string } | null;
export type Item = Record<string, string | undefined>;
export type Block = { k: string; text?: string; items?: string[]; n?: string; title?: string };
export type Section = {
  type: string;
  bg?: string | null;
  kind?: string;
  compact?: boolean;
  index?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  sub?: string;
  note?: string | null;
  meta?: string;
  img?: string;
  status?: string;
  dark?: boolean;
  buttons?: string[];
  items?: Item[];
  cta?: Cta;
  action?: string;
  body?: string;
  text?: string;
  lead?: string;
  motto?: { label: string; text: string; button?: string };
  build?: { label: string; title: string; text: string; items: string[] };
  lang?: { title: string; text: string };
  filters?: string[];
  blocks?: Block[];
  toc?: { index: string; label: string; items: string[] };
  tocLabel?: string;
  intro2?: Block[];
  sections?: { n: string; title: string; blocks: Block[] }[];
  direct?: Item[];
  formNote?: string;
  form?: { title: string; note: string; labels: string[]; placeholders: string[]; send: string };
  [key: string]: unknown;
};
export type Common = {
  nav: Record<"services" | "howWeWork" | "caseStudies" | "insights" | "about" | "talk" | "en" | "ar", string>;
  trust: { icon: string; text: string }[];
  hub: { label: string; tag: string; nodes: string[] };
  menu: { eyebrow: string; meta: string; items: { title: string; desc: string }[]; motto: string; viewAll: string; online: string };
  footer: Record<string, string> & { services: string[]; company: string[] };
  contents: string;
};

export type PageKey =
  | "home"
  | "services"
  | ServiceSlug
  | "about"
  | "how-we-work"
  | "case-studies"
  | "insights"
  | "article"
  | "contact"
  | "privacy"
  | "terms";

async function fMessages(locale: string) {
  const m = (await getMessages({ locale: locale as Locale })) as unknown as { f: { common: Common; pages: Record<string, Section[]> } };
  return m.f;
}

export async function getCommon(locale: string): Promise<Common> {
  return (await fMessages(locale)).common;
}

export async function getPage(locale: string, page: PageKey): Promise<Section[]> {
  return (await fMessages(locale)).pages[page] ?? [];
}

/** Insights: slugs are English in both locales (AGENTS.md 4). Only the first article has a body in the Figma. */
export const insightSlugs = ["practical-ways-to-use-ai", "building-an-ai-roadmap", "ai-business-content-creation"] as const;
export type InsightSlug = (typeof insightSlugs)[number];

/** Service order in the Figma matches serviceSlugs. */
export const serviceImg: Record<ServiceSlug, string> = {
  "ai-agents": "svc-agents",
  "conversational-ai": "svc-conversational",
  "ai-video-content": "svc-video",
  "ai-systems-automation": "svc-systems",
  "ai-strategy-consulting": "svc-strategy",
};
