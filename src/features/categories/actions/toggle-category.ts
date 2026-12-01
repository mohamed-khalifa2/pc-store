"use server";

import { z } from "zod";

import {
  adminFailure,
  adminSuccess,
  adminValidation,
  type AdminActionResult,
} from "@/features/admin/lib/action-result";
import { formBoolean, formString } from "@/features/admin/lib/form-data";
import { revalidatePublic } from "@/features/admin/lib/revalidate-public";
import { requireAdmin } from "@/features/auth/lib/require-admin";
import { CACHE_TAGS } from "@/lib/constants";
import { createAdminClient } from "@/lib/supabase/admin";

const schema = z.object({
  id: z.string().min(1),
  isPublished: z.boolean(),
});

export async function toggleCategory(formData: FormData): Promise<AdminActionResult> {
  await requireAdmin();

  const parsed = schema.safeParse({
    id: formString(formData, "id"),
    isPublished: formBoolean(formData, "isPublished"),
  });
  if (!parsed.success) return adminValidation(parsed.error, "Invalid visibility request.");

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("categories")
    .update({
      is_published: parsed.data.isPublished,
      published_at: parsed.data.isPublished ? new Date().toISOString() : null,
    })
    .eq("id", parsed.data.id);

  if (error) return adminFailure("Category visibility could not be updated.");

  revalidatePublic([CACHE_TAGS.categories]);
  return adminSuccess<null>(parsed.data.isPublished ? "Category published." : "Category hidden.");
}
