import { Icon } from "./icon";
import { Status } from "./ui";
import type { Common } from "@/lib/f/content";
import { serviceSlugs } from "@/lib/services";
import { whatsappHref } from "@/lib/whatsapp";

const company = ["/about", "/how-we-work", "/case-studies", "/insights", "/contact"];
/* Real AI4U profiles (Or, 7.12.2026). TikTok is omitted until a profile exists. */
const socials = [
  { icon: "Social Instagram", label: "Instagram", href: "https://www.instagram.com/ai4u.ae/" },
  { icon: "Social Facebook", label: "Facebook", href: "https://www.facebook.com/profile.php?id=61595912160756" },
  { icon: "Social Linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/ai4you-ae" },
];

export function Footer({ locale, common, wa }: { locale: string; common: Common; wa: string }) {
  const f = common.footer;
  const L = (p: string) => `/${locale}${p}`;
  const other = locale === "en" ? "ar" : "en";
  return (
    <footer className="f-foot">
      <span className="f-foot__glow" aria-hidden />
      <div className="f-wrap">
        <div className="f-foot__top">
          <div className="f-foot__brand">
            <a href={L("")} className="f-logo" aria-label="AI4U">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/f/logo.webp" alt="AI4U" width={132} height={44} loading="lazy" />
            </a>
            <p className="f-sm">{f.brand}</p>
            <div className="f-socials">
              {socials.map((s) => (
                <a key={s.icon} className="f-social" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <Icon name={s.icon} size={18} />
                </a>
              ))}
            </div>
          </div>
          <div className="f-foot__col">
            <h2>{f.colServices}</h2>
            <ul>
              {serviceSlugs.map((slug, i) => (
                <li key={slug}>
                  <a href={L(`/services/${slug}`)}>{f.services[i] ?? ""}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="f-foot__col">
            <h2>{f.colCompany}</h2>
            <ul>
              {company.map((p, i) => (
                <li key={p}>
                  <a href={L(p)}>{f.company[i] ?? ""}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="f-foot__col">
            <h2>{f.colContact}</h2>
            <ul>
              <li>
                <Status label={f.online ?? ""} />
              </li>
              <li>
                <a className="f-foot__c" href={whatsappHref(wa)} target="_blank" rel="noopener noreferrer">
                  <Icon name="Social Whatsapp" size={16} />
                  <span dir="ltr">{f.phone}</span>
                </a>
              </li>
              {/* Hidden until a real address replaces the [EMAIL] placeholder. */}
              {f.email && !f.email.startsWith("[") ? (
                <li>
                  <a className="f-foot__c" href={`mailto:${f.email}`} dir="ltr">
                    <Icon name="Mail" size={16} />
                    {f.email}
                  </a>
                </li>
              ) : null}
              <li>
                <a className="f-foot__c" href="https://ai4u.ae" dir="ltr">
                  <Icon name="Globe" size={16} />
                  {f.site}
                </a>
              </li>
              <li className="f-foot__c">
                <Icon name="Map Pin" size={16} />
                {f.location}
              </li>
            </ul>
          </div>
        </div>
        <div className="f-foot__rule" />
        <div className="f-foot__bottom">
          <p style={{ margin: 0 }}>{f.copyright}</p>
          <div className="f-foot__legal">
            <a href={L("/privacy")}>{f.privacy}</a>
            <a href={L("/terms")}>{f.terms}</a>
            <a className="f-foot__lang" href={`/${other}`} hrefLang={other}>
              {f.lang}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFab({ wa, label }: { wa: string; label: string }) {
  return (
    <a className="f-fab" href={whatsappHref(wa)} target="_blank" rel="noopener noreferrer" aria-label={label}>
      <Icon name="Social Whatsapp" size={26} />
    </a>
  );
}
