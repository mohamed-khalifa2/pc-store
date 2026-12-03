import { z } from "zod";

const paymobScalarSchema = z.union([z.string(), z.number(), z.boolean()]);

export const paymobTransactionSchema = z
  .object({
    id: paymobScalarSchema,
    amount_cents: paymobScalarSchema,
    created_at: z.string(),
    currency: z.string(),
    error_occured: paymobScalarSchema,
    has_parent_transaction: paymobScalarSchema,
    integration_id: paymobScalarSchema,
    is_3d_secure: paymobScalarSchema,
    is_auth: paymobScalarSchema,
    is_capture: paymobScalarSchema,
    is_refunded: paymobScalarSchema,
    is_standalone_payment: paymobScalarSchema,
    is_voided: paymobScalarSchema,
    order: z.object({ id: paymobScalarSchema }).passthrough(),
    owner: paymobScalarSchema,
    pending: paymobScalarSchema,
    source_data: z
      .object({
        pan: z.string().optional(),
        sub_type: z.string().optional(),
        type: z.string().optional(),
      })
      .passthrough()
      .optional(),
    success: paymobScalarSchema,
  })
  .passthrough();

export type PaymobTransaction = z.infer<typeof paymobTransactionSchema>;

export const paymobCallbackSchema = z
  .object({
    type: z.string().min(1),
    obj: paymobTransactionSchema,
  })
  .passthrough();

export const paymobIntentionResponseSchema = z
  .object({
    client_secret: z.string().min(1),
    intention_order_id: z.number().int(),
    payment_keys: z.array(z.object({ key: z.string().min(1) }).passthrough()).min(1),
  })
  .passthrough();

export type PaymobIntentionResponse = z.infer<typeof paymobIntentionResponseSchema>;

const REDIRECT_FIELDS = [
  "amount_cents",
  "created_at",
  "currency",
  "error_occured",
  "has_parent_transaction",
  "integration_id",
  "is_3d_secure",
  "is_auth",
  "is_capture",
  "is_refunded",
  "is_standalone_payment",
  "is_voided",
  "owner",
  "pending",
  "success",
] as const;

export function transactionFromQuery(params: URLSearchParams): PaymobTransaction | null {
  const id = params.get("id");
  // Paymob sends `order` in the GET response callback and documents
  // `order_id`; accept both so either shape verifies correctly.
  const orderId = params.get("order_id") ?? params.get("order");
  if (!id || !orderId) {
    return null;
  }

  const values: Record<string, string> = { id, created_at: params.get("created_at") ?? "" };
  for (const field of REDIRECT_FIELDS) {
    values[field] = params.get(field) ?? "";
  }

  const parsed = paymobTransactionSchema.safeParse({
    ...values,
    order: { id: orderId },
    source_data: {
      pan: params.get("source_data.pan") ?? "",
      sub_type: params.get("source_data.sub_type") ?? "",
      type: params.get("source_data.type") ?? "",
    },
  });

  return parsed.success ? parsed.data : null;
}
