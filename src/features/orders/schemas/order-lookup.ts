import { z } from "zod";

export const orderLookupSchema = z.object({
  orderNumber: z
    .string()
    .trim()
    .toUpperCase()
    .refine((value) => /^PC-\d{8}-[A-Z0-9]{8}$/.test(value), {
      error: "Enter the order number from your confirmation (for example PC-20261205-1A2B3C4D).",
    }),
  email: z.email({ error: "Enter the email address used at checkout." }).trim().toLowerCase(),
});

export type OrderLookupField = keyof z.infer<typeof orderLookupSchema>;
export type OrderLookupFieldErrors = Partial<Record<OrderLookupField, string[]>>;

export const ORDER_LOOKUP_FIELDS = {
  orderNumber: "orderNumber",
  email: "email",
} as const;
