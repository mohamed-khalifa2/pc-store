"use server";

import { z } from "zod";

import {
  adminFailure,
  adminSuccess,
  adminValidation,
  type AdminActionResult,
} from "@/features/admin/lib/action-result";
import { formString } from "@/features/admin/lib/form-data";
import { revalidatePublic } from "@/features/admin/lib/revalidate-public";
import { requireAdmin } from "@/features/auth/lib/require-admin";
import { CACHE_TAGS } from "@/lib/constants";
import { createAdminClient } from "@/lib/supabase/admin";

const SAVE_ERROR = "Category order could not be saved.";
const ORDER_STEP = 10;

const orderSchema = z
  .array(z.string().min(1))
  .min(1)
  .max(200)
  .refine((ids) => new Set(ids).size === ids.length, "Duplicate category in order.");

function parseIds(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
}

export async function reorderCategories(formData: FormData): Promise<AdminActionResult> {
  await requireAdmin();

  const parsed = orderSchema.safeParse(parseIds(formString(formData, "categoryIds")));
  if (!parsed.success) return adminValidation(parsed.error, "Invalid category order.");

  const supabase = createAdminClient();
  for (const [index, id] of parsed.data.entries()) {
    const { error } = await supabase
      .from("categories")
      .update({ sort_order: (index + 1) * ORDER_STEP })
      .eq("id", id);
    if (error) return adminFailure(SAVE_ERROR);
  }

  revalidatePublic([CACHE_TAGS.categories]);
  return adminSuccess<null>("Category order saved.");
}
