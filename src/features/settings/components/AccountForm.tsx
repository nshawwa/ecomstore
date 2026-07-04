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
  name: z.string().min(1),
});

type FormData = z.infer<typeof schema>;

export default function AccountForm({
  name,
  email,
}: {
  name: string;
  email: string;
}) {
  const { toast } = useToast();
  const t = useTranslations("common");
  const [saving, setSaving] = useState(false);
  const supabase = createClient();

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name },
  });

  async function onSubmit({ name }: FormData) {
    setSaving(true);
    const { error } = await supabase.auth.updateUser({ data: { name } });
    setSaving(false);
    if (error) {
      toast({ title: t("error"), variant: "destructive" });
    } else {
      toast({ title: "Saved." });
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-4 max-w-md"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormItem>
          <FormLabel>Email</FormLabel>
          <Input value={email} disabled className="opacity-60" />
        </FormItem>
        <Button type="submit" disabled={saving}>
          {saving ? t("loading") : "Save changes"}
        </Button>
      </form>
    </Form>
  );
}
