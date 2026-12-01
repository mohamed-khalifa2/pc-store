import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

import { HOME_LAYOUT } from "@/features/home/config/layout";
import { WHY_US_ICONS } from "@/features/home/config/why-us-icons";

export function WhyUsSection() {
  return (
    <Section className="border-surface-800 border-b">
      <Container className="space-y-10">
        <div className="space-y-3">
          <Heading level={2}>{HOME_LAYOUT.whyUs.title}</Heading>
          <p className="text-surface-400 text-lg">{HOME_LAYOUT.whyUs.subtitle}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_LAYOUT.whyUs.points.map((point, index) => {
            const Icon = WHY_US_ICONS[index % WHY_US_ICONS.length];
            return (
              <div
                key={point}
                className="border-surface-800 bg-surface-900/50 rounded-card flex flex-col items-center space-y-5 border p-7 text-center"
              >
                <div className="bg-accent/10 text-accent ring-accent/15 grid size-14 place-items-center rounded-2xl ring-1">
                  <Icon className="size-7" aria-hidden="true" />
                </div>
                <p className="text-lg font-black tracking-tight text-white sm:text-xl">{point}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
