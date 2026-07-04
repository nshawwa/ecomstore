import { getTranslations } from "next-intl/server";

export default async function ProfilePage() {
  const t = await getTranslations("settings");
  return (
    <div className="py-8 px-4">
      <h1 className="text-2xl font-semibold">{t("profilePage")}</h1>
    </div>
  );
}
