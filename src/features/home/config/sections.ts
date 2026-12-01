import type { BannerVariant } from "@/features/banners/config/variants";

export const HOME_SECTION_KIND = {
  hero: "hero",
  banners: "banners",
  newArrivals: "new_arrivals",
  featuredProducts: "featured_products",
  bundles: "bundles",
  featuredCategories: "featured_categories",
  whyUs: "why_us",
  buildCta: "build_cta",
  ourStory: "our_story",
  newsletter: "newsletter",
  footerCta: "footer_cta",
} as const;

export type HomeSectionKind = (typeof HOME_SECTION_KIND)[keyof typeof HOME_SECTION_KIND];

export const DEFAULT_SECTION_LIMITS = {
  categories: 6,
  products: 4,
  newArrivals: 4,
} as const;

export const DEFAULT_BANNER_VARIANTS: readonly BannerVariant[] = ["full", "split", "strip"];
