import { useLocale } from "next-intl";
import { formatPrice } from "@/lib/utils";

export function useFormatPrice() {
  const locale = useLocale();
  return (price: number | string) => formatPrice(price, locale);
}
