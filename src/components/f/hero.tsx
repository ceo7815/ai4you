import type { CSSProperties } from "react";
import { Icon } from "./icon";
import { Rich } from "./rich";
import { Hub } from "./hub";
import { Btn, Status } from "./ui";
import { ContactForm } from "./contact-form";
import type { Common, Section } from "@/lib/f/content";
import { link } from "@/lib/f/links";

/** Figma hero h1 sizes per page (desktop); mobile is 38/42 everywhere. */
const h1: Record<string, [number, number]> = {
  home: [68, 72], about: [56, 62], "how-we-work": [60, 66], article: [60, 66], contact: [58, 64], service: [58, 64],
};

export type Ctx = { locale: string; wa: string; page: string; common: Common; form?: FormStrings };
export type FormStrings = { sending: string; errorRequired: string; errorPhone: string; errorEmail: string; errorServer: string; success: string };

export function Hero({ s, ctx }: { s: Section; ctx: Ctx }) {
  const [size, lh] = h1[ctx.page] ?? [64, 70];
  const style = { "--h1": `${size}px`, "--h1-lh": `${lh}px` } as CSSProperties;
  const hrefs = (s.hrefs as string[] | undefined) ?? [];
  const kind = s.kind ?? "text";
  const copy = (
    <div className="f-hero__copy" data-r>
      <p className="f-pill f-label">
        <span className="f-pill__dot" aria-hidden />
        <Rich text={s.eyebrow} />
      </p>
      <h1 className="f-h1" style={style}>
        <Rich text={s.title} />
      </h1>
      {s.sub ? (
        <p className="f-lead">
          <Rich text={s.sub} />
        </p>
      ) : null}
      {kind === "contact" && s.direct ? (
        <div className="f-direct">
          {s.direct.map((d, i) => {
            const href =
              d.icon === "Social Whatsapp"
                ? link(ctx.locale, "wa", ctx.wa)
                : d.icon === "Mail" && d.value && !String(d.value).startsWith("[")
                  ? `mailto:${d.value}`
                  : undefined;
            const inner = (
              <>
                <span className="f-chip" aria-hidden>
                  <Icon name={d.icon} size={20} />
                </span>
                <span className="f-dcard__txt">
                  <span className="f-dcard__l">{d.label}</span>
                  <span className="f-dcard__v">
                    <Rich text={d.value} />
                  </span>
                </span>
              </>
            );
            return href ? (
              <a
                key={i}
                className="f-dcard"
                href={href}
                {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              >
                {inner}
              </a>
            ) : (
              <div key={i} className="f-dcard">
                {inner}
              </div>
            );
          })}
        </div>
      ) : null}
      {kind !== "contact" && s.buttons?.length ? (
        <div className="f-hero__actions">
          {s.buttons.map((b, i) => (
            <Btn key={i} href={link(ctx.locale, hrefs[i], ctx.wa)} kind={i === 0 ? "primary" : "glass"} icon={hrefs[i] === "wa" ? "Social Whatsapp" : undefined}>
              {b}
            </Btn>
          ))}
        </div>
      ) : null}
      {s.meta ? (
        <p className="f-hero__note">
          <Icon name="Clock" size={18} />
          <span>
            <Rich text={s.meta} />
          </span>
        </p>
      ) : null}
      {s.note || s.formNote ? (
        <p className="f-hero__note">
          <Icon name={s.noteIcon === "calendar" ? "Calendar Days" : "Shield Check"} size={18} />
          <span>
            <Rich text={(s.note ?? s.formNote) as string} />
          </span>
        </p>
      ) : null}
    </div>
  );

  return (
    <section className={`f-hero f-hero--${kind}${s.compact ? " f-hero--compact" : ""}`} style={{ background: s.bg ?? undefined }}>
      <div className="f-sec__bg" aria-hidden>
        <span className="f-glow f-glow--sky" style={{ width: 900, height: 900, insetInlineEnd: -300, top: -300 }} />
        <span className="f-glow f-glow--deep" style={{ width: 700, height: 700, insetInlineStart: -300, top: 200 }} />
      </div>
      <div className="f-wrap f-hero__in">
        {copy}
        {kind === "hub" ? <Hub hub={ctx.common.hub} locale={ctx.locale} /> : null}
        {kind === "image" && s.img ? (
          <div className="f-frame" data-r style={{ ["--i" as string]: 1 }}>
            <picture>
              <source media="(max-width: 600px)" srcSet={`/f/${s.img}-480.webp`} />
              <img src={`/f/${s.img}-864.webp`} alt="" width={576} height={516} fetchPriority="high" decoding="async" />
            </picture>
            {s.status ? <Status label={s.status} /> : null}
          </div>
        ) : null}
        {kind === "contact" && s.form && ctx.form ? (
          <ContactForm form={s.form} strings={ctx.form} locale={ctx.locale} />
        ) : null}
      </div>
    </section>
  );
}
