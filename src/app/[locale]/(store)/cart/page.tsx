import CartSection from "@/features/carts/components/CartSection";
import CartSectionSkeleton from "@/features/carts/components/CartSectionSkeleton";
import { Shell } from "@/components/layouts/Shell";
import {
  RecommendationProducts,
  RecommendationProductsSkeleton,
} from "@/features/products";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { Suspense } from "react";

export default async function CartPage() {
  const t = await getTranslations("cart");

  return (
    <Shell>
      <section className="flex justify-between items-center py-8">
        <h1 className="text-3xl">{t("title")}</h1>
        <Link href="/shop">{t("continueShopping")}</Link>
      </section>

      <Suspense fallback={<CartSectionSkeleton />}>
        <CartSection />
      </Suspense>

      <Suspense fallback={<RecommendationProductsSkeleton />}>
        <RecommendationProducts />
      </Suspense>
    </Shell>
  );
}
