import "server-only";

import { revalidateTag } from "next/cache";

import type { PaymobTransaction } from "@/features/checkout/payments/paymob-schemas";
import { CACHE_TAGS, PAYMENT_STATUS, type PaymentStatus } from "@/lib/constants";
import { getEnv } from "@/lib/env";
import { createAdminClient } from "@/lib/supabase/admin";

export type ReconcileStatus = "paid" | "failed" | "refunded" | "ignored" | "not_found" | "mismatch";

export type ReconcileResult = {
  status: ReconcileStatus;
  orderId?: string;
};

function isTrue(value: string | number | boolean | undefined): boolean {
  return value === true || value === "true";
}

function toInteger(value: string | number | boolean | undefined): number | null {
  const parsed = Number(value);
  return Number.isInteger(parsed) ? parsed : null;
}

type ReconcilePaymentStatus = Extract<PaymentStatus, "paid" | "failed" | "refunded">;

function paymentStatusFrom(transaction: PaymobTransaction): ReconcilePaymentStatus {
  if (isTrue(transaction.is_refunded)) {
    return PAYMENT_STATUS.refunded;
  }

  const success =
    isTrue(transaction.success) &&
    !isTrue(transaction.is_voided) &&
    !isTrue(transaction.error_occured);

  return success ? PAYMENT_STATUS.paid : PAYMENT_STATUS.failed;
}

export async function reconcilePaymobTransaction(
  transaction: PaymobTransaction,
): Promise<ReconcileResult> {
  const paymobOrderId = toInteger(transaction.order.id);
  if (paymobOrderId === null) {
    return { status: "mismatch" };
  }

  const integrationId = Number(getEnv().PAYMOB_INTEGRATION_ID);
  if (
    !Number.isInteger(integrationId) ||
    integrationId <= 0 ||
    toInteger(transaction.integration_id) !== integrationId
  ) {
    return { status: "mismatch" };
  }

  const admin = createAdminClient();
  const { data: order, error } = await admin
    .from("orders")
    .select("id,status,total_egp,currency,payment_status")
    .eq("paymob_order_id", paymobOrderId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }
  if (!order) {
    return { status: "not_found" };
  }

  const amountCents = toInteger(transaction.amount_cents);
  if (
    amountCents === null ||
    amountCents !== Math.round(order.total_egp * 100) ||
    transaction.currency !== order.currency
  ) {
    return { status: "mismatch", orderId: order.id };
  }

  if (isTrue(transaction.pending)) {
    return { status: "ignored", orderId: order.id };
  }

  const paymentStatus = paymentStatusFrom(transaction);
  const transactionId = toInteger(transaction.id);
  const update = {
    payment_status: paymentStatus,
    paymob_transaction_id: transactionId,
    ...(paymentStatus === PAYMENT_STATUS.paid
      ? {
          status: order.status === "pending" ? "paid" : order.status,
          paid_at: new Date().toISOString(),
        }
      : {}),
  };

  let mutation = admin.from("orders").update(update).eq("id", order.id);
  if (paymentStatus === PAYMENT_STATUS.refunded) {
    mutation = mutation.neq("payment_status", PAYMENT_STATUS.refunded);
  } else {
    mutation = mutation
      .neq("payment_status", PAYMENT_STATUS.paid)
      .neq("payment_status", PAYMENT_STATUS.refunded);
  }

  const { error: updateError } = await mutation;
  if (updateError) {
    throw new Error(updateError.message);
  }

  revalidateTag(CACHE_TAGS.orders, "max");

  return { status: paymentStatus, orderId: order.id };
}
