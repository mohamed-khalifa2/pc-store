"use client";

import { startTransition, useEffect, useMemo, useState } from "react";

import {
  areCartDetailsCached,
  getCachedCartDetailLines,
  loadMissingCartDetails,
} from "@/features/cart/lib/cart-details-cache";
import { parseCartItemsJson, type CartItem } from "@/features/cart/schemas/cart";
import type { CartDetailLine } from "@/features/cart/schemas/cart-details";

type CartDetailsStatus = "loading" | "ready" | "error";

type CartDetailsState = {
  status: CartDetailsStatus;
  lines: CartDetailLine[];
};

type CartDetailsRequest = {
  productIdsKey: string;
  status: CartDetailsStatus;
};

function productIdsKey(items: CartItem[]): string {
  return items
    .map((item) => item.productId)
    .sort()
    .join("|");
}

export function useCartDetails(items: CartItem[]): CartDetailsState {
  const key = JSON.stringify(items);
  const safeItems = useMemo(() => parseCartItemsJson(key), [key]);
  const idsKey = productIdsKey(safeItems);
  const [request, setRequest] = useState<CartDetailsRequest>({
    productIdsKey: "",
    status: "ready",
  });

  useEffect(() => {
    if (safeItems.length === 0 || areCartDetailsCached(safeItems)) return;

    let active = true;
    startTransition(() => {
      void loadMissingCartDetails(safeItems)
        .then(() => {
          if (active) setRequest({ productIdsKey: idsKey, status: "ready" });
        })
        .catch(() => {
          if (active) setRequest({ productIdsKey: idsKey, status: "error" });
        });
    });

    return () => {
      active = false;
    };
  }, [idsKey, safeItems]);

  const lines = useMemo(() => getCachedCartDetailLines(safeItems), [safeItems]);

  if (safeItems.length === 0) return { status: "ready", lines: [] };
  if (areCartDetailsCached(safeItems)) return { status: "ready", lines };
  if (request.productIdsKey === idsKey && request.status === "error") {
    return { status: "error", lines: [] };
  }

  return { status: "loading", lines: [] };
}
