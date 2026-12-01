import type { Metadata } from "next";
import { Suspense } from "react";

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { Skeleton } from "@/components/ui/Skeleton";
import { BundleCard } from "@/features/bundles/components/BundleCard";
import { ProductCard } from "@/features/products/components/ProductCard";
import { searchCatalog } from "@/features/search/queries/search-catalog";

export const metadata: Metadata = {
  title: "Search",
  description: "Search products and bundles.",
};

type SearchPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function SearchSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite" className="space-y-10">
      <Skeleton className="h-12 w-full max-w-xl rounded-full" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="rounded-card h-80 w-full" />
        ))}
      </div>
    </div>
  );
}

async function SearchResults({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const rawQ = params.q;
  const q = Array.isArray(rawQ) ? (rawQ[0] ?? "") : (rawQ ?? "");
  const result = await searchCatalog(q);
  const hasResults = result.products.length > 0 || result.bundles.length > 0;

  return (
    <div className="space-y-12">
      <form role="search" action="/search" className="max-w-xl">
        <label htmlFor="search-page-q" className="sr-only">
          Search products and bundles
        </label>
        <input
          id="search-page-q"
          name="q"
          type="search"
          defaultValue={result.q}
          placeholder="Search products & bundles"
          className="bg-black-900/60 border-surface-700 placeholder:text-surface-500 hover:border-surface-500 hover:bg-surface-900/80 focus-visible:border-accent h-12 w-full rounded-full border px-5 text-sm text-white transition-[border-color,box-shadow,background-color,color] duration-[var(--duration-normal)] ease-[var(--ease-out-expo)] focus-visible:outline-none"
        />
      </form>

      {!result.q ? (
        <p className="text-surface-400 text-sm">
          Enter a search term to find products and bundles.
        </p>
      ) : !hasResults ? (
        <p className="text-surface-400 text-sm">
          No results for <span className="text-white">&quot;{result.q}&quot;</span>.
        </p>
      ) : (
        <>
          {result.products.length > 0 ? (
            <section aria-labelledby="search-products" className="space-y-6">
              <Heading id="search-products" level={2} size="card">
                Products
              </Heading>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {result.products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          ) : null}
          {result.bundles.length > 0 ? (
            <section aria-labelledby="search-bundles" className="space-y-6">
              <Heading id="search-bundles" level={2} size="card">
                Bundles
              </Heading>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {result.bundles.map((bundle) => (
                  <BundleCard key={bundle.id} bundle={bundle} />
                ))}
              </div>
            </section>
          ) : null}
        </>
      )}
    </div>
  );
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <Section>
      <Container className="space-y-8">
        <div className="space-y-3">
          <p className="text-accent text-xs font-black tracking-[0.35em] uppercase">Search</p>
          <Heading level={1}>Find your build</Heading>
        </div>
        <Suspense fallback={<SearchSkeleton />}>
          <SearchResults searchParams={searchParams} />
        </Suspense>
      </Container>
    </Section>
  );
}
