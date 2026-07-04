import React from "react";
import { Icons } from "./icons";
import { cn } from "@/lib/utils";
import Link from "next/link";

type Props = {
  containerClassName?: string;
  itemsClassName?: string;
};

function SocialMedias({ containerClassName, itemsClassName }: Props) {
  return (
    <div className={cn("flex gap-x-5", containerClassName)}>
      <Link
        href="https://facebook.com/milano"
        target="_blank"
        aria-label="Facebook"
      >
        <Icons.facebook
          className={cn(
            "w-4 h-4 md:w-5 md:h-5 text-muted-foreground hover:text-primary",
            itemsClassName,
          )}
        />
      </Link>

      <Link
        href="https://twitter.com/milano"
        target="_blank"
        aria-label="Twitter"
      >
        <Icons.twitter
          className={cn(
            "w-4 h-4 md:w-5 md:h-5 text-muted-foreground hover:text-primary",
            itemsClassName,
          )}
        />
      </Link>

      <Link href="https://milano.com" target="_blank" aria-label="Website">
        <Icons.globe
          className={cn(
            "w-4 h-4 md:w-5 md:h-5 text-muted-foreground hover:text-primary",
            itemsClassName,
          )}
        />
      </Link>
    </div>
  );
}

export default SocialMedias;
