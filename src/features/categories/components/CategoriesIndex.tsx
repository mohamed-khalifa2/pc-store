import { EmptyState } from "@/components/ui/EmptyState";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { LinkButton } from "@/components/ui/LinkButton";
import { Section } from "@/components/ui/Section";
import { ROUTES } from "@/lib/constants";

import { CATEGORY_COPY } from "@/features/categories/config/copy";
import { CategoryCard } from "@/features/categories/components/CategoryCard";
import { getCategories } from "@/features/categories/queries/get-categories";

export async function CategoriesIndex() {
  const categories = await getCategories();

  return (
    <Section spacing="tight">
      <Container className="space-y-10">
        <header className="space-y-3">
          <p className="text-accent text-xs font-black tracking-[0.35em] uppercase">
            {CATEGORY_COPY.indexEyebrow}
          </p>
          <Heading level={1}>{CATEGORY_COPY.indexTitle}</Heading>
          <p className="text-surface-400 max-w-2xl pt-3">{CATEGORY_COPY.indexDescription}</p>
        </header>

        {categories.length === 0 ? (
          <EmptyState
            title={CATEGORY_COPY.indexEmptyTitle}
            description={CATEGORY_COPY.indexEmptyDescription}
            action={<LinkButton href={ROUTES.products}>{CATEGORY_COPY.browseProducts}</LinkButton>}
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
