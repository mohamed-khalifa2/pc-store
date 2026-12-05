import { getCartDetails } from "@/features/cart/actions/get-cart-details";
import type { CartItem } from "@/features/cart/schemas/cart";
import type { CartDetailLine } from "@/features/cart/schemas/cart-details";

type CartProductDetails = Pick<CartDetailLine, "id" | "name" | "imageUrl" | "priceEgp" | "stock">;

const productDetailsById = new Map<string, CartProductDetails>();
const pendingLoadsByIds = new Map<string, Promise<void>>();

export function getCachedCartDetailLines(items: CartItem[]): CartDetailLine[] {
  return items.flatMap<CartDetailLine>((item) => {
    const product = productDetailsById.get(item.productId);
    if (!product) return [];

    return [
      {
        ...product,
        quantity: item.quantity,
        lineTotalEgp: product.priceEgp * item.quantity,
      },
    ];
  });
}

export function areCartDetailsCached(items: CartItem[]): boolean {
  return items.every((item) => productDetailsById.has(item.productId));
}

export function loadMissingCartDetails(items: CartItem[]): Promise<void> {
  const missingItems = items.filter((item) => !productDetailsById.has(item.productId));
  if (missingItems.length === 0) return Promise.resolve();

  const requestKey = JSON.stringify(missingItems.map((item) => item.productId).sort());
  const existingRequest = pendingLoadsByIds.get(requestKey);
  if (existingRequest) return existingRequest;

  const request = getCartDetails(missingItems)
    .then((lines) => {
      for (const { id, name, imageUrl, priceEgp, stock } of lines) {
        productDetailsById.set(id, { id, name, imageUrl, priceEgp, stock });
      }
    })
    .finally(() => {
      pendingLoadsByIds.delete(requestKey);
    });

  pendingLoadsByIds.set(requestKey, request);
  return request;
}
