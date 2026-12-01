import { z } from "zod";

export const QUICK_PRODUCT_FIELDS = {
  name: "name",
  priceEgp: "priceEgp",
  stock: "stock",
  sku: "sku",
} as const;

export type QuickProductField = (typeof QUICK_PRODUCT_FIELDS)[keyof typeof QUICK_PRODUCT_FIELDS];

export const quickProductSchema = z.object({
  [QUICK_PRODUCT_FIELDS.name]: z.string().trim().min(1, "Enter a product name.").max(200),
  [QUICK_PRODUCT_FIELDS.priceEgp]: z
    .number({ error: "Enter a price." })
    .finite()
    .nonnegative("Price cannot be negative."),
  [QUICK_PRODUCT_FIELDS.stock]: z
    .number({ error: "Enter a stock quantity." })
    .int("Stock must be a whole number.")
    .nonnegative("Stock cannot be negative."),
  [QUICK_PRODUCT_FIELDS.sku]: z.string().trim().max(100),
});
