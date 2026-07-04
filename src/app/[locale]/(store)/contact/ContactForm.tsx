"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function ContactForm() {
  const t = useTranslations("contact");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center space-y-3">
        <h3 className="text-2xl font-semibold">{t("successTitle")}</h3>
        <p className="text-muted-foreground max-w-sm">{t("successDesc")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1.5">
        <Label htmlFor="name">{t("nameLabel")}</Label>
        <Input
          id="name"
          type="text"
          placeholder={t("namePlaceholder")}
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="email">{t("emailLabel")}</Label>
        <Input
          id="email"
          type="email"
          placeholder={t("emailPlaceholder")}
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="subject">{t("subjectLabel")}</Label>
        <Input
          id="subject"
          type="text"
          placeholder={t("subjectPlaceholder")}
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message">{t("messageLabel")}</Label>
        <Textarea
          id="message"
          placeholder={t("messagePlaceholder")}
          className="min-h-[140px]"
          required
        />
      </div>

      <Button type="submit" className="w-full">
        {t("submit")}
      </Button>
    </form>
  );
}
