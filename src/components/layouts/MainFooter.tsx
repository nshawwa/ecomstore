import { NavItemWithOptionalChildren } from "@/types";
import Link from "next/link";
import NewsletterForm from "./NewsletterForm";
import Branding from "./Branding";
import { siteConfig } from "@/config/site";
import SocialMedias from "./SocialMedias";
import { getTranslations } from "next-intl/server";

async function MainFooter() {
  const t = await getTranslations("footer");

  const footerSiteMap: NavItemWithOptionalChildren[] = [
    {
      title: t("shop.title"),
      items: [
        {
          title: t("shop.furniture"),
          href: "/collections/furniture",
          items: [],
        },
        {
          title: t("shop.lighting"),
          href: "/shop?category=lighting",
          items: [],
        },
        { title: t("shop.rugs"), href: "/shop?category=rugs", items: [] },
        { title: t("shop.new"), href: "/shop?badge=new_product", items: [] },
        { title: t("shop.sale"), href: "/shop?badge=best_sale", items: [] },
      ],
    },
    {
      title: t("customerService.title"),
      items: [
        {
          title: t("customerService.shippingReturns"),
          href: "/shipping",
          items: [],
        },
        {
          title: t("customerService.storePolicy"),
          href: "/store-policy",
          items: [],
        },
        {
          title: t("customerService.paymentMethods"),
          href: "/payment-methods",
          items: [],
        },
        { title: t("customerService.faq"), href: "/faq", items: [] },
      ],
    },
    {
      title: t("about.title"),
      items: [
        { title: t("about.ourStory"), href: "/about", items: [] },
        { title: t("about.brandsDesigners"), href: "/brands", items: [] },
        { title: t("about.stores"), href: "/stores", items: [] },
        { title: t("about.contact"), href: "/contact", items: [] },
      ],
    },
  ];

  return (
    <footer className="bg-muted-background mt-[80px] md:mt-[180px] border-t border-zinc-600">
      <div className="container pb-10 pt-4 md:pt-8">
        <div className="hidden md:grid grid-cols-5 mb-[80px] gap-x-[100px] place-content-between space-y-9">
          <div className="max-w-md col-span-5 lg:col-span-2">
            <NewsletterForm />
          </div>

          <div className="grid grid-cols-3 col-span-5 lg:col-span-3 gap-x-6 max-w-[680px]">
            {footerSiteMap.map(({ title, items }, index) => (
              <div key={index}>
                <p className="font-semibold mb-3">{title}</p>
                <div className="flex flex-col gap-y-2 flex-wrap">
                  {items?.map((i, idx) => (
                    <Link href={i.href || ""} key={idx} className="text-sm">
                      {i.title}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-x-5 justify-between flex-col md:flex-row md:items-center items-start">
          <div className="flex flex-col md:flex-row gap-x-5 md:items-center items-start mb-4 md:mb-0">
            <Branding className="text-3xl" />
            <div className="text-[10px] font-light">
              <p>{siteConfig.address}</p>
              <p>
                {siteConfig.phone} /{" "}
                <Link
                  className="hover:underline hover:text-primary"
                  href={`mailto:${siteConfig.email}`}
                >
                  {siteConfig.email}
                </Link>
              </p>
            </div>
          </div>

          <SocialMedias containerClassName="mr-12" />
        </div>
      </div>
    </footer>
  );
}

export default MainFooter;
