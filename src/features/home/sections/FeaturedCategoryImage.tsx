"use client";

import Image from "next/image";

import { BLUR_PLACEHOLDER } from "@/lib/constants";
import { isRemoteUrl } from "@/lib/format/asset-url";
import type { CategoryCardData } from "@/features/categories/types";

export function FeaturedCategoryImage({ category }: { category: CategoryCardData }) {
  return (
    <Image
      src={category.imageUrl}
      alt=""
      fill
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      placeholder="blur"
      blurDataURL={BLUR_PLACEHOLDER}
      unoptimized={isRemoteUrl(category.imageUrl)}
      className="object-cover opacity-0 transition-[transform,opacity] duration-[var(--duration-slow)] group-hover:scale-105 data-[loaded=true]:opacity-80 data-[loaded=true]:group-hover:opacity-100 motion-reduce:transition-none"
      onLoad={(event) => {
        event.currentTarget.dataset.loaded = "true";
      }}
    />
  );
}
