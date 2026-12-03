import "server-only";

import type { PaymentProviderId, PaymentStatus } from "@/lib/constants";
import { createAdminClient } from "@/lib/supabase/admin";

type SaveOrderPaymentInput = {
  orderId: string;
  provider: PaymentProviderId;
  status: PaymentStatus;
  paymobOrderId?: string | null;
};

export async function saveOrderPayment(input: SaveOrderPaymentInput): Promise<void> {
  const parsedPaymobOrderId = input.paymobOrderId ? Number(input.paymobOrderId) : null;
  const admin = createAdminClient();

  const { error } = await admin
    .from("orders")
    .update({
      payment_provider: input.provider,
      payment_status: input.status,
      paymob_order_id:
        parsedPaymobOrderId !== null && Number.isInteger(parsedPaymobOrderId)
          ? parsedPaymobOrderId
          : null,
    })
    .eq("id", input.orderId);

  if (error) {
    throw new Error(error.message);
  }
}
