"use client";
import React from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Icons } from "@/components/layouts/icons";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

function EmptyCart() {
  const t = useTranslations("cart");
  return (
    <section className="w-full border border-foreground min-h-[450px] flex flex-col gap-5 justify-center items-center">
      <p className="text-muted-foreground text-sm">{t("empty")}</p>
      <Link
        href="/shop"
        className={cn(buttonVariants({ size: "lg" }), "font-semibold")}
      >
        <Icons.cart className="mr-3 w-5 h-5" />
        {t("continueShopping")}
      </Link>
    </section>
  );
}

export default EmptyCart;
