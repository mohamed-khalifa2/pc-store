import { ROUTES } from "@/lib/constants";

export const HERO_ARTWORK_SIZES = "(max-width: 1023px) 46vw, 50vw";

export const HERO_IMAGE_PREFIX = "hero";

export const HERO_CTA = {
  label: "Shop components",
  href: ROUTES.products,
  secondaryLabel: "Browse categories",
  secondaryHref: ROUTES.categories,
} as const;
