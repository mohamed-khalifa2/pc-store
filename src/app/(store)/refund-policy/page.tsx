import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { STATIC_PAGES } from "@/features/site-content/config/static-pages";

const PAGE = STATIC_PAGES.refundPolicy;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
  alternates: { canonical: PAGE.canonical },
};

export default function RefundPolicyPage() {
  return (
    <Section>
      <Container className="max-w-3xl space-y-10">
        <div className="space-y-4">
          <p className="text-accent text-xs font-black tracking-[0.35em] uppercase">
            {PAGE.eyebrow}
          </p>
          <Heading level={1}>{PAGE.title}</Heading>
          <p className="text-surface-400 text-lg">{PAGE.description}</p>
        </div>
        <div className="space-y-10">
          {PAGE.sections.map((section) => (
            <article key={section.heading} className="space-y-3">
              <Heading level={2} size="card">
                {section.heading}
              </Heading>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-surface-300 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
