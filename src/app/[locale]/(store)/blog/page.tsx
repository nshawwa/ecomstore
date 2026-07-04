import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { Shell } from "@/components/layouts/Shell";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const cardBgColors = [
  "bg-zinc-900",
  "bg-stone-700",
  "bg-emerald-900",
  "bg-amber-900",
  "bg-indigo-900",
  "bg-zinc-900",
];

const romanNumerals = ["I", "II", "III", "IV", "V", "VI"];

export default async function BlogPage() {
  const t = await getTranslations("blog");

  const posts = [
    {
      title: t("post1Title"),
      excerpt: t("post1Excerpt"),
      category: t("post1Category"),
      date: t("post1Date"),
      min: t("post1Min"),
    },
    {
      title: t("post2Title"),
      excerpt: t("post2Excerpt"),
      category: t("post2Category"),
      date: t("post2Date"),
      min: t("post2Min"),
    },
    {
      title: t("post3Title"),
      excerpt: t("post3Excerpt"),
      category: t("post3Category"),
      date: t("post3Date"),
      min: t("post3Min"),
    },
    {
      title: t("post4Title"),
      excerpt: t("post4Excerpt"),
      category: t("post4Category"),
      date: t("post4Date"),
      min: t("post4Min"),
    },
    {
      title: t("post5Title"),
      excerpt: t("post5Excerpt"),
      category: t("post5Category"),
      date: t("post5Date"),
      min: t("post5Min"),
    },
    {
      title: t("post6Title"),
      excerpt: t("post6Excerpt"),
      category: t("post6Category"),
      date: t("post6Date"),
      min: t("post6Min"),
    },
  ];

  return (
    <Shell>
      <div className="pt-[80px] pb-12 text-center">
        <h1 className="text-4xl font-semibold tracking-tight">{t("title")}</h1>
        <p className="mt-3 text-muted-foreground">{t("subtitle")}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post, index) => (
          <article
            key={`blog-post-${index}`}
            className="flex flex-col rounded-lg overflow-hidden border bg-card"
          >
            <div
              className={cn(
                "h-48 flex items-center justify-center",
                cardBgColors[index],
              )}
            >
              <span className="text-6xl font-bold text-white/30 select-none">
                {romanNumerals[index]}
              </span>
            </div>

            <div className="flex flex-col flex-1 p-5 gap-3">
              <Badge variant="secondary" className="w-fit text-xs">
                {post.category}
              </Badge>

              <h2 className="font-semibold text-lg leading-snug">
                {post.title}
              </h2>

              <p className="text-xs text-muted-foreground">
                {post.date}
                <span className="mx-1.5">·</span>
                {t("minRead", { min: post.min })}
              </p>

              <p className="text-sm text-muted-foreground line-clamp-3 flex-1">
                {post.excerpt}
              </p>

              <Link
                href="#"
                className="text-sm font-medium underline-offset-4 hover:underline mt-1 w-fit"
              >
                {t("readMore")}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </Shell>
  );
}
