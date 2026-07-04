import { getTranslations } from "next-intl/server";
import { Shell } from "@/components/layouts/Shell";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default async function StoresPage() {
  const t = await getTranslations("stores");

  return (
    <main>
      <Shell className="pt-[80px] pb-16 space-y-12 max-w-3xl">
        <div className="space-y-2">
          <h1 className="text-4xl font-semibold">{t("title")}</h1>
          <p className="text-muted-foreground">{t("subtitle")}</p>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-2xl font-semibold">{t("locationTitle")}</h2>
              <p className="text-sm text-muted-foreground">
                {t("locationAddress")}
              </p>
              <p className="text-sm text-muted-foreground">
                {t("locationPhone")}
              </p>
              <p className="text-sm text-muted-foreground">
                {t("locationEmail")}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold">{t("hoursTitle")}</h3>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>{t("hoursMon")}</p>
                <p>{t("hoursSat")}</p>
                <p>{t("hoursSun")}</p>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold">{t("parkingTitle")}</h3>
              <p className="text-sm text-muted-foreground">
                {t("parkingContent")}
              </p>
            </div>
          </div>

          <div className="bg-zinc-100 dark:bg-zinc-800 rounded-lg h-[280px] flex items-center justify-center text-muted-foreground text-sm">
            Map placeholder
          </div>
        </section>

        <section className="bg-muted/40 rounded-lg p-8 space-y-4">
          <h2 className="text-xl font-semibold">{t("appointmentTitle")}</h2>
          <p className="text-sm text-muted-foreground">
            {t("appointmentContent")}
          </p>
          <Link href="/contact" className={cn(buttonVariants())}>
            {t("appointmentCta")}
          </Link>
        </section>
      </Shell>
    </main>
  );
}
