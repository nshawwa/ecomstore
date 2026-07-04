import { Shell } from "@/components/layouts/Shell";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { OrderProgress } from "@/features/orders";
import { getTranslations } from "next-intl/server";
import Link from "next/link";

type TrackOrderProps = {
  params: { orderId: string };
};

export default async function TrackOrderPage({
  params: { orderId },
}: TrackOrderProps) {
  const t = await getTranslations("orders");

  return (
    <Shell layout="narrow">
      <h2 className="text-xl font-semibold">{t("onItsWay")}</h2>
      <div>
        <p>
          <span className="font-semibold">{t("orderStatus")}: </span>
          {t("confirmed")}
        </p>
        <p>
          <span className="font-semibold">{t("orderId")}: </span>
          {`#${orderId}`}
        </p>
        <OrderProgress />
      </div>

      <section className="grid grid-cols-3 gap-x-5">
        <Card>
          <CardHeader className="font-semibold">
            {t("shippingAddress")}
          </CardHeader>
          <CardContent>
            <p>Milano Furniture</p>
            <p>456 Market Street</p>
            <p>San Francisco, CA 94105</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="font-semibold">{t("trackOrder")}</CardHeader>
          <CardContent>
            <Link href="/" className="text-blue-700 hover:underline">
              #{orderId}
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="font-semibold">{t("needHelp")}</CardHeader>
          <CardContent>
            <Link href="/contact" className="text-blue-700 hover:underline">
              {t("contactSupport")}
            </Link>
          </CardContent>
        </Card>
      </section>
    </Shell>
  );
}
