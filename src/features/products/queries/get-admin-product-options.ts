import "server-only";

import { z } from "zod";

import { requireAdmin } from "@/features/auth/lib/require-admin";
import type { AdminProductOption } from "@/features/products/types.admin";
import { createAdminClient } from "@/lib/supabase/admin";
import { isMissingRelationError } from "@/lib/supabase/query-errors";

const PRODUCT_COLUMNS = "id, name, slug, sku, price_egp, stock, is_published";
const LOAD_ERROR = "Products could not be loaded.";

const optionRowSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  slug: z.string().min(1),
  sku: z.string().min(1),
  price_egp: z.number().finite().nonnegative(),
  stock: z.number().int(),
  is_published: z.boolean(),
});

export async function getAdminProductOptions(): Promise<AdminProductOption[]> {
  await requireAdmin();

  const client = createAdminClient();
  const { data, error } = await client
    .from("products")
    .select(PRODUCT_COLUMNS)
    .order("name", { ascending: true });

  if (isMissingRelationError(error)) return [];
  if (error) throw new Error(LOAD_ERROR);

  const parsed = z.array(optionRowSchema).safeParse(data ?? []);
  if (!parsed.success) throw new Error(LOAD_ERROR);

  return parsed.data.map((row) => ({
    id: row.id,
    name: row.name,
    slug: row.slug,
    sku: row.sku,
    priceEgp: row.price_egp,
    stock: row.stock,
    isPublished: row.is_published,
  }));
}
