"use client";

import { useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { serviceSlugs } from "@/lib/services";
import { Icon } from "./icon";
import type { FormStrings } from "./hero";

type Form = { title: string; note: string; labels: string[]; placeholders: string[]; send: string };
type Errs = Partial<Record<"name" | "business" | "phone" | "email" | "interest", "required" | "phone" | "email">>;
const values = [...serviceSlugs, "not-sure"] as const;
const TIMEOUT = 10_000;

/** Figma contact form. Posts to /api/contact (Pages function in production) with a 10 s timeout. */
export function ContactForm({ form, strings, locale }: { form: Form; strings: FormStrings; locale: string }) {
  const [errs, setErrs] = useState<Errs>({});
  const [state, setState] = useState<"idle" | "sending" | "ok" | "server">("idle");
  const path = usePathname() ?? "/";
  const L = form.labels;
  const P = form.placeholders;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const local: Errs = {};
    for (const k of ["name", "business", "phone", "email"] as const) if (!String(fd.get(k) ?? "").trim()) local[k] = "required";
    if (!fd.get("interest")) local.interest = "required";
    const email = String(fd.get("email") ?? "").trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) local.email = "email";
    setErrs(local);
    if (Object.keys(local).length) return;
    setState("sending");
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT);
    try {
      const res = await fetch("/api/contact", { method: "POST", body: fd, signal: ctrl.signal });
      const data = (await res.json()) as { status: string; fields?: Errs };
      if (data.status === "success") setState("ok");
      else {
        setErrs(data.fields ?? {});
        setState(data.fields && Object.keys(data.fields).length ? "idle" : "server");
      }
    } catch {
      setState("server");
    } finally {
      clearTimeout(timer);
    }
  }

  const msg = (k: keyof Errs) => {
    const e = errs[k];
    if (!e) return null;
    const text = e === "phone" ? strings.errorPhone : e === "email" ? strings.errorEmail : strings.errorRequired;
    return (
      <p className="f-err" id={`err-${k}`} role="alert">
        {text}
      </p>
    );
  };
  const aria = (k: keyof Errs) => (errs[k] ? { "aria-invalid": true as const, "aria-describedby": `err-${k}` } : {});

  if (state === "ok")
    return (
      <div className="f-form" data-r>
        <p className="f-form__ok" role="status">
          {strings.success}
        </p>
      </div>
    );

  return (
    <form className="f-form" data-r style={{ ["--i" as string]: 1 }} onSubmit={onSubmit} noValidate>
      <div className="f-form__head">
        <h2 className="f-h3 f-h3--lg">{form.title}</h2>
        <p className="f-sm" style={{ color: "var(--f-muted)" }}>{form.note}</p>
      </div>
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="page" value={path} />
      <input type="hidden" name="prefix" value="+971" />
      <div className="f-hp" aria-hidden>
        <label>
          Website
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="f-form__row">
        <div className="f-field">
          <label htmlFor="f-name">{L[0]}</label>
          <input id="f-name" name="name" className="f-input" placeholder={P[0]} autoComplete="name" maxLength={120} {...aria("name")} />
          {msg("name")}
        </div>
        <div className="f-field">
          <label htmlFor="f-business">{L[1]}</label>
          <input id="f-business" name="business" className="f-input" placeholder={P[1]} autoComplete="organization" maxLength={160} {...aria("business")} />
          {msg("business")}
        </div>
      </div>
      <div className="f-form__row">
        <div className="f-field">
          <label htmlFor="f-phone">{L[2]}</label>
          <div className="f-phone" dir="ltr">
            <span className="f-phone__pre">+971</span>
            <input id="f-phone" name="phone" type="tel" inputMode="tel" className="f-input" placeholder={P[2]} autoComplete="tel-national" {...aria("phone")} />
          </div>
          {msg("phone")}
        </div>
        <div className="f-field">
          <label htmlFor="f-email">{L[3]}</label>
          <input id="f-email" name="email" type="email" dir="ltr" className="f-input" placeholder={P[3]} autoComplete="email" maxLength={200} {...aria("email")} />
          {msg("email")}
        </div>
      </div>
      <fieldset className="f-field" {...(errs.interest ? { "aria-describedby": "err-interest" } : {})}>
        <legend>{L[4]}</legend>
        <div className="f-opts">
          {values.map((v, i) => (
            <label key={v} className="f-opt">
              <input type="radio" name="interest" value={v} />
              <span>{L[5 + i]}</span>
            </label>
          ))}
        </div>
        {msg("interest")}
      </fieldset>
      <div className="f-field">
        <label htmlFor="f-message">{L[11]}</label>
        <textarea id="f-message" name="message" className="f-input" placeholder={P[4]} maxLength={2000} rows={4} />
      </div>
      {state === "server" ? (
        <p className="f-err" role="alert">
          {strings.errorServer}
        </p>
      ) : null}
      <div>
        <button type="submit" className="f-btn f-btn--primary" disabled={state === "sending"}>
          <span>{state === "sending" ? strings.sending : form.send}</span>
          <Icon name="Arrow Right" size={18} />
        </button>
      </div>
    </form>
  );
}
