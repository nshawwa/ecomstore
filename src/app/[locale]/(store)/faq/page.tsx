import { getTranslations } from "next-intl/server";
import { Shell } from "@/components/layouts/Shell";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default async function FaqPage() {
  const t = await getTranslations("faq");

  const items = ["1", "2", "3", "4", "5", "6", "7", "8"] as const;

  return (
    <main>
      <Shell className="pt-[80px] pb-16 max-w-3xl space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-semibold">{t("title")}</h1>
          <p className="text-muted-foreground">{t("subtitle")}</p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-2">
          {items.map((n) => (
            <AccordionItem
              key={n}
              value={`item-${n}`}
              className="border rounded-lg px-4"
            >
              <AccordionTrigger className="text-left font-medium">
                {t(`q${n}` as Parameters<typeof t>[0])}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                {t(`a${n}` as Parameters<typeof t>[0])}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Shell>
    </main>
  );
}
