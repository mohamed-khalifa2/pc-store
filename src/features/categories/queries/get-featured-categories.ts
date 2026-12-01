import { cacheLife, cacheTag } from "next/cache";
import { z } from "zod";

import { CACHE_TAGS, STORAGE_BUCKETS } from "@/lib/constants";
import { resolveAssetUrl } from "@/lib/format/asset-url";
import { createPublicClient } from "@/lib/supabase/server";

import { CATEGORY_FALLBACK_IMAGE } from "@/features/categories/config/images";
import { categoryRowSchema } from "@/features/categories/schemas/category";
import type { CategoryCardData } from "@/features/categories/types";

const SLUG_PATTERN = /^[a-z0-9-]+$/;

export async function getFeaturedCategories(
  limit = 6,
  slugs: readonly string[] = [],
): Promise<CategoryCardData[]> {
  "use cache";
  cacheTag(CACHE_TAGS.categories);
  cacheLife("hours");

  const safeLimit = z.number().int().min(1).max(12).catch(6).parse(limit);
  const safeSlugs = z
    .array(z.string().regex(SLUG_PATTERN))
    .max(24)
    .catch([])
    .parse([...new Set(slugs)]);

  try {
    const supabase = createPublicClient();
    let query = supabase
      .from("categories")
      .select("id, name, slug, description, image_path")
      .eq("is_published", true);

    if (safeSlugs.length > 0) {
      query = query.in("slug", safeSlugs);
    }

    const { data, error } = await query.order("sort_order", { ascending: true }).limit(safeLimit);

    if (error) return [];

    const parsed = z.array(categoryRowSchema).safeParse(data ?? []);
    if (!parsed.success) return [];

    return parsed.data.map((row) => ({
      id: row.id,
      name: row.name,
      slug: row.slug,
      description: row.description,
      imageUrl: resolveAssetUrl(
        row.image_path,
        STORAGE_BUCKETS.siteAssets,
        CATEGORY_FALLBACK_IMAGE,
      ),
    }));
  } catch {
    return [];
  }
}
