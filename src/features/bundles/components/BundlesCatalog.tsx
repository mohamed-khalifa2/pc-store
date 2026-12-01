import { EmptyState } from "@/components/ui/EmptyState";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { LinkButton } from "@/components/ui/LinkButton";
import { Section } from "@/components/ui/Section";
import { ROUTES } from "@/lib/constants";

import { BUNDLE_COPY } from "@/features/bundles/config/copy";
import { BundlesSection } from "@/features/bundles/components/BundlesSection";
import { getBundles } from "@/features/bundles/queries/get-bundles";

export async function BundlesCatalog() {
  const bundles = await getBundles();

  if (bundles.length > 0) return <BundlesSection bundles={bundles} headingLevel={1} />;

  return (
    <Section spacing="tight">
      <Container className="space-y-10">
        <header className="space-y-3">
          <p className="text-accent text-xs font-black tracking-[0.35em] uppercase">
            {BUNDLE_COPY.eyebrow}
          </p>
          <Heading level={1}>{BUNDLE_COPY.title}</Heading>
          <p className="text-surface-400 max-w-2xl">{BUNDLE_COPY.description}</p>
        </header>
        <EmptyState
          title={BUNDLE_COPY.emptyTitle}
          description={BUNDLE_COPY.emptyDescription}
          action={<LinkButton href={ROUTES.products}>{BUNDLE_COPY.browseProducts}</LinkButton>}
        />
      </Container>
    </Section>
  );
}
