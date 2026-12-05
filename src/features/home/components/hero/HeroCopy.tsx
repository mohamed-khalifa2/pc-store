import { Heading } from "@/components/ui/Heading";
import { LinkButton } from "@/components/ui/LinkButton";

import { HERO_CTA } from "@/features/home/config/hero";

type HeroCopyProps = {
  title: string;
  subtitle: string;
};

export function HeroCopy({ title, subtitle }: HeroCopyProps) {
  return (
    <div className="max-w-2xl space-y-4 sm:space-y-6">
      <Heading level={1} size="display" className="text-balance max-[359px]:text-4xl!">
        {title}
      </Heading>
      <p className="text-surface-200 max-w-xl text-base leading-relaxed sm:text-lg">{subtitle}</p>
      <div className="grid gap-2 pt-1 sm:flex sm:flex-wrap sm:gap-3 sm:pt-2">
        <LinkButton href={HERO_CTA.href} size="lg" className="h-11! sm:h-14!">
          {HERO_CTA.label}
        </LinkButton>
        <LinkButton
          href={HERO_CTA.secondaryHref}
          variant="secondary"
          size="lg"
          className="h-11! sm:h-14!"
        >
          {HERO_CTA.secondaryLabel}
        </LinkButton>
      </div>
    </div>
  );
}
