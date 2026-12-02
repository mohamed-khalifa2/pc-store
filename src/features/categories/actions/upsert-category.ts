"use server";

import { requireAdmin } from "@/features/auth/lib/require-admin";
import {
  adminFailure,
  adminSuccess,
  adminValidation,
  type AdminActionResult,
} from "@/features/admin/lib/action-result";
import { formBoolean, formString } from "@/features/admin/lib/form-data";
import { revalidatePublic } from "@/features/admin/lib/revalidate-public";
import { removeImages } from "@/features/admin/lib/storage";
import { isMissingColumnError } from "@/lib/supabase/query-errors";
import {
  CATEGORY_FORM_FIELDS,
  categoryUpsertSchema,
} from "@/features/categories/schemas/admin-category";
import { CACHE_TAGS, STORAGE_BUCKETS } from "@/lib/constants";
import { createAdminClient } from "@/lib/supabase/admin";

const NEW_CATEGORY_ORDER_STEP = 10;

export async function upsertCategory(formData: FormData): Promise<AdminActionResult> {
  await requireAdmin();

  const parsed = categoryUpsertSchema.safeParse({
    [CATEGORY_FORM_FIELDS.id]: formString(formData, CATEGORY_FORM_FIELDS.id),
    [CATEGORY_FORM_FIELDS.name]: formString(formData, CATEGORY_FORM_FIELDS.name),
    [CATEGORY_FORM_FIELDS.description]: formString(formData, CATEGORY_FORM_FIELDS.description),
    [CATEGORY_FORM_FIELDS.parentId]: formString(formData, CATEGORY_FORM_FIELDS.parentId),
    [CATEGORY_FORM_FIELDS.imagePath]: formString(formData, CATEGORY_FORM_FIELDS.imagePath),
    [CATEGORY_FORM_FIELDS.isPublished]: formBoolean(formData, CATEGORY_FORM_FIELDS.isPublished),
    [CATEGORY_FORM_FIELDS.showOnHome]: formBoolean(formData, CATEGORY_FORM_FIELDS.showOnHome),
  });
  if (!parsed.success) return adminValidation(parsed.error);

  const input = parsed.data;
  if (!input.slug) {
    return adminFailure("Category name must contain at least one letter or number.", {
      [CATEGORY_FORM_FIELDS.name]: ["Name must contain at least one letter or number."],
    });
  }

  const client = createAdminClient();
  let oldImagePath: string | null = null;
  let sortOrder: number;

  try {
    if (input.id) {
      const { data: existing, error: loadError } = await client
        .from("categories")
        .select("image_path, sort_order")
        .eq("id", input.id)
        .maybeSingle();
      if (loadError) return adminFailure("The category could not be loaded.");
      if (!existing) return adminFailure("That category no longer exists.");
      oldImagePath = existing.image_path;
      sortOrder = existing.sort_order;
    } else {
      const { data: last, error: orderError } = await client
        .from("categories")
        .select("sort_order")
        .order("sort_order", { ascending: false })
        .limit(1)
        .maybeSingle();
      if (orderError) return adminFailure("The category could not be saved.");
      sortOrder = (last?.sort_order ?? 0) + NEW_CATEGORY_ORDER_STEP;
    }

    const payload = {
      name: input.name,
      slug: input.slug,
      description: input.description,
      image_path: input.imagePath,
      parent_id: input.parentId,
      sort_order: sortOrder,
      is_published: input.isPublished,
      show_on_home: input.showOnHome,
      published_at: input.isPublished ? new Date().toISOString() : null,
    };

    let result = input.id
      ? await client
          .from("categories")
          .update(payload)
          .eq("id", input.id)
          .select("id")
          .maybeSingle()
      : await client.from("categories").insert(payload).select("id").maybeSingle();

    if (isMissingColumnError(result.error)) {
      const legacyPayload = {
        name: payload.name,
        slug: payload.slug,
        description: payload.description,
        image_path: payload.image_path,
        parent_id: payload.parent_id,
        sort_order: payload.sort_order,
        is_published: payload.is_published,
        published_at: payload.published_at,
      };
      result = input.id
        ? await client
            .from("categories")
            .update(legacyPayload)
            .eq("id", input.id)
            .select("id")
            .maybeSingle()
        : await client.from("categories").insert(legacyPayload).select("id").maybeSingle();
    }

    if (result.error) return adminFailure("The category could not be saved.");
  } catch {
    return adminFailure("The category could not be saved.");
  }

  if (oldImagePath && oldImagePath !== input.imagePath) {
    await removeImages(client, STORAGE_BUCKETS.siteAssets, [oldImagePath]).catch(() => undefined);
  }

  revalidatePublic([CACHE_TAGS.categories]);
  return adminSuccess("Category saved.");
}
