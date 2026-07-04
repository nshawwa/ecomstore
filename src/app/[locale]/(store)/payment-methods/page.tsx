import { getTranslations } from "next-intl/server";
import { Shell } from "@/components/layouts/Shell";

export default async function PaymentMethodsPage() {
  const t = await getTranslations("paymentMethods");

  return (
    <main>
      <Shell className="pt-[80px] pb-16 space-y-10 max-w-3xl">
        <div className="space-y-2">
          <h1 className="text-4xl font-semibold">{t("title")}</h1>
          <p className="text-muted-foreground">{t("subtitle")}</p>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold border-b pb-2">
            {t("acceptedTitle")}
          </h2>
          <ul className="space-y-2 text-sm leading-relaxed">
            <li>{t("cards")}</li>
            <li>{t("stripe")}</li>
            <li>{t("applePay")}</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold border-b pb-2">
            {t("installmentsTitle")}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t("installmentsContent")}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold border-b pb-2">
            {t("securityTitle")}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t("securityContent")}
          </p>
        </section>
      </Shell>
    </main>
  );
}
