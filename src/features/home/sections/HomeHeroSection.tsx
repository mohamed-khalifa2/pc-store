import { resolveAssetUrl } from "@/lib/format/asset-url";
import { STORAGE_BUCKETS } from "@/lib/constants";

import { ScrollHeroLoader } from "@/features/home/components/ScrollHeroLoader";
import { getHeroSteps } from "@/features/scroll-hero/lib/hero-steps-from-content";
import { HOME_LAYOUT } from "@/features/home/config/layout";
import { SITE_CONTENT_KEYS } from "@/features/site-content/config/keys";
import { getSiteText } from "@/features/site-content/lib/get-site-text";
import type { SiteContent } from "@/features/site-content/types";

type HomeHeroSectionProps = {
  content: SiteContent;
};

export function HomeHeroSection({ content }: HomeHeroSectionProps) {
  const title = getSiteText(content, SITE_CONTENT_KEYS.heroTitle, HOME_LAYOUT.hero.title);
  const subtitle = getSiteText(content, SITE_CONTENT_KEYS.heroSubtitle, HOME_LAYOUT.hero.subtitle);
  const imagePath = getSiteText(content, SITE_CONTENT_KEYS.heroImage, "");
  const imageAlt = getSiteText(content, SITE_CONTENT_KEYS.heroImageAlt, "");
  const imageSrc = imagePath ? resolveAssetUrl(imagePath, STORAGE_BUCKETS.siteAssets, "") : "";

  return (
    <ScrollHeroLoader
      title={title}
      subtitle={subtitle}
      imageSrc={imageSrc || undefined}
      imageAlt={imageAlt || undefined}
      steps={getHeroSteps(content)}
    />
  );
}
