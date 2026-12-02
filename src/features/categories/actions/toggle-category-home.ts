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
import { isMissingColumnError } from "@/lib/supabase/query-errors";
import { CACHE_TAGS } from "@/lib/constants";
import { createAdminClient } from "@/lib/supabase/admin";

const schema = z.object({
  id: z.string().min(1),
  showOnHome: z.boolean(),
});

export async function toggleCategoryHome(formData: FormData): Promise<AdminActionResult> {
  await requireAdmin();

  const parsed = schema.safeParse({
    id: formString(formData, "id"),
    showOnHome: formBoolean(formData, "showOnHome"),
  });
  if (!parsed.success) return adminValidation(parsed.error, "Invalid home visibility request.");

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("categories")
    .update({ show_on_home: parsed.data.showOnHome })
    .eq("id", parsed.data.id);

  if (isMissingColumnError(error)) {
    return adminFailure(
      "Home page visibility requires migration 202611200019_add_category_home_visibility.",
    );
  }

  if (error) return adminFailure("Home page visibility could not be updated.");

  revalidatePublic([CACHE_TAGS.categories]);
  return adminSuccess<null>(
    parsed.data.showOnHome ? "Category shown on home page." : "Category hidden from home page.",
  );
}
