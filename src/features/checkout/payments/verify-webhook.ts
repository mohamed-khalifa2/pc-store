import "server-only";

import { getEnv } from "@/lib/env";
import { paymobHmacMessage, verifyPaymobHmac } from "@/features/checkout/payments/paymob-hmac";
import type { PaymobTransaction } from "@/features/checkout/payments/paymob-schemas";

export async function verifyPaymobSignature(
  transaction: PaymobTransaction,
  signature: string | null,
): Promise<boolean> {
  return verifyPaymobHmac(
    paymobHmacMessage(transaction),
    signature,
    getEnv().PAYMOB_HMAC_SECRET ?? null,
  );
}
