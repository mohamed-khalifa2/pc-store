import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { LinkButton } from "@/components/ui/LinkButton";
import { Section } from "@/components/ui/Section";
import { safeHref } from "@/lib/format/safe-href";

import { HOME_LAYOUT } from "@/features/home/config/layout";

export function OurStorySection() {
  const href = safeHref(HOME_LAYOUT.ourStory.href, "/about");
  return (
    <Section className="border-surface-800 bg-black-900 border-y">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div className="space-y-4">
          <p className="text-accent font-mono text-xs font-black tracking-[0.24em] uppercase">
            Our story
          </p>
          <Heading level={2} size="display" className="text-balance">
            {HOME_LAYOUT.ourStory.title}
          </Heading>
          <p className="text-surface-300 max-w-xl text-lg">{HOME_LAYOUT.ourStory.subtitle}</p>
        </div>
        <div className="space-y-5">
          {HOME_LAYOUT.ourStory.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-surface-400 text-lg leading-relaxed">
              {paragraph}
            </p>
          ))}
          <div className="pt-4">
            <LinkButton href={href} variant="secondary">
              {HOME_LAYOUT.ourStory.label}
            </LinkButton>
          </div>
        </div>
      </Container>
    </Section>
  );
}
