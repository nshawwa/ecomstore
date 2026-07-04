"use client";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import { Icons } from "./icons";
import Branding from "./Branding";
import SocialMedias from "./SocialMedias";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";

export function SideMenu() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const side = isRtl ? "right" : "left";

  const navItems = [
    { key: "shop" as const, href: "/shop" },
    { key: "ourStory" as const, href: "/about" },
    { key: "brandsDesigners" as const, href: "/brands" },
    { key: "blog" as const, href: "/blog" },
    { key: "contact" as const, href: "/contact" },
  ];

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" className="p-0">
          <Icons.menu />
        </Button>
      </SheetTrigger>

      <SheetContent
        side={side}
        className="w-full md:max-w-xl pr-[4rem]"
        closeButtonClassName="w-6 h-6 md:w-10 md:h-10"
      >
        <div className="grid py-8 gap-y-3 ml-12 md:ml-[96px] mt-[120px]">
          {navItems.map(({ key, href }) => (
            <Link key={key} href={href} className="text-xl md:text-3xl">
              {t(key)}
            </Link>
          ))}
        </div>

        <SheetFooter className="fixed grid bottom-[96px] ml-12 md:ml-[96px] space-x-0">
          <Branding className="text-xl md:text-4xl md:mb-3" />

          <div className="mb-8 text-muted-foreground">
            <p className="text-xs md:text-sm ml-0">{siteConfig.address}</p>
            <p className="text-xs md:text-sm ml-0">
              <span>{siteConfig.phone}</span> {` / `}
              <Link
                className="hover:underline hover:text-primary"
                href={`mailto:${siteConfig.email}`}
              >
                {siteConfig.email}
              </Link>
            </p>
          </div>

          <SocialMedias />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
