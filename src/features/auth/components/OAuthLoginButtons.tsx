"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { getURL } from "@/lib/utils";
import { useTranslations } from "next-intl";

import { Icons } from "@/components/layouts/icons";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { createClient } from "@/lib/supabase/client";

function OAuthLoginButtons() {
  const t = useTranslations("auth.signIn");
  const [isLoading, setIsLoading] = useState(false);
  const supabase = createClient();
  const router = useRouter();

  const signWithGoogle = async () => {
    setIsLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: getURL() },
    });
    if (error) router.push("/sign-in");
    setIsLoading(false);
  };

  const signWithGithub = async () => {
    setIsLoading(true);
    await supabase.auth.signInWithOAuth({
      provider: "github",
      options: { redirectTo: getURL() },
    });
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col space-y-3">
      <Button onClick={signWithGoogle} disabled={isLoading}>
        {isLoading && (
          <Spinner className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
        )}
        <Icons.google className="w-4 h-4 mr-5" />
        {t("withGoogle")}
      </Button>

      <Button onClick={signWithGithub} disabled={isLoading}>
        {isLoading && (
          <Spinner className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
        )}
        <Icons.gitHub className="w-4 h-4 mr-5" />
        {t("withGithub")}
      </Button>
    </div>
  );
}

export default OAuthLoginButtons;
