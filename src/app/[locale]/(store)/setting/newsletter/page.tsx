import { getTranslations } from "next-intl/server";
import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import NewsletterForm from "@/features/settings/components/NewsletterForm";

export default async function NewsletterPage() {
  const t = await getTranslations("settings");
  const cookieStore = cookies();
  const supabase = createClient({ cookieStore });
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error || !user) redirect("/sign-in");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  return (
    <div className="py-8 px-4 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{t("newsletterPage")}</h1>
      </div>
      <NewsletterForm
        userId={user.id}
        subscribed={profile?.newsletter ?? false}
      />
    </div>
  );
}
