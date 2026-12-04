import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

import { HOME_LAYOUT } from "@/features/home/config/layout";
import { NewsletterForm } from "@/features/home/components/NewsletterForm";

export function NewsletterSection() {
  return (
    <Section className="border-surface-800 bg-black-950 border-b">
      <Container className="max-w-2xl space-y-8 text-center">
        <div className="space-y-3">
          <Heading level={2}>{HOME_LAYOUT.newsletter.title}</Heading>
          <p className="text-surface-400 text-lg">{HOME_LAYOUT.newsletter.subtitle}</p>
        </div>
        <NewsletterForm />
      </Container>
    </Section>
  );
}
