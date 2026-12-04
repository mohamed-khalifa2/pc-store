import type { RefObject } from "react";

import { cn } from "@/lib/utils/cn";

import { HeroArtwork } from "@/features/scroll-hero/components/HeroArtwork";
import { HeroCopy } from "@/features/scroll-hero/components/HeroCopy";
import { HeroFeatureIcons } from "@/features/scroll-hero/components/HeroFeatureIcons";
import { HERO_STEPS, type HeroStep } from "@/features/scroll-hero/config/steps";

type HeroHeaderProps = {
  title?: string | null;
  subtitle?: string | null;
  imageSrc?: string;
  imageAlt?: string;
  steps?: readonly HeroStep[];
  imageRef?: RefObject<HTMLDivElement | null>;
  glowRef?: RefObject<HTMLDivElement | null>;
  copyRef?: RefObject<HTMLDivElement | null>;
  imageLoaded?: boolean;
  onImageLoad?: () => void;
};

export function HeroHeader({
  title,
  subtitle,
  imageSrc,
  imageAlt,
  steps = HERO_STEPS,
  imageRef,
  glowRef,
  copyRef,
  imageLoaded = false,
  onImageLoad,
}: HeroHeaderProps) {
  const hasArtwork = Boolean(imageSrc);

  return (
    <div className="relative isolate flex min-h-[calc(100dvh-var(--header-height))] flex-col overflow-hidden">
      <div
        ref={glowRef}
        aria-hidden="true"
        className="animate-hero-glow bg-accent/10 pointer-events-none absolute -top-40 -right-24 size-[38rem] rounded-full blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="from-black-950 via-black-900 to-black-950 pointer-events-none absolute inset-0 bg-gradient-to-br opacity-80"
      />

      <div
        className={cn(
          "max-w-container-store relative mx-auto grid w-full flex-1 items-center gap-4 px-5 py-3 sm:gap-10 sm:px-8 sm:py-14 lg:gap-16 lg:px-12 lg:py-12",
          hasArtwork && "lg:grid-cols-[0.9fr_1.1fr]",
        )}
      >
        <div ref={copyRef} className={cn("min-w-0", hasArtwork && "order-2 lg:order-1")}>
          <HeroCopy title={title} subtitle={subtitle} steps={steps} />
        </div>
        {imageSrc ? (
          <div className="order-1 min-w-0 lg:order-2">
            <div
              className={cn(
                "transition-opacity duration-[var(--duration-normal)]",
                !imageLoaded && "opacity-0",
              )}
            >
              <HeroArtwork src={imageSrc} alt={imageAlt} imageRef={imageRef} onLoad={onImageLoad} />
            </div>
          </div>
        ) : null}
      </div>

      <HeroFeatureIcons />
    </div>
  );
}
