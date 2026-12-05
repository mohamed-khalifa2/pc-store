import { z } from "zod";

import { createPublicClient } from "@/lib/supabase/server";
import { CART_MAX_ITEMS } from "@/lib/constants";
import { firstImageUrl, loadProductImages } from "@/features/products/queries/load-product-images";

const CART_PRODUCT_COLUMNS = "id, name, price_egp, stock";

const cartProductRowSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  price_egp: z.number().nonnegative(),
  stock: z.number().int().nonnegative(),
});

const productIdsSchema = z.array(z.string().min(1).max(200)).max(CART_MAX_ITEMS);

export async function getCartProductsByIds(ids: string[]) {
  const productIds = productIdsSchema.parse(ids);
  if (productIds.length === 0) return [];

  const client = createPublicClient();
  const { data, error } = await client
    .from("products")
    .select(CART_PRODUCT_COLUMNS)
    .in("id", productIds);

  if (error) throw error;

  const parsed = z.array(cartProductRowSchema).safeParse(data ?? []);
  if (!parsed.success) {
    throw new Error("Cart product data did not match the expected shape.");
  }

  const images = await loadProductImages(
    client,
    parsed.data.map((product) => product.id),
  );

  return parsed.data.map((product) => ({
    id: product.id,
    name: product.name,
    imageUrl: firstImageUrl(images, product.id),
    priceEgp: product.price_egp,
    stock: product.stock,
  }));
}
