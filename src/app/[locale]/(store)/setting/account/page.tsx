import { getTranslations } from "next-intl/server";
import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AccountForm from "@/features/settings/components/AccountForm";

export default async function AccountPage() {
  const t = await getTranslations("settings");
  const cookieStore = cookies();
  const supabase = createClient({ cookieStore });
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error || !user) redirect("/sign-in");

  return (
    <div className="py-8 px-4 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{t("accountPage")}</h1>
      </div>
      <AccountForm
        name={(user.user_metadata.name as string) ?? ""}
        email={user.email ?? ""}
      />
    </div>
  );
}
