"use server";

import { requireAdmin } from "@/features/auth/lib/require-admin";
import {
  adminFailure,
  adminSuccess,
  adminValidation,
  type AdminActionResult,
} from "@/features/admin/lib/action-result";
import { formNumber, formString } from "@/features/admin/lib/form-data";
import { revalidatePublic } from "@/features/admin/lib/revalidate-public";
import {
  QUICK_PRODUCT_FIELDS,
  quickProductSchema,
} from "@/features/products/schemas/quick-product";
import type { AdminProductOption } from "@/features/products/types.admin";
import { CACHE_TAGS } from "@/lib/constants";
import { createAdminClient } from "@/lib/supabase/admin";

const UNIQUE_VIOLATION = "23505";
const SLUG_MAX = 80;

function slugify(value: string): string {
  const slug = value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, SLUG_MAX);
  return slug || "product";
}

async function uniqueSlug(client: ReturnType<typeof createAdminClient>, name: string) {
  const base = slugify(name);
  const { data, error } = await client.from("products").select("slug").like("slug", `${base}%`);
  if (error) return `${base}-${crypto.randomUUID().slice(0, 6)}`;

  const taken = new Set((data ?? []).map((row) => row.slug));
  if (!taken.has(base)) return base;

  for (let index = 2; index < 100; index += 1) {
    const candidate = `${base}-${index}`;
    if (!taken.has(candidate)) return candidate;
  }

  return `${base}-${crypto.randomUUID().slice(0, 6)}`;
}

export async function createQuickProduct(
  formData: FormData,
): Promise<AdminActionResult<AdminProductOption>> {
  await requireAdmin();

  const parsed = quickProductSchema.safeParse({
    [QUICK_PRODUCT_FIELDS.name]: formString(formData, QUICK_PRODUCT_FIELDS.name),
    [QUICK_PRODUCT_FIELDS.priceEgp]: formNumber(formData, QUICK_PRODUCT_FIELDS.priceEgp),
    [QUICK_PRODUCT_FIELDS.stock]: formNumber(formData, QUICK_PRODUCT_FIELDS.stock),
    [QUICK_PRODUCT_FIELDS.sku]: formString(formData, QUICK_PRODUCT_FIELDS.sku),
  });
  if (!parsed.success) return adminValidation(parsed.error);

  const values = parsed.data;
  const client = createAdminClient();
  const slug = await uniqueSlug(client, values.name);
  const sku = values.sku || `BND-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const publishedAt = new Date().toISOString();

  const { data, error } = await client
    .from("products")
    .insert({
      name: values.name,
      slug,
      sku,
      description: null,
      category_id: null,
      price_egp: values.priceEgp,
      compare_at_price: null,
      stock: values.stock,
      specs: {},
      is_featured: false,
      is_published: true,
      sort_order: 0,
      published_at: publishedAt,
    })
    .select("id, name, slug, sku, price_egp, stock, is_published")
    .single();

  if (error || !data) {
    const conflict = error?.code === UNIQUE_VIOLATION;
    return adminFailure(
      conflict ? "A product with this SKU already exists." : "The product could not be created.",
      conflict ? { [QUICK_PRODUCT_FIELDS.sku]: ["Choose a unique SKU."] } : {},
    );
  }

  revalidatePublic([CACHE_TAGS.products]);

  return adminSuccess("Product created.", {
    id: data.id,
    name: data.name,
    slug: data.slug,
    sku: data.sku,
    priceEgp: data.price_egp,
    stock: data.stock,
    isPublished: data.is_published,
  });
}
