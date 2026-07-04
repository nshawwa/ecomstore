import { getTranslations } from "next-intl/server";

export default async function ErrorPage() {
  const t = await getTranslations("common");
  return <p className="text-center py-20 text-lg">{t("error")}</p>;
}
