import { cn } from "@/lib/utils/cn";

import { HeroArtwork } from "@/features/home/components/hero/HeroArtwork";
import { HeroCopy } from "@/features/home/components/hero/HeroCopy";
import { HeroFeatureIcons } from "@/features/home/components/hero/HeroFeatureIcons";

type HeroBannerProps = {
  title: string;
  subtitle: string;
  imageSrc?: string;
  imageAlt?: string;
};

export function HeroBanner({ title, subtitle, imageSrc, imageAlt }: HeroBannerProps) {
  return (
    <div className="relative isolate flex min-h-[calc(100svh-var(--header-height))] flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="from-black-950 via-black-900 to-black-950 pointer-events-none absolute inset-0 bg-gradient-to-br opacity-80"
      />

      <div
        className={cn(
          "max-w-container-store relative mx-auto grid w-full flex-1 items-center gap-4 px-5 py-3 sm:gap-10 sm:px-8 sm:py-14 lg:gap-16 lg:px-12 lg:py-12",
          imageSrc && "lg:grid-cols-[0.9fr_1.1fr]",
        )}
      >
        <div className={cn("min-w-0", imageSrc && "order-2 lg:order-1")}>
          <HeroCopy title={title} subtitle={subtitle} />
        </div>
        {imageSrc ? (
          <div className="order-1 min-w-0 lg:order-2">
            <HeroArtwork src={imageSrc} alt={imageAlt} />
          </div>
        ) : null}
      </div>

      <HeroFeatureIcons />
    </div>
  );
}
