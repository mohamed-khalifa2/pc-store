import "server-only";

import { z } from "zod";

import { requireAdmin } from "@/features/auth/lib/require-admin";
import type { AdminCategoryOption } from "@/features/categories/types.admin";
import { createAdminClient } from "@/lib/supabase/admin";
import { isMissingRelationError } from "@/lib/supabase/query-errors";

const categoryOptionRowSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  slug: z.string().min(1),
  is_published: z.boolean(),
});

export async function getAdminCategoryOptions(): Promise<AdminCategoryOption[]> {
  await requireAdmin();

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("categories")
    .select("id, name, slug, is_published")
    .order("sort_order", { ascending: true });

  if (isMissingRelationError(error)) return [];
  if (error) return [];

  const parsed = z.array(categoryOptionRowSchema).safeParse(data ?? []);
  if (!parsed.success) return [];

  return parsed.data.map((row) => ({
    id: row.id,
    name: row.name,
    slug: row.slug,
    isPublished: row.is_published,
  }));
}
