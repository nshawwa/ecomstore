"use client";
import React from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { useTranslations } from "next-intl";

function NewsletterForm() {
  const t = useTranslations("footer.newsletter");
  return (
    <form>
      <h3 className="text-xl mb-5 font-light">{t("heading")}</h3>
      <div className="space-y-3 mb-5">
        <Label>{t("emailLabel")}</Label>
        <Input placeholder={t("emailPlaceholder")} />
      </div>
      <Button type="submit" variant={"outline"} size="lg">
        {t("submit")}
      </Button>
    </form>
  );
}

export default NewsletterForm;
