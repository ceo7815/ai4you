import type { CSSProperties } from "react";
import { Icon } from "./icon";
import { Rich } from "./rich";
import { Btn, Corners, Eyebrow, Head, Sec, SectionCta, Status } from "./ui";
import { Hero, type Ctx } from "./hero";
import { ScrollDots } from "./scroll-dots";
import { InsightsFilter } from "./insights-filter";
import { BrandLogo, BrandShowcase, type Brand, type BrandLabels, type BrandStrings } from "./brands";
import type { Block, Item, Section } from "@/lib/f/content";
import { insightHref, link, serviceIcon } from "@/lib/f/links";

const v = (o: Record<string, string | number>) => o as CSSProperties;
const ri = (i: number) => v({ "--i": i });

function Img({ base, sizes, w, h, alt = "", widths }: { base: string; sizes: string; w: number; h: number; alt?: string; widths: number[] }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/f/${base}-${widths[widths.length - 1]}.webp`}
      srcSet={widths.map((x) => `/f/${base}-${x}.webp ${x}w`).join(", ")}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}
const svcImg = (base: string, sizes: string, w: number, h: number) => <Img base={base} sizes={sizes} w={w} h={h} widths={[480, 864]} />;
const insImg = (base: string, sizes: string, w: number, h: number) => <Img base={base} sizes={sizes} w={w} h={h} widths={[400, 800, 1280]} />;

function Cta({ s, ctx }: { s: Section; ctx: Ctx }) {
  return s.cta?.label ? <SectionCta q={s.cta.q} label={s.cta.label} href={link(ctx.locale, (s.cta as { href?: string }).href, ctx.wa)} /> : null;
}

function Card({ it, i }: { it: Item; i: number }) {
  return (
    <div className="f-card" data-r style={ri(i)}>
      {it.n ? <span className="f-card__n">{it.n}</span> : null}
      <h3 className="f-h3">
        <Rich text={it.title} />
      </h3>
      <p className="f-sm">
        <Rich text={it.desc} />
      </p>
    </div>
  );
}

function Motto({ m, i = 0 }: { m: NonNullable<Section["motto"]>; i?: number }) {
  return (
    <div className="f-motto" data-r style={ri(i)}>
      <Corners dark inset />
      <p className="f-label f-motto__l">{m.label}</p>
      <p className="f-motto__t">
        <Rich text={m.text} />
      </p>
    </div>
  );
}

function InsightCard({ it, i, ctx }: { it: Item; i: number; ctx: Ctx }) {
  return (
    <a href={insightHref(ctx.locale, it.img)} className="f-icard" data-r style={ri(i)}>
      {insImg(it.img ?? "", "128px", 128, 104)}
      <span className="f-icard__txt">
        <span className="f-tag f-label">{it.tag}</span>
        <span className="f-h3">{it.title}</span>
        <span className="f-link">
          {it.link}
          <Icon name="Arrow Right" size={16} />
        </span>
      </span>
    </a>
  );
}

function PostCard({ it, i, ctx, tagIdx }: { it: Item; i: number; ctx: Ctx; tagIdx?: number }) {
  return (
    <a href={insightHref(ctx.locale, it.img)} className="f-pcard" data-r style={ri(i)} data-tag={tagIdx}>
      {insImg(it.img ?? "", "(min-width: 1024px) 562px, 100vw", 562, 300)}
      <span className="f-pcard__body">
        <span className="f-meta">
          <span className="f-tag f-label">{it.tag}</span>
          {it.time ? <span>{it.time}</span> : null}
        </span>
        <span className="f-h3 f-h3--lg">{it.title}</span>
        {it.excerpt ? <span className="f-p">{it.excerpt}</span> : null}
        <span className="f-link">
          {it.link}
          <Icon name="Arrow Right" size={16} />
        </span>
      </span>
    </a>
  );
}

function LegalBlock({ b }: { b: Block }) {
  if (b.k === "h") return <h3 className="f-legal__sub"><Rich text={b.text} /></h3>;
  if (b.k === "ul") return <ul>{b.items?.map((x, i) => <li key={i}><span><Rich text={x} /></span></li>)}</ul>;
  if (b.k === "box")
    return (
      <div className="f-legal__box">
        {b.items?.map((x, i) => (
          <p key={i} className="f-p">
            <Rich text={x} />
          </p>
        ))}
      </div>
    );
  return <p className={b.k === "lead" ? "f-lead" : "f-p"}><Rich text={b.text} /></p>;
}

export function Sections({ sections, ctx }: { sections: Section[]; ctx: Ctx }) {
  const brands = (sections.find((x) => x.type === "brands")?.items ?? []) as unknown as Brand[];
  return sections.map((s, k) => <One key={k} s={s} ctx={ctx} brands={brands} />);
}

function One({ s, ctx, brands }: { s: Section; ctx: Ctx; brands: Brand[] }) {
  const items = s.items ?? [];
  switch (s.type) {
    case "brands": {
      const opts = (k: string) => (s[k] as { k: string; label: string }[] | undefined) ?? [];
      return (
        <Sec bg="rgba(2,12,27,1.0)" dark id="brands" className="f-sec--brands">
          <Head index={s.index} eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
          <BrandShowcase brands={brands} regions={opts("regions")} industries={opts("industries")} t={s as unknown as BrandStrings} />
        </Sec>
      );
    }

    case "scenarios": {
      const L = s.labels as BrandLabels;
      return (
        <Sec bg={s.bg} id="scenarios">
          <Head index={s.index} eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
          <div className="f-scen">
            {brands.map((b, i) => (
              <details key={b.slug} className="f-scen__c" id={`scenario-${b.slug}`}>
                <summary className="f-scen__s">
                  <BrandLogo b={b} />
                  <span className="f-scen__h">
                    <span className="f-scen__n f-mono">{String(i + 1).padStart(2, "0")}</span>
                    <span className="f-scen__name">{b.name}</span>
                    <span className="f-scen__meta">{b.industry} · {b.regionLabel}</span>
                  </span>
                  <span className="f-scen__ch">
                    <span className="f-label">{L.challenge}</span>
                    <span>{b.challenge}</span>
                  </span>
                  <span className="f-scen__tg f-label">
                    <span className="f-scen__more">{s.more as string}</span>
                    <span className="f-scen__less">{s.less as string}</span>
                    <Icon name="Plus" size={16} />
                  </span>
                </summary>
                <div className="f-scen__b">
                  {(["overview", "solution", "impact"] as const).map((k) => (
                    <div key={k} className={`f-scen__blk f-scen__blk--${k}`}>
                      <span className="f-label">{L[k]}</span>
                      <p>{b[k]}</p>
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </Sec>
      );
    }

    case "industries":
      return (
        <Sec bg={s.bg} dark>
          <Head index={s.index} eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
          <div className="f-inds">
            {items.map((it, i) => (
              <div key={i} className="f-ind" data-r style={ri(i % 5)}>
                <span className="f-ind__n f-mono">{it.n}</span>
                <h3 className="f-ind__t">{it.title}</h3>
                <p className="f-sm">{it.desc}</p>
              </div>
            ))}
          </div>
        </Sec>
      );

    case "solutions":
      return (
        <Sec bg={s.bg}>
          <Head index={s.index} eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
          <div className="f-sols">
            {items.map((it, i) => (
              <a key={i} href={`/${ctx.locale}/services/${it.slug}`} className="f-sol" data-r style={ri(i)}>
                <span className="f-sol__i" aria-hidden>
                  <Icon name={serviceIcon[it.slug ?? ""]} size={24} />
                </span>
                <h3 className="f-h3">{it.title}</h3>
                <p className="f-sm">{it.desc}</p>
                <span className="f-sol__l f-label">
                  {s.linkLabel as string}
                  <Icon name="Arrow Right" size={14} />
                </span>
              </a>
            ))}
          </div>
        </Sec>
      );

    case "hero":
      return <Hero s={s} ctx={ctx} />;

    case "trust":
      return (
        <section className="f-trust" aria-label={ctx.common.trust.map((t) => t.text).join(", ")}>
          <div className="f-trust__card">
          <ul className="f-trust__list">
            {ctx.common.trust.map((t, i) => (
              <li key={i} className="f-trust__item">
                <span className="f-trust__badge" aria-hidden>
                  <Icon name={t.icon} size={16} />
                </span>
                {t.text}
              </li>
            ))}
          </ul>
          </div>
        </section>
      );

    case "serviceCards":
      return (
        <Sec bg={s.bg}>
          <Head index={s.index} eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
          <div>
            <div className="f-row" style={v({ "--cols": 5, "--w": "264px" })}>
              {items.map((it, i) => (
                <a key={i} href={`/${ctx.locale}/services/${it.slug}`} className="f-scard" data-r style={ri(i)}>
                  <span className="f-scard__img">
                    {svcImg(it.img ?? "", "(min-width: 1024px) 224px, 264px", 224, 272)}
                    <span className="f-scard__top">
                      <span className="f-chip" aria-hidden>
                        <Icon name={it.icon} size={22} />
                      </span>
                      <span className="f-scard__n">{it.n}</span>
                    </span>
                    <h3 className="f-scard__t">{it.title}</h3>
                  </span>
                  <span className="f-scard__body">
                    <span className="f-sm">{it.desc}</span>
                    <span className="f-link">
                      {it.link}
                      <Icon name="Arrow Right" size={16} />
                    </span>
                  </span>
                </a>
              ))}
            </div>
            <ScrollDots count={items.length} />
          </div>
          <Cta s={s} ctx={ctx} />
        </Sec>
      );

    case "why":
      return (
        <Sec bg={s.bg}>
          <div className="f-split">
            <div className="f-split__side" data-r>
              <Eyebrow index={s.index} label={s.eyebrow} />
              <h2 className="f-h2">
                <Rich text={s.title} />
              </h2>
              {s.intro ? <p className="f-p"><Rich text={s.intro} /></p> : null}
            </div>
            <div className="f-grid" style={v({ "--cols": 2 })}>
              {items.map((it, i) => (
                <Card key={i} it={it} i={i % 2} />
              ))}
              {s.motto ? <Motto m={s.motto} i={1} /> : null}
            </div>
          </div>
          <Cta s={s} ctx={ctx} />
        </Sec>
      );

    case "steps":
    case "afterSend": {
      if (s.type === "afterSend")
        return (
          <Sec bg={s.bg}>
            <Head index={s.index} eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
            <div className="f-grid" style={v({ "--cols": items.length })}>
              {items.map((it, i) => (
                <Card key={i} it={it} i={i} />
              ))}
            </div>
          </Sec>
        );
      return (
        <Sec bg={s.bg ?? "#020c1b"} dark>
          <Head index={s.index} eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
          <div className="f-steps">
            <div className="f-rail" data-r style={v({ "--n": items.length })} aria-hidden>
              <span className="f-rail__track" />
              <span className="f-rail__nodes">
                {items.map((_, i) => (
                  <span key={i} />
                ))}
              </span>
            </div>
            <ol className="f-grid" style={v({ "--cols": items.length, listStyle: "none", margin: 0, padding: 0 })}>
              {items.map((it, i) => (
                <li key={i} className="f-step" data-r style={ri(i)}>
                  <span className="f-step__top">
                    <span className="f-chip" aria-hidden>
                      <Icon name={it.icon} size={22} />
                    </span>
                    <span className="f-step__n" aria-hidden>{it.n}</span>
                  </span>
                  <h3 className="f-h3">{it.title}</h3>
                  <p className="f-sm">
                    <Rich text={it.desc} />
                  </p>
                  {it.get ? (
                    <>
                      <span className="f-step__rule" aria-hidden />
                      <span className="f-step__get">
                        <span className="f-label">{it.getLabel}</span>
                        <p>
                          <Rich text={it.get} />
                        </p>
                      </span>
                    </>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
          <Cta s={s} ctx={ctx} />
        </Sec>
      );
    }

    case "cases":
      return (
        <Sec bg={s.bg}>
          <Head index={s.index} eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
          <div className="f-grid" style={v({ "--cols": 3 })}>
            {items.map((it, i) => {
              const blocks = (it as unknown as { blocks: { label: string; text: string }[] }).blocks ?? [];
              return (
                <article key={i} className="f-case" data-r style={ri(i % 3)}>
                  <div className="f-case__vis">
                    {it.img && !it.img.startsWith("[") ? (
                      <span className="f-case__img" aria-hidden>
                        <Img base={it.img} sizes="(min-width: 1024px) 400px, 100vw" w={864} h={648} widths={[480, 864]} />
                      </span>
                    ) : null}
                    <div className="f-case__top">
                      <span className="f-case__tag f-label">{it.industry}</span>
                    </div>
                    <span className="f-case__mark" aria-hidden>
                      <Icon name={it.icon} size={28} />
                    </span>
                  </div>
                  <div className="f-case__body">
                    <h3 className="f-h3 f-h3--lg">{it.title}</h3>
                    {blocks.map((b, j) => (
                      <div key={j} className="f-case__b">
                        <span className="f-label">{b.label}</span>
                        <p>
                          <Rich text={b.text} />
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
          <Cta s={s} ctx={ctx} />
        </Sec>
      );

    case "insightCards":
      return (
        <Sec bg={s.bg} pt={96} pb={96}>
          <Head index={s.index} eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
          <div className="f-grid" style={v({ "--cols": 3 })}>
            {items.map((it, i) => (
              <InsightCard key={i} it={it} i={i} ctx={ctx} />
            ))}
          </div>
          <Cta s={s} ctx={ctx} />
        </Sec>
      );

    case "logos": {
      const logos = (s.items ?? []) as { name?: string; logo?: string }[];
      const isBrands = s.variant === "brands";
      const row = (dup: boolean) => (
        <ul className="f-logos__row" aria-hidden={dup || undefined}>
          {logos.map((l, i) => (
            <li key={i} className="f-logos__item">
              {l.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={l.logo} alt={dup ? "" : l.name ?? ""} width={isBrands ? 240 : 28} height={isBrands ? 56 : 28} loading="lazy" decoding="async" />
              ) : null}
              {isBrands ? null : <span>{l.name}</span>}
            </li>
          ))}
        </ul>
      );
      return (
        <Sec bg={s.bg} dark={isBrands} pt={72} pb={72}>
          <Head index={s.index} eyebrow={s.eyebrow} title={s.title} intro={s.intro} center />
          <div className={`f-logos${isBrands ? " f-logos--brands" : ""}`} data-r>
            <div className="f-logos__track">
              {row(false)}
              {row(true)}
            </div>
          </div>
        </Sec>
      );
    }

    case "faq": {
      const numbered = ctx.page !== "home";
      return (
        <Sec bg={s.bg}>
          <div className="f-split">
            <div className="f-split__side" data-r>
              <Eyebrow index={s.index} label={s.eyebrow} />
              <h2 className="f-h2">
                <Rich text={s.title} />
              </h2>
              {s.intro ? <p className="f-p"><Rich text={s.intro} /></p> : null}
              {s.action ? (
                <div>
                  <Btn href={link(ctx.locale, (s.actionHref as string) ?? "/contact", ctx.wa)} kind="glass">
                    {s.action}
                  </Btn>
                </div>
              ) : null}
            </div>
            <div className={`f-faq${numbered ? "" : " f-faq--home"}`} data-r style={ri(1)}>
              {items.map((it, i) => (
                <details key={i} open={i === 0}>
                  <summary>
                    <span className="f-faq__n">{String(i + 1).padStart(2, "0")}</span>
                    <span className="f-faq__q">{it.q}</span>
                    <span className="f-faq__tog" aria-hidden>
                      <Icon name="Plus" size={18} className="f-i-plus" />
                      <Icon name="Minus" size={18} className="f-i-minus" />
                    </span>
                  </summary>
                  <p className="f-faq__a">
                    <Rich text={it.a || (ctx.locale === "ar" ? "[يُستكمل: الإجابة]" : "[TBC: ANSWER]")} />
                  </p>
                </details>
              ))}
            </div>
          </div>
        </Sec>
      );
    }

    case "cta": {
      const hrefs = (s.hrefs as string[] | undefined) ?? [];
      return (
        <section className="f-sec" style={v({ background: s.bg ?? "#fff", "--pt": "40px", "--pb": "120px", paddingTop: 40 })}>
          <div className="f-wrap">
            <div className="f-cta" data-r>
              <svg className="f-orbit" viewBox="0 0 520 520" aria-hidden focusable="false">
                <circle cx="260" cy="260" r="70" />
                <circle cx="260" cy="260" r="120" />
                <g className="f-orbit__d">
                  <circle cx="260" cy="260" r="175" />
                  <circle className="f-orbit__dot" cx="435" cy="260" r="4" />
                </g>
                <circle cx="260" cy="260" r="230" />
              </svg>
              <span className="f-cta__status">
                <Status label={ctx.common.menu.online} dark />
              </span>
              <div className="f-cta__copy">
                <Eyebrow index={s.index} label={s.eyebrow} />
                <h2 className="f-h2">
                  <Rich text={s.title} />
                </h2>
                {s.body ? <p className="f-cta__body"><Rich text={s.body} /></p> : null}
              </div>
              <div className="f-cta__actions">
                {(s.buttons ?? []).map((b, i) => (
                  <Btn key={i} href={link(ctx.locale, hrefs[i], ctx.wa)} kind={hrefs[i] === "wa" ? "ghost" : "sky"} icon={hrefs[i] === "wa" ? "Social Whatsapp" : undefined}>
                    {b}
                  </Btn>
                ))}
              </div>
            </div>
          </div>
        </section>
      );
    }

    case "serviceRows":
      return (
        <Sec bg={s.bg ?? "linear-gradient(180deg,#fff 0%,#f4f9fe 100%)"} pt={48} className="f-sec--srows">
          <div className="f-stack">
            {items.map((it, i) => (
              <article key={i} className="f-srow" data-r>
                <a href={`/${ctx.locale}/services/${it.slug}`} className="f-srow__img" tabIndex={-1} aria-hidden>
                  {svcImg(it.img ?? "", "(min-width: 1024px) 520px, 100vw", 520, 340)}
                  <span className="f-chip f-srow__icon" aria-hidden>
                    <Icon name={serviceIcon[it.slug ?? ""] ?? it.icon} size={22} />
                  </span>
                </a>
                <div className="f-srow__copy">
                  <Eyebrow index={it.index} label={it.eyebrow} />
                  <h2 className="f-srow__t">{it.title}</h2>
                  <p className="f-lead">
                    <Rich text={it.value} />
                  </p>
                  <Btn href={`/${ctx.locale}/services/${it.slug}`} kind="white">
                    {it.button}
                  </Btn>
                </div>
              </article>
            ))}
          </div>
          <Cta s={s} ctx={ctx} />
        </Sec>
      );

    case "problem":
      return (
        <Sec bg={s.bg}>
          <div className="f-problem" data-r>
            <div className="f-head__main">
              <Eyebrow index={s.index} label={s.eyebrow} />
              <h2 className="f-h2">
                <Rich text={s.title} />
              </h2>
            </div>
            <p className="f-lead">
              <Rich text={s.text} />
            </p>
          </div>
          {s.build ? (
            <div className="f-build" data-r>
              <Corners dark inset />
              <div className="f-build__copy">
                <p className="f-label">{s.build.label}</p>
                <h3 className="f-h2">
                  <Rich text={s.build.title} />
                </h3>
                <p className="f-lead">
                  <Rich text={s.build.text} />
                </p>
              </div>
              <ul className="f-checks">
                {s.build.items.map((x, i) => (
                  <li key={i}>
                    <span className="f-checks__c" aria-hidden>
                      <Icon name="Check" size={14} />
                    </span>
                    <span>
                      <Rich text={x} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Sec>
      );

    case "features":
      return (
        <Sec bg={s.bg}>
          <Head index={s.index} eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
          <div className="f-grid" style={v({ "--cols": 3 })}>
            {items.map((it, i) => (
              <div key={i} className="f-feat" data-r style={ri(i % 3)}>
                <span className="f-feat__top">
                  <span className="f-chip" aria-hidden>
                    <Icon name={it.icon} size={22} />
                  </span>
                  <span className="f-card__n">{it.n}</span>
                </span>
                <span className="f-feat__copy">
                  <h3 className="f-h3">{it.title}</h3>
                  <p className="f-sm">
                    <Rich text={it.desc} />
                  </p>
                </span>
              </div>
            ))}
          </div>
          <Cta s={s} ctx={ctx} />
        </Sec>
      );

    case "platforms":
      return (
        <Sec bg={s.bg}>
          <Head index={s.index} eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
          <div>
            <div className="f-row" style={v({ "--cols": 4, "--w": "240px" })}>
              {items.map((it, i) => (
                <div key={i} className="f-plat" data-r style={ri(i % 4)}>
                  <span className="f-chip" aria-hidden>
                    <Icon name={it.icon} size={20} />
                  </span>
                  <span className="f-feat__copy">
                    <h3 className="f-h3">{it.title}</h3>
                    <p className="f-sm">
                      <Rich text={it.desc} />
                    </p>
                  </span>
                </div>
              ))}
            </div>
            <ScrollDots count={items.length} />
          </div>
          {s.lang ? (
            <div className="f-langstrip" data-r>
              <h3 className="f-h3">{s.lang.title}</h3>
              <p className="f-p">
                <Rich text={s.lang.text} />
              </p>
            </div>
          ) : null}
          {s.note ? (
            <div className="f-note" data-r>
              <p>
                <span className="f-note__dot" aria-hidden />
                <span>
                  <Rich text={s.note} />
                </span>
              </p>
            </div>
          ) : null}
        </Sec>
      );

    case "sizes":
      return (
        <Sec bg={s.bg}>
          <Head index={s.index} eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
          <div className="f-grid" style={v({ "--cols": items.length })}>
            {items.map((it, i) => (
              <div key={i} className="f-size" data-r style={ri(i)}>
                <span className="f-size__top">
                  <span className="f-bars" aria-hidden>
                    {[0, 1, 2].map((b) => (
                      <span key={b} data-on={b <= i} />
                    ))}
                  </span>
                  <span className="f-mono" style={{ color: "var(--f-muted)" }}>{it.n}</span>
                </span>
                <span className="f-size__rule" aria-hidden />
                <span className="f-size__copy">
                  <h3 className="f-h3 f-h3--lg">{it.title}</h3>
                  <p className="f-p">
                    <Rich text={it.desc} />
                  </p>
                </span>
              </div>
            ))}
          </div>
        </Sec>
      );

    case "statement":
      return (
        <Sec bg={s.bg}>
          <div className="f-statement" data-r>
            <Corners />
            <Eyebrow index={s.index} label={s.eyebrow} />
            <h2 className="f-h2">
              <Rich text={s.title} />
            </h2>
            <p className="f-lead">
              <Rich text={s.body} />
            </p>
          </div>
        </Sec>
      );

    case "useCases":
      return (
        <Sec bg={s.bg}>
          <Head index={s.index} eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
          <div className="f-grid" style={v({ "--cols": 2 })}>
            {items.map((it, i) => (
              <figure key={i} className="f-use" data-r style={ri(i % 2)}>
                <Eyebrow index={it.index} label={it.field} />
                <blockquote className="f-use__q" style={{ margin: 0 }}>
                  <Rich text={it.quote} />
                </blockquote>
                <span className="f-use__rule" aria-hidden />
                <figcaption style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <span className="f-label">{it.label}</span>
                  <span className="f-p">
                    <Rich text={it.answer} />
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Sec>
      );

    case "control":
      return (
        <Sec bg={s.bg}>
          <Head index={s.index} eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
          <div className="f-grid" style={v({ "--cols": items.length })}>
            {items.map((it, i) => (
              <div key={i} className="f-ctl" data-r style={ri(i)}>
                <span className="f-card__n">{it.n}</span>
                <h3 className="f-h3">{it.title}</h3>
                <p className="f-sm">
                  <Rich text={it.desc} />
                </p>
              </div>
            ))}
          </div>
        </Sec>
      );

    case "story":
      return (
        <Sec bg={s.bg}>
          <div className="f-problem" style={{ alignItems: "flex-start" }}>
            <div className="f-head__main" data-r style={{ width: "auto", maxWidth: 480 }}>
              <Eyebrow index={s.index} label={s.eyebrow} />
              <h2 className="f-h2">
                <Rich text={s.title} />
              </h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 600, marginInlineStart: "auto" }} data-r>
              <p className="f-lead" style={{ color: "var(--f-ink)" }}>
                <Rich text={s.lead} />
              </p>
              <p className="f-p">
                <Rich text={s.text} />
              </p>
              {s.motto ? <Motto m={s.motto} /> : null}
            </div>
          </div>
        </Sec>
      );

    case "insightsList": {
      const filters = s.filters ?? [];
      const [first, ...rest] = items;
      const tagIdx = (t?: string) => Math.max(1, filters.indexOf(t ?? ""));
      return (
        <Sec bg={s.bg}>
          <InsightsFilter filters={filters} index={s.index} label={s.eyebrow}>
            {first ? (
              <a href={insightHref(ctx.locale, first.img)} className="f-feat-insight" data-r data-tag={tagIdx(first.tag)}>
                {insImg(first.img ?? "", "(min-width: 1024px) 620px, 100vw", 620, 420)}
                <span className="f-feat-insight__copy">
                  <span className="f-meta">
                    <span className="f-tag f-label">{first.tag}</span>
                    <span>{first.time}</span>
                  </span>
                  <span className="f-feat-insight__t">{first.title}</span>
                  <span className="f-lead">{first.excerpt}</span>
                  <span className="f-link">
                    {first.link}
                    <Icon name="Arrow Right" size={16} />
                  </span>
                </span>
              </a>
            ) : null}
            <div className="f-grid" style={v({ "--cols": 2 })}>
              {rest.map((it, i) => (
                <PostCard key={i} it={it} i={i} ctx={ctx} tagIdx={tagIdx(it.tag)} />
              ))}
            </div>
          </InsightsFilter>
        </Sec>
      );
    }

    case "article": {
      const toc = s.toc;
      const points = (s.blocks ?? []).filter((b) => b.k === "point");
      return (
        <Sec bg={s.bg}>
          <div className="f-article">
            <div className="f-article__body">
              {s.img ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="f-article__cover" src={`/f/${s.img}-1280.webp`} srcSet={`/f/${s.img}-800.webp 800w, /f/${s.img}-1280.webp 1280w`} sizes="(min-width: 1024px) 760px, 100vw" width={760} height={440} alt="" decoding="async" />
              ) : null}
              {(s.blocks ?? []).map((b, i) => {
                if (b.k === "intro") return <p key={i} className="f-article__intro"><Rich text={b.text} /></p>;
                if (b.k === "point")
                  return (
                    <section key={i} className="f-point" id={`point-${b.n}`}>
                      <h2 className="f-point__h">
                        <span>{b.n}</span>
                        {b.title}
                      </h2>
                      <p className="f-lead">
                        <Rich text={b.text} />
                      </p>
                    </section>
                  );
                if (b.k === "quote")
                  return (
                    <blockquote key={i} className="f-quote">
                      <p>
                        <Rich text={b.text} />
                      </p>
                    </blockquote>
                  );
                if (b.k === "rule") return <hr key={i} className="f-article__rule" />;
                return <p key={i} className="f-lead"><Rich text={b.text} /></p>;
              })}
            </div>
            {toc || s.motto ? (
              <aside className="f-aside">
                {toc ? (
                  <nav className="f-toc" aria-label={toc.label}>
                    <Eyebrow index={toc.index} label={toc.label} />
                    <ol>
                      {toc.items.map((x, i) => (
                        <li key={i}>
                          <a href={`#point-${points[i]?.n ?? String(i + 1).padStart(2, "0")}`}>
                            <span>{String(i + 1).padStart(2, "0")}</span>
                            {x}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                ) : null}
                {s.motto ? (
                  <div className="f-motto">
                    <p className="f-label f-motto__l">{s.motto.label}</p>
                    <p className="f-motto__t">
                      <Rich text={s.motto.text} />
                    </p>
                    {s.motto.button ? (
                      <div>
                        <Btn href={link(ctx.locale, "/contact", ctx.wa)} kind="sky">
                          {s.motto.button}
                        </Btn>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </aside>
            ) : null}
          </div>
        </Sec>
      );
    }

    case "related":
      return (
        <Sec bg={s.bg}>
          <Head index={s.index} eyebrow={s.eyebrow} title={s.title} />
          <div className="f-grid" style={v({ "--cols": 2 })}>
            {items.map((it, i) => (
              <PostCard key={i} it={it} i={i} ctx={ctx} />
            ))}
          </div>
        </Sec>
      );

    case "legal": {
      const secs = s.sections ?? [];
      const list = (
        <ol>
          {secs.map((x) => (
            <li key={x.n}>
              <a href={`#s-${x.n}`}>
                <span>{x.n}</span>
                {x.title}
              </a>
            </li>
          ))}
        </ol>
      );
      return (
        <Sec bg={s.bg}>
          <div className="f-legal">
            <nav className="f-toc" aria-label={s.tocLabel}>
              <details className="f-toc__m">
                <summary className="f-toc__tog">
                  {ctx.common.contents}
                  <Icon name="Chevron Down" size={18} />
                </summary>
                {list}
              </details>
              <div className="f-toc__d">
                <p className="f-label" style={{ color: "var(--f-muted)", margin: 0 }}>{s.tocLabel}</p>
                {list}
              </div>
            </nav>
            <div className="f-legal__body">
              <div className="f-legal__intro">
                {((s.intro as unknown as Block[]) ?? []).map((b, i) => (
                  <LegalBlock key={i} b={b} />
                ))}
              </div>
              {secs.map((x) => (
                <section key={x.n} id={`s-${x.n}`} className="f-legal__sec">
                  <h2 className="f-legal__h">
                    <span>{x.n}</span>
                    {x.title}
                  </h2>
                  {x.blocks.map((b, i) => (
                    <LegalBlock key={i} b={b} />
                  ))}
                </section>
              ))}
            </div>
          </div>
        </Sec>
      );
    }

    default:
      return null;
  }
}
