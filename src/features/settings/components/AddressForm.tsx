"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/components/ui/use-toast";
import { useTranslations } from "next-intl";

const schema = z.object({
  line1: z.string().min(1, "Required"),
  line2: z.string().optional(),
  city: z.string().min(1, "Required"),
  state: z.string().min(1, "Required"),
  postal_code: z.string().min(1, "Required"),
  country: z.string().min(1, "Required"),
});

type FormData = z.infer<typeof schema>;

type Address = Partial<FormData> & { id?: string };

export default function AddressForm({
  userId,
  address,
}: {
  userId: string;
  address: Address | null;
}) {
  const { toast } = useToast();
  const t = useTranslations("common");
  const [saving, setSaving] = useState(false);
  const supabase = createClient();

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      line1: address?.line1 ?? "",
      line2: address?.line2 ?? "",
      city: address?.city ?? "",
      state: address?.state ?? "",
      postal_code: address?.postal_code ?? "",
      country: address?.country ?? "",
    },
  });

  async function onSubmit(data: FormData) {
    setSaving(true);
    const payload = { ...data, userProfileId: userId };
    const { error } = address?.id
      ? await supabase.from("address").update(payload).eq("id", address.id)
      : await supabase.from("address").insert(payload);
    setSaving(false);
    if (error) {
      toast({ title: t("error"), variant: "destructive" });
    } else {
      toast({ title: "Address saved." });
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-4 max-w-md"
      >
        {(
          ["line1", "line2", "city", "state", "postal_code", "country"] as const
        ).map((field) => (
          <FormField
            key={field}
            control={form.control}
            name={field}
            render={({ field: f }) => (
              <FormItem>
                <FormLabel className="capitalize">
                  {field.replace("_", " ")}
                </FormLabel>
                <FormControl>
                  <Input {...f} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}
        <Button type="submit" disabled={saving}>
          {saving ? t("loading") : "Save address"}
        </Button>
      </form>
    </Form>
  );
}
