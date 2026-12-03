import type { CSSProperties, ReactNode } from "react";
import { Icon } from "./icon";
import { Rich } from "./rich";
import { isExternal } from "@/lib/f/links";

export function Eyebrow({ index, label, as: Tag = "p" }: { index?: string; label?: string; as?: "p" | "div" }) {
  if (!label) return null;
  return (
    <Tag className="f-eyebrow f-label">
      {index ? <span className="f-mono f-eyebrow__i">{index}</span> : null}
      <span className="f-eyebrow__dash" aria-hidden />
      <span>
        <Rich text={label} />
      </span>
    </Tag>
  );
}

/** Figma "Section Header": eyebrow + title on the start side, intro text on the end side. */
export function Head({ index, eyebrow, title, intro, center }: { index?: string; eyebrow?: string; title?: string; intro?: string; center?: boolean }) {
  return (
    <div className="f-head" data-r style={center ? { textAlign: "center", alignItems: "center" } : undefined}>
      <div className="f-head__main">
        <Eyebrow index={index} label={eyebrow} />
        {title ? (
          <h2 className="f-h2">
            <Rich text={title} />
          </h2>
        ) : null}
      </div>
      {intro ? (
        <p className="f-p f-head__intro">
          <Rich text={intro} />
        </p>
      ) : null}
    </div>
  );
}

type BtnKind = "primary" | "glass" | "white" | "sky" | "ghost";
export function Btn({ href, kind = "primary", children, icon, className }: { href: string; kind?: BtnKind; children: ReactNode; icon?: string; className?: string }) {
  const ext = isExternal(href);
  return (
    <a href={href} className={`f-btn f-btn--${kind}${className ? ` ${className}` : ""}`} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {icon ? <Icon name={icon} size={18} /> : null}
      <span>{children}</span>
      {!icon ? <Icon name="Arrow Right" size={18} /> : null}
    </a>
  );
}

export function Corners({ dark, inset }: { dark?: boolean; inset?: boolean }) {
  return <span className={`f-corners${dark ? " f-corners--dark" : ""}${inset ? " f-corners--in" : ""}`} aria-hidden />;
}

/** Section shell: background fill, dot grid with radial fade, glows and the top divider with ticks. */
export function Sec({ bg, dark, children, id, pt, pb, glow = true, divider = true, label, className }: { bg?: string | null; dark?: boolean; children: ReactNode; id?: string; pt?: number; pb?: number; glow?: boolean; divider?: boolean; label?: string; className?: string }) {
  const style: CSSProperties & Record<string, string> = {};
  if (bg) style.background = bg;
  if (pt !== undefined) style["--pt"] = `${pt}px`;
  if (pb !== undefined) style["--pb"] = `${pb}px`;
  return (
    <section id={id} className={`f-sec${dark ? " f-dark" : ""}${className ? ` ${className}` : ""}`} style={style} aria-label={label}>
      <div className="f-sec__bg" aria-hidden>
        {glow ? (
          <>
            <span className="f-glow f-glow--sky" style={{ width: 720, height: 720, insetInlineEnd: -260, top: -220 }} />
            <span className="f-glow f-glow--deep" style={{ width: 640, height: 640, insetInlineStart: -240, bottom: -260 }} />
          </>
        ) : null}
      </div>
      {divider ? (
        <div className="f-wrap f-sec__top" aria-hidden>
          <span className="f-divider" />
        </div>
      ) : null}
      <div className="f-wrap">
        <div className="f-sec__inner">{children}</div>
      </div>
    </section>
  );
}

/** Figma "Web/Section CTA": question + action, a pill on desktop and a centred card on mobile. */
export function SectionCta({ q, label, href }: { q?: string; label?: string; href: string }) {
  if (!label) return null;
  return (
    <div className="f-scta" data-r>
      <div className="f-scta__box">
        {q ? (
          <p className="f-p f-scta__q">
            <Rich text={q} />
          </p>
        ) : null}
        <Btn href={href} kind="white">
          {label}
        </Btn>
      </div>
    </div>
  );
}

export function Status({ label, dark }: { label: string; dark?: boolean }) {
  return (
    <span className={`f-status${dark ? " f-status--dark" : ""}`}>
      <span className="f-status__dot" aria-hidden />
      {label}
    </span>
  );
}
