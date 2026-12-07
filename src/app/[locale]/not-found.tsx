import { getLocale, getTranslations } from "next-intl/server";
import { Btn } from "@/components/f/ui";

export default async function NotFound() {
  const locale = await getLocale();
  const t = await getTranslations();
  return (
    <section className="f-hero f-hero--text">
      <div className="f-wrap f-hero__in">
        <div className="f-hero__copy">
          <h1 className="f-h1">{t("notFound.title")}</h1>
          <p className="f-lead">{t("notFound.body")}</p>
          <div className="f-hero__actions">
            <Btn href={`/${locale}/contact`}>{t("cta.letsTalk")}</Btn>
            <Btn href={`/${locale}`} kind="glass">
              {locale === "ar" ? "الصفحة الرئيسية" : "Home Page"}
            </Btn>
          </div>
        </div>
      </div>
    </section>
  );
}
