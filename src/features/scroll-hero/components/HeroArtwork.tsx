"use client";

import Image from "next/image";
import type { RefObject } from "react";

import { BLUR_PLACEHOLDER } from "@/lib/constants";

import { HERO_ARTWORK_SIZES } from "@/features/scroll-hero/config/hero-artwork";

type HeroArtworkProps = {
  src: string;
  alt?: string;
  imageRef?: RefObject<HTMLDivElement | null>;
  onLoad?: () => void;
};

export function HeroArtwork({ src, alt = "", imageRef, onLoad }: HeroArtworkProps) {
  return (
    <div
      ref={imageRef}
      data-hero-artwork
      className="relative mx-auto flex aspect-square w-full max-w-[30rem] items-center justify-center lg:max-w-[40rem]"
    >
      <div className="relative w-full">
        <div className="animate-hero-float relative aspect-[1338/1085] w-full motion-reduce:animate-none">
          <Image
            src={src}
            alt={alt}
            fill
            sizes={HERO_ARTWORK_SIZES}
            placeholder="blur"
            blurDataURL={BLUR_PLACEHOLDER}
            preload
            draggable={false}
            className="object-contain drop-shadow-[0_28px_60px_rgba(0,0,0,0.65)]"
            onLoad={onLoad}
          />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="bg-black-950/80 absolute inset-x-[10%] bottom-[8%] h-8 rounded-[100%] blur-2xl"
      />
    </div>
  );
}
