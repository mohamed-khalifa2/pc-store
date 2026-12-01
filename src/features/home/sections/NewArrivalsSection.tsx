import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { LinkButton } from "@/components/ui/LinkButton";
import { Section } from "@/components/ui/Section";
import { ROUTES } from "@/lib/constants";

import { HOME_LAYOUT } from "@/features/home/config/layout";
import { ProductCard } from "@/features/products/components/ProductCard";
import type { ProductCardData } from "@/features/products/types";

type NewArrivalsSectionProps = { products: ProductCardData[] };

export function NewArrivalsSection({ products }: NewArrivalsSectionProps) {
  if (products.length === 0) return null;

  return (
    <Section className="border-surface-800 border-b">
      <Container className="space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="text-accent font-mono text-xs font-black tracking-[0.24em] uppercase">
              Just landed
            </p>
            <Heading level={2}>{HOME_LAYOUT.newArrivals.title}</Heading>
            <p className="text-surface-400 text-lg">{HOME_LAYOUT.newArrivals.subtitle}</p>
          </div>
          <LinkButton href={ROUTES.products} variant="secondary">
            Browse all
          </LinkButton>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
