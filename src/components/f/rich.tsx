import { Fragment, type ReactNode } from "react";

/**
 * Renders Figma copy with its inline styles: <hl> (deep blue accent), <a1> (sky link text),
 * visible [PLACEHOLDER] markers (amber, AGENTS.md 3.4) and phone numbers kept LTR (AGENTS.md 1.13).
 */
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
const TOKEN = /(<hl>[\s\S]*?<\/hl>|<a1>[\s\S]*?<\/a1>|\[[A-Z][A-Z0-9 :,\-]+\]|\[يُستكمل:[^\]]*\]|\+971[\d ]{6,}\d|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|\n)/g;

export function Rich({ text }: { text?: string | null }): ReactNode {
  if (!text) return null;
  const parts = text.split(TOKEN).filter((p) => p !== "");
  return parts.map((p, i) => {
    if (p === "\n") return <br key={i} />;
    if (p.startsWith("<hl>")) return <span key={i} className="f-hl">{p.slice(4, -5)}</span>;
    if (p.startsWith("<a1>")) return <span key={i} className="f-a1">{p.slice(4, -5)}</span>;
    if (p.startsWith("[يُستكمل")) return <span key={i} className="f-tbc" dir="rtl">{p}</span>;
    if (/^\[[A-Z]/.test(p)) return <span key={i} className="f-ph">{p}</span>;
    if (p.startsWith("+971")) return <span key={i} dir="ltr" className="f-ltr">{p}</span>;
    if (EMAIL.test(p)) return <a key={i} href={`mailto:${p}`} dir="ltr">{p}</a>;
    return <Fragment key={i}>{p}</Fragment>;
  });
}

export const plain = (s?: string | null) => (s ?? "").replace(/<\/?(hl|a1)>/g, "");
