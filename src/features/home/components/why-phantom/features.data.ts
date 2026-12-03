export type WhyPhantomIcon = "shield" | "truck" | "message" | "wrench";

/** Desktop bento slot: one-column stack halves, two-column feature, or full-height single. */
export type WhyPhantomPlacement = "stack-top" | "stack-bottom" | "feature" | "tall";

export type WhyPhantomFeature = {
  id: string;
  icon: WhyPhantomIcon;
  title: string;
  description: string;
  stat: string;
  placement: WhyPhantomPlacement;
  /** Only the feature card renders an optional CTA. */
  ctaLabel?: string;
};

export const WHY_PHANTOM_FEATURES: readonly WhyPhantomFeature[] = [
  {
    id: "verified-parts",
    icon: "shield",
    title: "Verified parts",
    description: "Every component is checked and tested before it ships.",
    stat: "100% tested",
    placement: "stack-top",
  },
  {
    id: "fast-delivery",
    icon: "truck",
    title: "Fast delivery",
    description: "Quick, tracked shipping across Egypt.",
    stat: "24-72h",
    placement: "stack-bottom",
  },
  {
    id: "upgrade-advice",
    icon: "message",
    title: "Upgrade advice",
    description: "Real people help you pick compatible upgrades.",
    stat: "Free consultation",
    placement: "feature",
    ctaLabel: "Ask a builder",
  },
  {
    id: "builder-tested",
    icon: "wrench",
    title: "Builder-tested picks",
    description: "Parts our own builders trust in real rigs.",
    stat: "Hand-picked",
    placement: "tall",
  },
];
