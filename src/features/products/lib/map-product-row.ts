import type { z } from "zod";

import type { productRowSchema } from "@/features/products/schemas/product";
import type { ProductCardData } from "@/features/products/types";

type ProductRow = z.infer<typeof productRowSchema>;

export function toProductCard(row: ProductRow, imageUrl: string): ProductCardData {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    priceEgp: row.price_egp,
    compareAtPrice: row.compare_at_price,
    stock: row.stock,
    imageUrl,
  };
}
