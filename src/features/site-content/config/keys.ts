export const SITE_CONTENT_KEYS = {
  name: "site.name",
  description: "site.description",
  email: "contact.email",
  phone: "contact.phone",
  address: "contact.address",
  shippingNote: "shipping.note",
  homeTitle: "seo.home_title",
  seoTitle: "seo.title",
  seoDescription: "seo.description",
  footerText: "footer.text",
  socialFacebook: "social.facebook",
  socialInstagram: "social.instagram",
  socialX: "social.x",
  heroTitle: "home.hero.title",
  heroSubtitle: "home.hero.subtitle",
  heroImage: "home.hero.image",
  heroImageAlt: "home.hero.image_alt",
  bundlesDefinitions: "bundles.definitions",
} as const;

export type SiteContentKey = (typeof SITE_CONTENT_KEYS)[keyof typeof SITE_CONTENT_KEYS];
