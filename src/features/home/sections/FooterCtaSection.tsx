import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { LinkButton } from "@/components/ui/LinkButton";
import { Section } from "@/components/ui/Section";
import { safeHref } from "@/lib/format/safe-href";

import { HOME_LAYOUT } from "@/features/home/config/layout";

export function FooterCtaSection() {
  const href = safeHref(HOME_LAYOUT.footerCta.href, "/products");
  return (
    <Section className="border-surface-800 border-t">
      <Container className="space-y-8 py-20 text-center">
        <p className="text-accent font-mono text-xs font-black tracking-[0.24em] uppercase">
          The next build
        </p>
        <Heading level={2} size="display" className="mx-auto max-w-4xl text-balance">
          {HOME_LAYOUT.footerCta.title}
        </Heading>
        {HOME_LAYOUT.footerCta.subtitle && (
          <p className="text-surface-400 mx-auto max-w-xl text-lg">
            {HOME_LAYOUT.footerCta.subtitle}
          </p>
        )}
        <LinkButton href={href} size="lg">
          {HOME_LAYOUT.footerCta.label}
        </LinkButton>
      </Container>
    </Section>
  );
}
