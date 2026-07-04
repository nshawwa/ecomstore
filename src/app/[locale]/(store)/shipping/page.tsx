import { getTranslations } from "next-intl/server";
import { Shell } from "@/components/layouts/Shell";

export default async function ShippingPage() {
  const t = await getTranslations("shipping");

  return (
    <main>
      <Shell className="pt-[80px] pb-16 space-y-10 max-w-3xl">
        <div className="space-y-2">
          <h1 className="text-4xl font-semibold">{t("title")}</h1>
          <p className="text-muted-foreground">{t("subtitle")}</p>
        </div>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">
            {t("shippingTitle")}
          </h2>
          <ul className="space-y-3 text-sm leading-relaxed">
            <li>{t("shippingFreeThreshold")}</li>
            <li>{t("shippingEstimate")}</li>
            <li>{t("shippingExpress")}</li>
            <li>{t("shippingInternational")}</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">
            {t("returnsTitle")}
          </h2>
          <ul className="space-y-3 text-sm leading-relaxed">
            <li>{t("returnsPolicy")}</li>
            <li>{t("returnsNonEligible")}</li>
            <li>{t("returnsProcess")}</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold border-b pb-2">
            {t("refundsTitle")}
          </h2>
          <p className="text-sm leading-relaxed">{t("refundsPolicy")}</p>
        </section>
      </Shell>
    </main>
  );
}
