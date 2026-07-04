import { Shell } from "@/components/layouts/Shell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getTranslations } from "next-intl/server";
import Link from "next/link";

const brands = [
  { key: "brand1", initials: "AS" },
  { key: "brand2", initials: "NF" },
  { key: "brand3", initials: "TL" },
  { key: "brand4", initials: "BM" },
  { key: "brand5", initials: "HO" },
  { key: "brand6", initials: "FL" },
] as const;

export default async function BrandsPage() {
  const t = await getTranslations("brands");

  return (
    <main>
      <Shell className="pt-[80px] pb-12">
        <div className="space-y-4">
          <h1 className="text-4xl font-semibold">{t("title")}</h1>
          <p className="text-muted-foreground">{t("subtitle")}</p>
          <p className="max-w-2xl">{t("intro")}</p>
        </div>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">{t("featuredTitle")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {brands.map(({ key, initials }) => (
              <div key={key} className="space-y-3">
                <div className="bg-zinc-100 dark:bg-zinc-800 rounded-lg h-32 flex items-center justify-center">
                  <span className="text-3xl font-bold text-zinc-400">
                    {initials}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-lg">
                    {t(`${key}Name` as Parameters<typeof t>[0])}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {t(`${key}Origin` as Parameters<typeof t>[0])}
                  </p>
                </div>
                <p className="text-sm">
                  {t(`${key}Desc` as Parameters<typeof t>[0])}
                </p>
              </div>
            ))}
          </div>
        </section>
      </Shell>

      <section className="w-full bg-muted/50 py-16">
        <div className="container flex flex-col items-center text-center space-y-4">
          <h2 className="text-2xl font-semibold">{t("joinTitle")}</h2>
          <p className="text-muted-foreground max-w-md">{t("joinDesc")}</p>
          <Link href="/contact" className={cn(buttonVariants())}>
            {t("joinCta")}
          </Link>
        </div>
      </section>
    </main>
  );
}
