import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS, STORAGE_BUCKETS } from "@/lib/constants";
import { resolveAssetUrl } from "@/lib/format/asset-url";
import { createPublicClient } from "@/lib/supabase/server";

import { CATEGORY_FALLBACK_IMAGE } from "@/features/categories/config/images";
import {
  categoryDetailRowSchema,
  categorySlugSchema,
} from "@/features/categories/schemas/category-detail";
import type { CategoryDetailData } from "@/features/categories/types";

const CATEGORY_COLUMNS = "id, name, slug, description, image_path, parent_id, sort_order";

export async function getCategoryBySlug(slug: string): Promise<CategoryDetailData | null> {
  "use cache";
  cacheTag(CACHE_TAGS.categories);
  cacheLife("hours");

  const parsedSlug = categorySlugSchema.safeParse(slug);
  if (!parsedSlug.success) return null;

  try {
    const client = createPublicClient();
    const { data, error } = await client
      .from("categories")
      .select(CATEGORY_COLUMNS)
      .eq("slug", parsedSlug.data)
      .eq("is_published", true)
      .maybeSingle();

    if (error || !data) return null;

    const parsed = categoryDetailRowSchema.safeParse(data);
    if (!parsed.success) return null;

    const row = parsed.data;

    return {
      id: row.id,
      name: row.name,
      slug: row.slug,
      description: row.description,
      imageUrl: resolveAssetUrl(
        row.image_path,
        STORAGE_BUCKETS.siteAssets,
        CATEGORY_FALLBACK_IMAGE,
      ),
      parentId: row.parent_id,
      sortOrder: row.sort_order,
    };
  } catch {
    return null;
  }
}
