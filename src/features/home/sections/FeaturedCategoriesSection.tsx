import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { ROUTES } from "@/lib/constants";

import { HOME_LAYOUT } from "@/features/home/config/layout";
import { FeaturedCategoryImage } from "@/features/home/sections/FeaturedCategoryImage";
import type { CategoryCardData } from "@/features/categories/types";

type FeaturedCategoriesSectionProps = { categories: CategoryCardData[] };

export function FeaturedCategoriesSection({ categories }: FeaturedCategoriesSectionProps) {
  if (categories.length === 0) return null;

  return (
    <Section className="border-surface-800 border-b">
      <Container className="space-y-10">
        <div className="space-y-3">
          <Heading level={2}>{HOME_LAYOUT.featuredCategories.title}</Heading>
          <p className="text-surface-400 text-lg">{HOME_LAYOUT.featuredCategories.subtitle}</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={ROUTES.category(category.slug)}
              className="group rounded-card border-surface-800 bg-surface-900 relative aspect-[4/3] overflow-hidden border"
            >
              <div className="bg-surface-800 absolute inset-0">
                <FeaturedCategoryImage category={category} />
              </div>
              <div className="from-black-950 via-black-950/20 absolute inset-0 bg-gradient-to-t to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="text-xl font-black text-white">{category.name}</h3>
                {category.description && (
                  <p className="text-surface-300 mt-1 text-sm">{category.description}</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
