import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Shell } from "@/components/layouts/Shell";
import { cn } from "@/lib/utils";

export default async function AboutPage() {
  const t = await getTranslations("about");

  const values = [
    { title: t("value1Title"), desc: t("value1Desc") },
    { title: t("value2Title"), desc: t("value2Desc") },
    { title: t("value3Title"), desc: t("value3Desc") },
    { title: t("value4Title"), desc: t("value4Desc") },
  ];

  return (
    <main>
      <section className="relative w-full h-[500px] flex items-center justify-center overflow-hidden">
        <Image
          src="/hero-image.jpg"
          alt="MILANO workshop"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 text-center text-white px-4 max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-widest mb-5 font-medium text-white/70">
            {t("heroSubtitle")}
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            {t("heroTitle")}
          </h1>
          <p className="text-base md:text-lg text-white/80 max-w-xl mx-auto leading-relaxed">
            {t("heroDesc")}
          </p>
        </div>
      </section>

      <Shell>
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center py-6">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">{t("chapter1Title")}</h2>
            <p className="text-muted-foreground leading-relaxed">
              {t("chapter1Content")}
            </p>
          </div>
          <div className="relative h-[360px] w-full overflow-hidden">
            <Image
              src="/assets/bathroom-planning.jpg"
              alt={t("chapter1Title")}
              fill
              className="object-cover object-center"
            />
          </div>
        </section>

        <hr className="border-border/40" />

        <section className="bg-muted/30 px-8 py-12">
          <div className="max-w-2xl space-y-4">
            <h2 className="text-2xl font-semibold">{t("chapter2Title")}</h2>
            <p className="text-muted-foreground leading-relaxed">
              {t("chapter2Content")}
            </p>
          </div>
        </section>

        <hr className="border-border/40" />

        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center py-6">
          <div className="relative h-[360px] w-full overflow-hidden order-last md:order-first">
            <Image
              src="/assets/magnetsection.jpg"
              alt={t("chapter3Title")}
              fill
              className="object-cover object-center"
            />
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">{t("chapter3Title")}</h2>
            <p className="text-muted-foreground leading-relaxed">
              {t("chapter3Content")}
            </p>
          </div>
        </section>

        <hr className="border-border/40" />

        <section className="py-8">
          <h2 className="text-2xl font-semibold mb-10 text-center">
            {t("valuesTitle")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map(({ title, desc }, index) => (
              <div key={index} className="space-y-3">
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </Shell>
    </main>
  );
}
