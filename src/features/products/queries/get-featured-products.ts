import { cacheLife, cacheTag } from "next/cache";
import { z } from "zod";

import { CACHE_TAGS } from "@/lib/constants";
import { createPublicClient } from "@/lib/supabase/server";

import { toProductCard } from "@/features/products/lib/map-product-row";
import { productRowSchema } from "@/features/products/schemas/product";
import type { ProductCardData } from "@/features/products/types";
import { firstImageUrl, loadProductImages } from "@/features/products/queries/load-product-images";

export async function getFeaturedProducts(limit = 8): Promise<ProductCardData[]> {
  "use cache";
  cacheTag(CACHE_TAGS.products);
  cacheLife("hours");

  const safeLimit = z.number().int().min(1).max(12).catch(8).parse(limit);

  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("products")
      .select("id, name, slug, description, price_egp, compare_at_price, stock")
      .eq("is_published", true)
      .eq("is_featured", true)
      .order("sort_order", { ascending: true })
      .limit(safeLimit);

    if (error) return [];

    const parsed = z.array(productRowSchema).safeParse(data ?? []);
    if (!parsed.success) return [];

    const images = await loadProductImages(
      supabase,
      parsed.data.map((row) => row.id),
    );

    return parsed.data.map((row) => toProductCard(row, firstImageUrl(images, row.id)));
  } catch {
    return [];
  }
}
