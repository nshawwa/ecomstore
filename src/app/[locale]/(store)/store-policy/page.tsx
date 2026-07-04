import { getTranslations } from "next-intl/server";
import { Shell } from "@/components/layouts/Shell";

export default async function StorePolicyPage() {
  const t = await getTranslations("storePolicy");

  const sections = [
    { title: t("privacyTitle"), content: t("privacyContent") },
    { title: t("paymentTitle"), content: t("paymentContent") },
    { title: t("warrantyTitle"), content: t("warrantyContent") },
    { title: t("damageTitle"), content: t("damageContent") },
    { title: t("pricingTitle"), content: t("pricingContent") },
  ];

  return (
    <main>
      <Shell className="pt-[80px] pb-16 space-y-10 max-w-3xl">
        <div className="space-y-2">
          <h1 className="text-4xl font-semibold">{t("title")}</h1>
          <p className="text-muted-foreground">{t("subtitle")}</p>
        </div>

        {sections.map(({ title, content }) => (
          <section key={title} className="space-y-3">
            <h2 className="text-xl font-semibold border-b pb-2">{title}</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {content}
            </p>
          </section>
        ))}
      </Shell>
    </main>
  );
}
