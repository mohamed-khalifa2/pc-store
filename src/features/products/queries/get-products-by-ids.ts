import { z } from "zod";

import { createPublicClient } from "@/lib/supabase/server";

import { firstImageUrl, loadProductImages } from "@/features/products/queries/load-product-images";
import { checkoutCatalogRowSchema } from "@/features/products/schemas/checkout";
import type { CheckoutProductData } from "@/features/products/types";

const PRODUCT_COLUMNS =
  "id, name, slug, description, price_egp, compare_at_price, stock, sku, specs, sort_order";

const idsSchema = z.array(z.string().min(1).max(200)).max(100).catch([]);

export async function getProductsByIds(ids: string[]): Promise<CheckoutProductData[]> {
  const productIds = idsSchema.parse(ids);
  if (productIds.length === 0) return [];

  try {
    const client = createPublicClient();
    const { data, error } = await client
      .from("products")
      .select(PRODUCT_COLUMNS)
      .in("id", productIds)
      .order("sort_order", { ascending: true });

    if (error) return [];

    const parsed = z.array(checkoutCatalogRowSchema).safeParse(data ?? []);
    if (!parsed.success) return [];

    const images = await loadProductImages(
      client,
      parsed.data.map((row) => row.id),
    );

    return parsed.data.map((row) => ({
      id: row.id,
      name: row.name,
      sku: row.sku,
      priceEgp: row.price_egp,
      stock: row.stock,
      specs: row.specs,
      imageUrl: firstImageUrl(images, row.id),
    }));
  } catch {
    return [];
  }
}
