import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

import {
  FeatureCard,
  type FeatureCardVariant,
} from "@/features/home/components/why-phantom/FeatureCard";
import {
  WHY_PHANTOM_FEATURES,
  type WhyPhantomPlacement,
} from "@/features/home/components/why-phantom/features.data";
import { HOME_LAYOUT } from "@/features/home/config/layout";
import { cn } from "@/lib/utils/cn";

const HEADING_ID = `${HOME_LAYOUT.whyUs.id}-heading`;

const DESKTOP_PLACEMENT: Record<WhyPhantomPlacement, string> = {
  "stack-top": "lg:col-start-1 lg:row-start-1",
  "stack-bottom": "lg:col-start-1 lg:row-start-2",
  feature: "lg:col-span-2 lg:col-start-2 lg:row-span-2 lg:row-start-1",
  tall: "lg:col-start-4 lg:col-span-1 lg:row-span-2 lg:row-start-1",
};

const CARD_VARIANT: Record<WhyPhantomPlacement, FeatureCardVariant> = {
  "stack-top": "compact",
  "stack-bottom": "compact",
  feature: "featured",
  tall: "default",
};

type WhyPhantomSectionProps = {
  supportHref: string | null;
};

export function WhyPhantomSection({ supportHref }: WhyPhantomSectionProps) {
  return (
    <Section
      spacing="none"
      aria-labelledby={HEADING_ID}
      className="border-surface-800 border-b py-20 md:py-28"
    >
      <Container className="relative space-y-10">
        <div className="max-w-2xl space-y-3">
          <Heading level={2} id={HEADING_ID}>
            {HOME_LAYOUT.whyUs.title}
          </Heading>
          <p className="text-surface-400 text-lg">{HOME_LAYOUT.whyUs.subtitle}</p>
        </div>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:grid-rows-2">
          {WHY_PHANTOM_FEATURES.map((feature, index) => (
            <li
              key={feature.id}
              className={cn(
                "h-full",
                (feature.placement === "feature" || feature.placement === "tall") &&
                  "sm:col-span-2",
                DESKTOP_PLACEMENT[feature.placement],
              )}
            >
              <Reveal delay={index * 100} className="h-full">
                <FeatureCard
                  feature={feature}
                  index={index}
                  variant={CARD_VARIANT[feature.placement]}
                  actionHref={supportHref}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
