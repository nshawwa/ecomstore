import type { NavItemWithOptionalChildren } from "@/types";

import { slugify } from "@/lib/utils";

export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "MILANO",
  description: "Premium home furniture for every room and every style.",
  url: "https://milano.com",
  address: "456 Market Street, San Francisco, CA 94105",
  phone: "+1 (275) 412-3153",
  email: "hello@milano.com",
  mainNav: [
    {
      title: "Shop",
      href: "/shop",
      description: "All the products we have to offer.",
      items: [],
    },
    {
      title: "Our Story",
      href: "/about",
      description: "Learn about MILANO.",
      items: [],
    },
    {
      title: "Brands & Designers",
      href: "/brands",
      description: "Explore our brand partners.",
      items: [],
    },
    {
      title: "Blog",
      href: "/blog",
      description: "Design inspiration and home tips.",
      items: [],
    },
    {
      title: "Contact",
      href: "/contact",
      description: "Get in touch with us.",
      items: [],
    },
  ] satisfies NavItemWithOptionalChildren[],
};
