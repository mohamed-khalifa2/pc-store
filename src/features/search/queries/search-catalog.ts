import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/lib/constants";

import { getBundles } from "@/features/bundles/queries/get-bundles";
import { getProducts } from "@/features/products/queries/get-products";
import { DEFAULT_PRODUCT_FILTERS } from "@/features/products/schemas/filters";
import type { Bundle } from "@/features/bundles/types";
import type { ProductCardData } from "@/features/products/types";

export type SearchCatalogResult = {
  q: string;
  products: ProductCardData[];
  bundles: Bundle[];
};

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

function matchesBundle(bundle: Bundle, q: string): boolean {
  const haystack = [
    bundle.name,
    bundle.description,
    bundle.tag,
    ...bundle.products.map((p) => p.name),
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(q);
}

export async function searchCatalog(query: string): Promise<SearchCatalogResult> {
  "use cache";
  cacheTag(CACHE_TAGS.products, CACHE_TAGS.siteContent);
  cacheLife("minutes");

  const q = query.trim().slice(0, 120);
  if (!q) return { q: "", products: [], bundles: [] };

  const normalized = normalize(q);
  const [productResult, bundles] = await Promise.all([
    getProducts({ ...DEFAULT_PRODUCT_FILTERS, q }),
    getBundles(),
  ]);

  return {
    q,
    products: productResult.items,
    bundles: bundles.filter((bundle) => matchesBundle(bundle, normalized)),
  };
}
