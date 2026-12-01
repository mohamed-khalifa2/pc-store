import { CategoryStrip } from "@/features/banners/components/CategoryStrip";
import { FullWidthPromo } from "@/features/banners/components/FullWidthPromo";
import { SplitBanner } from "@/features/banners/components/SplitBanner";
import type { Banner } from "@/features/banners/types";
import { HOME_LAYOUT } from "@/features/home/config/layout";

type BannersSectionProps = {
  banners: Banner[];
};

export function BannersSection({ banners }: BannersSectionProps) {
  if (banners.length === 0) return null;

  return (
    <section aria-labelledby="banners-heading" className="space-y-4">
      <h2 id="banners-heading" className="sr-only">
        {HOME_LAYOUT.banners.title}
      </h2>
      {banners.map((banner) => {
        if (banner.variant === "split") return <SplitBanner key={banner.id} banner={banner} />;
        if (banner.variant === "strip") return <CategoryStrip key={banner.id} banner={banner} />;
        return <FullWidthPromo key={banner.id} banner={banner} />;
      })}
    </section>
  );
}
