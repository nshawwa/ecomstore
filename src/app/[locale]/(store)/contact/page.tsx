import { getTranslations } from "next-intl/server";
import { Shell } from "@/components/layouts/Shell";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import { ContactForm } from "./ContactForm";

export default async function ContactPage() {
  const t = await getTranslations("contact");

  return (
    <main>
      <Shell>
        <div className="pt-[80px] pb-8">
          <h1 className="text-4xl font-semibold mb-3">{t("title")}</h1>
          <p className="text-muted-foreground max-w-xl">{t("subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 pb-8">
          <div className="md:col-span-3">
            <h2 className="text-2xl font-semibold mb-6">{t("formTitle")}</h2>
            <ContactForm />
          </div>

          <div className="md:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl font-semibold mb-5">{t("infoTitle")}</h2>

              <div className="space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                    {t("addressLabel")}
                  </p>
                  <p className="text-sm">{siteConfig.address}</p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                    {t("phoneLabel")}
                  </p>
                  <p className="text-sm">{siteConfig.phone}</p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                    {t("emailInfoLabel")}
                  </p>
                  <p className="text-sm">
                    <Link
                      href={`mailto:${siteConfig.email}`}
                      className="hover:underline"
                    >
                      {siteConfig.email}
                    </Link>
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">{t("hoursTitle")}</h3>
              <div className="space-y-1.5 text-sm text-muted-foreground">
                <p>{t("hoursWeekdays")}</p>
                <p>{t("hoursWeekends")}</p>
                <p>{t("hoursSunday")}</p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">{t("visitTitle")}</h3>
              <p className="text-sm text-muted-foreground">
                {siteConfig.address}
              </p>
            </div>
          </div>
        </div>
      </Shell>
    </main>
  );
}
