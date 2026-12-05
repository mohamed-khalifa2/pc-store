import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/constants";

import { SITE_CONTENT_KEYS } from "@/features/site-content/config/keys";
import type { SiteContent } from "@/features/site-content/types";

export const DEFAULT_SITE_CONTENT: SiteContent = {
  [SITE_CONTENT_KEYS.name]: SITE_NAME,
  [SITE_CONTENT_KEYS.description]: SITE_DESCRIPTION,
  [SITE_CONTENT_KEYS.email]: "sales@example.com",
  [SITE_CONTENT_KEYS.phone]: "+20 100 000 0000",
  [SITE_CONTENT_KEYS.address]: "Cairo, Egypt",
  [SITE_CONTENT_KEYS.shippingNote]: "Free Cairo delivery on orders above 10,000 EGP.",
  [SITE_CONTENT_KEYS.homeTitle]: `${SITE_NAME} — Builds that refuse to compromise`,
  [SITE_CONTENT_KEYS.seoTitle]: `${SITE_NAME} — PC parts and upgrades`,
  [SITE_CONTENT_KEYS.seoDescription]: SITE_DESCRIPTION,
  [SITE_CONTENT_KEYS.footerText]: `© ${SITE_NAME}. All rights reserved.`,
  [SITE_CONTENT_KEYS.socialFacebook]: "https://facebook.com",
  [SITE_CONTENT_KEYS.socialInstagram]: "https://instagram.com",
  [SITE_CONTENT_KEYS.socialX]: "https://x.com",
  [SITE_CONTENT_KEYS.heroTitle]: "Built for power",
  [SITE_CONTENT_KEYS.heroSubtitle]:
    "Every case, board, and cooler is picked to hold serious performance.",
  [SITE_CONTENT_KEYS.heroImage]: "",
  [SITE_CONTENT_KEYS.heroImageAlt]: "",
  [SITE_CONTENT_KEYS.bundlesDefinitions]: "[]",
};
