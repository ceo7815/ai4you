"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "./icon";
import type { Common } from "@/lib/f/content";
import { serviceSlugs } from "@/lib/services";
import { serviceIcon } from "@/lib/f/links";

type Props = { locale: string; nav: Common["nav"]; menu: Common["menu"]; skip?: string };

/** Figma glass nav: tightens and blurs more on scroll; Services opens the mega menu (desktop) or an accordion (mobile). */
export function Header({ locale, nav, menu }: Props) {
  const path = usePathname() ?? `/${locale}`;
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [open, setOpen] = useState(false);
  const [acc, setAcc] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const other = locale === "en" ? "ar" : "en";
  const switchHref = path.replace(/^\/(en|ar)(?=\/|$)/, `/${other}`) || `/${other}`;
  const L = (p: string) => `/${locale}${p}`;
  const links = [
    { href: L("/how-we-work"), label: nav.howWeWork },
    { href: L("/case-studies"), label: nav.caseStudies },
    { href: L("/insights"), label: nav.insights },
    { href: L("/about"), label: nav.about },
  ];
  const on = (href: string) => path === href || path.startsWith(`${href}/`);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrolled(window.scrollY > 24));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!mega && !open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMega(false);
        setOpen(false);
      }
    };
    const onDown = (e: PointerEvent) => {
      if (mega && root.current && !root.current.contains(e.target as Node)) setMega(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      document.documentElement.style.overflow = "";
    };
  }, [mega, open]);

  const items = serviceSlugs.map((slug, i) => ({ slug, href: L(`/services/${slug}`), ...menu.items[i] }));
  const item = (it: (typeof items)[number]) => (
    <a key={it.slug} href={it.href} className="f-mitem">
      <span className="f-chip" aria-hidden>
        <Icon name={serviceIcon[it.slug]} size={20} />
      </span>
      <span className="f-mitem__txt">
        <span className="f-mitem__t">{it.title}</span>
        <span className="f-mitem__d">{it.desc}</span>
      </span>
      <Icon name="Arrow Right" size={18} className="f-mitem__arrow" />
    </a>
  );
  const lang = (
    <a href={switchHref} className="f-lang" hrefLang={other} lang={other}>
      <span className={locale === "en" ? "" : "f-lang__off"}>{nav.en}</span>
      <span className={locale === "ar" ? "" : "f-lang__off"}>{nav.ar}</span>
    </a>
  );

  return (
    <div className="f-nav" data-scrolled={scrolled} data-open={open} ref={root}>
      <div className="f-wrap">
        <header className="f-nav__bar">
          <a href={L("")} className="f-logo" aria-label="AI4U">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/f/logo.webp" alt="AI4U" width={120} height={40} fetchPriority="high" />
          </a>
          <nav aria-label="Main">
            <ul className="f-nav__links">
              <li>
                <button type="button" className="f-nav__link" aria-expanded={mega} aria-controls="f-mega" data-open={mega} aria-current={on(L("/services")) ? "page" : undefined} onClick={() => setMega((m) => !m)}>
                  {nav.services}
                  <Icon name="Chevron Down" size={16} />
                </button>
              </li>
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="f-nav__link" aria-current={on(l.href) ? "page" : undefined}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="f-nav__actions">
            {lang}
            <a href={L("/contact")} className="f-btn f-btn--primary">
              <span>{nav.talk}</span>
              <Icon name="Arrow Right" size={18} />
            </a>
          </div>
          <button type="button" className="f-nav__menu-btn" aria-expanded={open} aria-controls="f-mnav" aria-label={nav.services} onClick={() => setOpen((o) => !o)}>
            <Icon name={open ? "X" : "Menu"} size={20} />
          </button>
        </header>
        <div id="f-mega" className="f-mega" data-open={mega} hidden={!mega}>
          <div className="f-mega__head">
            <span className="f-eyebrow f-label">
              <span className="f-eyebrow__dash" aria-hidden />
              {menu.eyebrow}
            </span>
            <span className="f-mega__meta">{menu.meta}</span>
          </div>
          <div className="f-mega__grid">
            {items.map(item)}
            <div className="f-mega__motto">{menu.motto}</div>
          </div>
          <div className="f-mega__rule" />
          <div className="f-mega__foot">
            <a href={L("/services")} className="f-mega__all">
              {menu.viewAll}
              <Icon name="Arrow Right" size={16} />
            </a>
            <span className="f-status">
              <span className="f-status__dot" aria-hidden />
              {menu.online}
            </span>
          </div>
        </div>
        <div id="f-mnav" className="f-mnav" hidden={!open}>
          <div className="f-mnav__panel">
            <button type="button" className={`f-mnav__item${acc ? " f-mnav__item--on" : ""}`} aria-expanded={acc} onClick={() => setAcc((a) => !a)}>
              {nav.services}
              <span className="f-mnav__tog" aria-hidden>
                <Icon name="Chevron Down" size={16} />
              </span>
            </button>
            {acc ? (
              <div className="f-mnav__list">
                {items.map(item)}
                <a href={L("/services")} className="f-mnav__all">
                  {menu.viewAll}
                  <Icon name="Arrow Right" size={16} />
                </a>
              </div>
            ) : null}
            <div className="f-mnav__rule" />
            {links.map((l) => (
              <a key={l.href} href={l.href} className="f-mnav__item" aria-current={on(l.href) ? "page" : undefined}>
                {l.label}
                <span className="f-mnav__tog" aria-hidden>
                  <Icon name="Arrow Right" size={16} />
                </span>
              </a>
            ))}
          </div>
          <div className="f-mnav__actions">
            {lang}
            <a href={L("/contact")} className="f-btn f-btn--primary">
              <span>{nav.talk}</span>
              <Icon name="Arrow Right" size={18} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
