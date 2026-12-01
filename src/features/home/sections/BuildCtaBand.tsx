import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { LinkButton } from "@/components/ui/LinkButton";
import { Section } from "@/components/ui/Section";

import { HOME_LAYOUT } from "@/features/home/config/layout";

export function BuildCtaBand() {
  const { title, subtitle, label, href } = HOME_LAYOUT.buildCta;
  return (
    <Section spacing="tight">
      <Container>
        <div className="rounded-card border-accent/20 from-surface-900 to-black-950 flex flex-col items-start justify-between gap-6 border bg-gradient-to-r p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="space-y-2">
            <Heading level={2} size="section">
              {title}
            </Heading>
            <p className="text-surface-400">{subtitle}</p>
          </div>
          <LinkButton href={href} size="lg" className="shrink-0">
            {label}
          </LinkButton>
        </div>
      </Container>
    </Section>
  );
}
