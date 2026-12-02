"use client";

import Image from "next/image";

import { BLUR_PLACEHOLDER } from "@/lib/constants";
import { isRemoteUrl } from "@/lib/format/asset-url";

type ProductCardImageProps = {
  src: string;
  alt: string;
};

export function ProductCardImage({ src, alt }: ProductCardImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
      placeholder="blur"
      blurDataURL={BLUR_PLACEHOLDER}
      unoptimized={isRemoteUrl(src)}
      className="object-cover opacity-0 transition-[transform,opacity] duration-[var(--duration-slow)] group-hover:scale-105 group-hover:opacity-100 data-[loaded=true]:opacity-85 data-[loaded=true]:group-hover:opacity-100 motion-reduce:transition-none"
      onLoad={(event) => {
        event.currentTarget.dataset.loaded = "true";
      }}
    />
  );
}
