import { ROUTES, SITE_NAME } from "@/lib/constants";

import { BUNDLE_COPY } from "@/features/bundles/config/copy";
import { OUR_STORY } from "@/features/home/config/our-story";
import { DEFAULT_BANNER_VARIANTS } from "@/features/home/config/sections";

export const HOME_LAYOUT = {
  hero: {
    id: "home-hero",
    title: "Built for the next level",
    subtitle: "Parts, prebuilts, and expert support.",
    badge: "New season",
  },
  banners: {
    id: "home-banners",
    title: "Latest drops",
    subtitle: "Campaigns and launches.",
    limit: 3,
    variants: DEFAULT_BANNER_VARIANTS,
  },
  newArrivals: {
    id: "home-new-arrivals",
    title: "New arrivals",
    subtitle: "The latest parts to land in the store.",
    limit: 4,
  },
  featuredProducts: {
    id: "home-featured",
    title: "Featured builds",
    subtitle: "Hand-picked components for serious builders.",
    limit: 4,
  },
  bundles: {
    id: "home-bundles",
    title: BUNDLE_COPY.homeTitle,
    subtitle: BUNDLE_COPY.homeDescription,
  },
  featuredCategories: {
    id: "home-categories",
    title: "Shop by category",
    subtitle: "Find the right upgrade fast.",
  },
  whyUs: {
    id: "home-why-us",
    title: `Why ${SITE_NAME}`,
    subtitle: "Built by builders, backed by real support.",
    points: ["Verified parts", "Fast delivery", "Upgrade advice", "Builder-tested picks"],
  },
  buildCta: {
    id: "home-build-cta",
    title: "Build with confidence",
    subtitle: "Pick compatible parts without the guesswork.",
    label: "Start a build",
    href: ROUTES.products,
  },
  ourStory: {
    id: "home-our-story",
    title: OUR_STORY.title,
    subtitle: OUR_STORY.subtitle,
    paragraphs: [...OUR_STORY.paragraphs],
    label: OUR_STORY.ctaLabel,
    href: OUR_STORY.ctaHref,
  },
  newsletter: {
    id: "home-newsletter",
    title: "Stay in the loop",
    subtitle: "Drops, deals, and build guides. No noise.",
  },
  footerCta: {
    id: "home-footer-cta",
    title: "Ready to upgrade?",
    subtitle: "The next build starts here.",
    label: "Shop all parts",
    href: ROUTES.products,
  },
} as const;
