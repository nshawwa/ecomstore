"use client";
import { useTranslations } from "next-intl";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SelectCollection } from "@/lib/supabase/schema";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";
import { Button } from "../../../components/ui/button";
import { Separator } from "../../../components/ui/separator";

type Props = { collections: SelectCollection[] };

function FilterSheet({ collections }: Props) {
  const t = useTranslations("search");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = React.useTransition();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button aria-label="Filter products" size="sm" disabled={isPending}>
          {t("filters")}
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetHeader className="px-1">
          <SheetTitle>{t("filters")}</SheetTitle>
        </SheetHeader>
        <Separator />
        <div className="flex flex-1 flex-col gap-5 overflow-hidden px-1">
          {collections?.length ? (
            <div className="space-y-4">
              <h3 className="text-sm font-medium tracking-wide text-foreground">
                Categories
              </h3>
            </div>
          ) : null}
          {collections ? (
            <div className="space-y-4">
              <h3 className="text-sm font-medium tracking-wide text-foreground">
                Subcategories
              </h3>
            </div>
          ) : null}
          {false ? (
            <div className="space-y-3">
            </div>
          ) : null}
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default FilterSheet;
