import SectionHeading from "@/components/layouts/SectionHeading";
import { Shell } from "@/components/layouts/Shell";
import { Skeleton } from "@/components/ui/skeleton";
import { CollectionBanner } from "@/features/collections";
import { SearchProductsGridSkeleton } from "@/features/products";
import {
  FilterSelections,
  SearchProductsInifiteScroll,
} from "@/features/search";
import { CollectionRouteQueryDocument } from "@/gql/graphql";
import { getClient } from "@/lib/urql";
import { t, toTitleCase, unslugify } from "@/lib/utils";
import { notFound } from "next/navigation";
import { Suspense } from "react";

interface CategoryPageProps {
  params: { locale: string; collectionSlug: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

export function generateMetadata({ params }: CategoryPageProps) {
  return {
    title: `MILANO | ${toTitleCase(unslugify(params.collectionSlug))}`,
    description: `Shop the ${toTitleCase(unslugify(params.collectionSlug))} collection at MILANO.`,
  };
}

const CollectionRouteQuery = CollectionRouteQueryDocument;

async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { collectionSlug, locale } = params;

  const { data } = await getClient().query(CollectionRouteQuery, {
    collectionSlug,
  });

  const edge = data?.collectionsCollection?.edges?.[0];
  if (!edge?.node) return notFound();

  const collection = edge.node;
  if (!collection.productsCollection?.edges) return notFound();

  const record = collection as Record<string, unknown>;
  const displayTitle = t(record, "title", locale) || collection.title;
  const displayDescription =
    t(record, "description", locale) || collection.description;

  return (
    <Shell>
      <CollectionBanner collectionBannerData={collection} />
      <SectionHeading heading={displayTitle} description={displayDescription} />

      <Suspense
        fallback={
          <div>
            <Skeleton className="max-w-xl h-8 mb-3" />
            <Skeleton className="max-w-2xl h-8" />
          </div>
        }
      >
        <FilterSelections shopLayout={false} />
      </Suspense>

      <Suspense fallback={<SearchProductsGridSkeleton />}>
        <SearchProductsInifiteScroll collectionId={collection.id} />
      </Suspense>
    </Shell>
  );
}

export default CategoryPage;
