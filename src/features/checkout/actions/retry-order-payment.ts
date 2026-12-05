"use server";

import { z } from "zod";

import { PAYMENT_COPY } from "@/features/checkout/config/payment-copy";
import { SHIPPING_KEYS } from "@/features/checkout/config/shipping-keys";
import { saveOrderPayment } from "@/features/checkout/lib/order-payment";
import { canRetryCardPayment } from "@/features/checkout/lib/retry-eligible";
import { getPaymentProvider } from "@/features/checkout/payments";
import { ORDER_COPY } from "@/features/orders/config/copy";
import { canAccessOrder } from "@/features/orders/lib/order-access";
import { shippingAddressSchema } from "@/features/orders/schemas/order";
import { PAYMENT_PROVIDERS, PAYMENT_STATUS } from "@/lib/constants";
import { createAdminClient } from "@/lib/supabase/admin";

export type RetryPaymentResult = { ok: true; paymentUrl: string } | { ok: false; message: string };

export async function retryOrderPayment(rawOrderId: string): Promise<RetryPaymentResult> {
  const orderId = z.uuid().safeParse(rawOrderId);
  if (!orderId.success) {
    return { ok: false, message: ORDER_COPY.detailNotFound };
  }

  if (!(await canAccessOrder(orderId.data))) {
    return { ok: false, message: ORDER_COPY.detailNotFound };
  }

  const admin = createAdminClient();
  const { data: order, error } = await admin
    .from("orders")
    .select(
      "id, order_number, total_egp, status, payment_provider, payment_status, shipping_address, customer_email",
    )
    .eq("id", orderId.data)
    .maybeSingle();

  if (error || !order) {
    return { ok: false, message: ORDER_COPY.loadError };
  }

  if (!canRetryCardPayment(order)) {
    return { ok: false, message: PAYMENT_COPY.retryUnavailable };
  }

  const provider = getPaymentProvider(PAYMENT_PROVIDERS.paymob);
  if (!provider?.isAvailable()) {
    return { ok: false, message: PAYMENT_COPY.retryUnavailable };
  }

  const address = shippingAddressSchema.safeParse(order.shipping_address);
  if (!address.success) {
    return { ok: false, message: PAYMENT_COPY.retryError };
  }

  let paymentUrl: string;
  let providerOrderId: string | undefined;
  try {
    const payment = await provider.pay({
      orderId: order.id,
      orderNumber: order.order_number,
      totalEgp: order.total_egp,
      customerEmail: order.customer_email,
      reference: `${order.order_number}-${Date.now()}`,
      billing: {
        fullName: address.data[SHIPPING_KEYS.fullName],
        phone: address.data[SHIPPING_KEYS.phone],
        governorate: address.data[SHIPPING_KEYS.governorate],
        city: address.data[SHIPPING_KEYS.city],
        address: address.data[SHIPPING_KEYS.address],
      },
    });

    if (payment.kind !== "redirect") {
      return { ok: false, message: PAYMENT_COPY.retryError };
    }

    paymentUrl = payment.url;
    providerOrderId = payment.providerOrderId;
  } catch {
    return { ok: false, message: PAYMENT_COPY.retryError };
  }

  try {
    await saveOrderPayment({
      orderId: order.id,
      provider: provider.id,
      status: PAYMENT_STATUS.pending,
      paymobOrderId: providerOrderId ?? null,
    });
  } catch {
    return { ok: false, message: PAYMENT_COPY.retryError };
  }

  return { ok: true, paymentUrl };
}
