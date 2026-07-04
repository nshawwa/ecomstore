import { Shell } from "@/components/layouts/Shell";
import { buttonVariants } from "@/components/ui/button";
import createClient from "@/lib/supabase/server";
import { cn, keytoUrl, t as tr } from "@/lib/utils";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";

type CollectionRow = {
  id: string;
  label: string;
  slug: string;
  title: string;
  description: string;
  translations: Record<string, Record<string, string>> | null;
  order: number | null;
  featured_image_id: string;
};

type MediaRow = {
  id: string;
  key: string;
  alt: string;
};

interface CollectionPageProps {
  params: { locale: string };
}

export default async function CollectionsPage({ params }: CollectionPageProps) {
  const { locale } = params;
  const t = await getTranslations("collections");

  const cookieStore = cookies();
  const supabase = createClient({ cookieStore });

  const { data: collectionsRaw } = await supabase
    .from("collections")
    .select(
      "id, label, slug, title, description, translations, order, featured_image_id",
    )
    .order("order", { ascending: true, nullsFirst: false });

  const collections: CollectionRow[] = collectionsRaw ?? [];

  const imageIds = collections.map((c) => c.featured_image_id).filter(Boolean);

  const { data: mediasRaw } = await supabase
    .from("medias")
    .select("id, key, alt")
    .in("id", imageIds);

  const mediasMap: Record<string, MediaRow> = Object.fromEntries(
    (mediasRaw ?? []).map((m: MediaRow) => [m.id, m]),
  );

  return (
    <main>
      <Shell>
        <div className="pt-[80px] pb-8">
          <h1 className="text-4xl font-semibold mb-3">{t("title")}</h1>
          <p className="text-muted-foreground max-w-2xl">{t("subtitle")}</p>
        </div>

        {collections.length === 0 ? (
          <p className="text-muted-foreground py-12">{t("empty")}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-16">
            {collections.map((collection) => {
              const media = mediasMap[collection.featured_image_id];
              const displayLabel =
                tr(collection as Record<string, unknown>, "label", locale) ||
                collection.label;
              const displayDescription =
                tr(
                  collection as Record<string, unknown>,
                  "description",
                  locale,
                ) || collection.description;

              return (
                <Link
                  key={collection.id}
                  href={`/collections/${collection.slug}`}
                  className="group relative block overflow-hidden rounded-lg"
                >
                  <div className="relative h-[420px] w-full bg-secondary">
                    <Image
                      src={keytoUrl(media?.key)}
                      alt={media?.alt ?? displayLabel}
                      fill
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h2 className="text-2xl font-semibold mb-1">
                        {displayLabel}
                      </h2>
                      <p className="text-sm text-white/70 mb-4 line-clamp-2">
                        {displayDescription}
                      </p>
                      <span
                        className={cn(
                          buttonVariants({ variant: "outline", size: "sm" }),
                          "border-white text-white hover:bg-white hover:text-zinc-900 pointer-events-none",
                        )}
                      >
                        {t("shopCollection")}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </Shell>
    </main>
  );
}
