import { getTranslations } from "next-intl/server";
import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AddressForm from "@/features/settings/components/AddressForm";

export default async function AddressPage() {
  const t = await getTranslations("settings");
  const cookieStore = cookies();
  const supabase = createClient({ cookieStore });
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error || !user) redirect("/sign-in");

  const { data: address } = await supabase
    .from("address")
    .select("*")
    .eq("userProfileId", user.id)
    .maybeSingle();

  return (
    <div className="py-8 px-4 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{t("address")}</h1>
      </div>
      <AddressForm userId={user.id} address={address} />
    </div>
  );
}
