import { ROUTES, SITE_NAME } from "@/lib/constants";

export const OUR_STORY = {
  eyebrow: "Our story",
  title: "Built by people who build",
  subtitle: "We started with a simple idea: a PC should feel complete, not assembled by guesswork.",
  paragraphs: [
    `${SITE_NAME} exists for builders who care about compatibility, performance, and the details that make a machine feel finished.`,
    "Every part we stock is selected as part of a complete build path, so upgrades stay predictable and support does not stop at checkout.",
  ],
  ctaLabel: "More about us",
  ctaHref: ROUTES.about,
} as const;
