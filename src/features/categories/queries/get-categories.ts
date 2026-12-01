import { cacheLife, cacheTag } from "next/cache";
import { z } from "zod";

import { CACHE_TAGS, STORAGE_BUCKETS } from "@/lib/constants";
import { resolveAssetUrl } from "@/lib/format/asset-url";
import { createPublicClient } from "@/lib/supabase/server";

import { CATEGORY_FALLBACK_IMAGE } from "@/features/categories/config/images";
import { categoryRowSchema } from "@/features/categories/schemas/category";
import type { CategoryCardData } from "@/features/categories/types";

const CATEGORY_COLUMNS = "id, name, slug, description, image_path";

export async function getCategories(): Promise<CategoryCardData[]> {
  "use cache";
  cacheTag(CACHE_TAGS.categories);
  cacheLife("hours");

  try {
    const client = createPublicClient();
    const { data, error } = await client
      .from("categories")
      .select(CATEGORY_COLUMNS)
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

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
