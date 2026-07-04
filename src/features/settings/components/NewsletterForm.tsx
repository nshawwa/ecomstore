"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { useTranslations } from "next-intl";

export default function NewsletterForm({
  userId,
  subscribed,
}: {
  userId: string;
  subscribed: boolean;
}) {
  const { toast } = useToast();
  const t = useTranslations("common");
  const [active, setActive] = useState(subscribed);
  const [saving, setSaving] = useState(false);
  const supabase = createClient();

  async function toggle() {
    setSaving(true);
    const next = !active;
    const { error } = await supabase
      .from("profiles")
      .update({ newsletter: next })
      .eq("id", userId);
    setSaving(false);
    if (error) {
      toast({ title: t("error"), variant: "destructive" });
    } else {
      setActive(next);
      toast({
        title: next
          ? "Subscribed to newsletter."
          : "Unsubscribed from newsletter.",
      });
    }
  }

  return (
    <div className="space-y-4 max-w-md">
      <p className="text-sm text-muted-foreground">
        {active
          ? "You are currently subscribed to our newsletter."
          : "You are not subscribed to our newsletter."}
      </p>
      <Button
        onClick={toggle}
        disabled={saving}
        variant={active ? "outline" : "default"}
      >
        {saving ? t("loading") : active ? "Unsubscribe" : "Subscribe"}
      </Button>
    </div>
  );
}
