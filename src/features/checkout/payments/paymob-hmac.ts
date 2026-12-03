import type { PaymobTransaction } from "@/features/checkout/payments/paymob-schemas";

function serialize(value: string | number | boolean | undefined): string {
  if (value === undefined || value === null) {
    return "";
  }

  return String(value);
}

export function paymobHmacMessage(transaction: PaymobTransaction): string {
  return [
    transaction.amount_cents,
    transaction.created_at,
    transaction.currency,
    transaction.error_occured,
    transaction.has_parent_transaction,
    transaction.id,
    transaction.integration_id,
    transaction.is_3d_secure,
    transaction.is_auth,
    transaction.is_capture,
    transaction.is_refunded,
    transaction.is_standalone_payment,
    transaction.is_voided,
    transaction.order.id,
    transaction.owner,
    transaction.pending,
    transaction.source_data?.pan,
    transaction.source_data?.sub_type,
    transaction.source_data?.type,
    transaction.success,
  ]
    .map(serialize)
    .join("");
}

function decodeHex(value: string): Uint8Array | null {
  const hex = value.trim();
  if (hex.length === 0 || hex.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(hex)) {
    return null;
  }

  const bytes = new Uint8Array(hex.length / 2);
  for (let index = 0; index < bytes.length; index += 1) {
    bytes[index] = Number.parseInt(hex.slice(index * 2, index * 2 + 2), 16);
  }
  return bytes;
}

function constantTimeEqual(left: Uint8Array, right: Uint8Array): boolean {
  const length = Math.max(left.length, right.length);
  let difference = left.length ^ right.length;

  for (let index = 0; index < length; index += 1) {
    difference |= (left[index] ?? 0) ^ (right[index] ?? 0);
  }

  return difference === 0;
}

export async function verifyPaymobHmac(
  message: string,
  signature: string | null,
  secret: string | null,
): Promise<boolean> {
  if (!signature || !secret) {
    return false;
  }

  const provided = decodeHex(signature);
  if (!provided) {
    return false;
  }

  const encoder = new TextEncoder();
  const key = await globalThis.crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-512" },
    false,
    ["sign"],
  );
  const expected = new Uint8Array(
    await globalThis.crypto.subtle.sign("HMAC", key, encoder.encode(message)),
  );

  return constantTimeEqual(expected, provided);
}
