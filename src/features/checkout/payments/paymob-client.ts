import "server-only";

import { PAYMENT_COPY } from "@/features/checkout/config/payment-copy";
import type { PaymobConfig } from "@/features/checkout/payments/paymob-config";
import { paymobIntentionResponseSchema } from "@/features/checkout/payments/paymob-schemas";
import type { PaymentContext } from "@/features/checkout/payments/types";
import { PAYMOB } from "@/lib/constants";
import { getSiteUrl } from "@/lib/env";

export type PaymobIntention = {
  paymentKey: string;
  orderId: number;
};

const PIASTERS_PER_POUND = 100;

function splitName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  return {
    firstName: (parts[0] ?? "NA").slice(0, 50),
    lastName: (parts.slice(1).join(" ") || "NA").slice(0, 50),
  };
}

function siteUrl(): string {
  return getSiteUrl().replace(/\/+$/, "");
}

export async function createPaymobIntention(
  config: PaymobConfig,
  context: PaymentContext,
): Promise<PaymobIntention> {
  const amount = Math.round(context.totalEgp * PIASTERS_PER_POUND);
  const { firstName, lastName } = splitName(context.billing.fullName);

  const response = await fetch(`${PAYMOB.baseUrl}${PAYMOB.intentionPath}`, {
    method: "POST",
    headers: {
      Authorization: `Token ${config.secretKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount,
      currency: PAYMOB.currency,
      payment_methods: [config.integrationId],
      items: [
        {
          name: `PHANTOM ${context.orderNumber}`.slice(0, 50),
          amount,
          quantity: 1,
        },
      ],
      billing_data: {
        first_name: firstName,
        last_name: lastName,
        email: context.customerEmail ?? "customer@phantom.local",
        phone_number: context.billing.phone,
        street: context.billing.address.slice(0, 100),
        building: "NA",
        floor: "NA",
        apartment: "NA",
        city: context.billing.city,
        state: context.billing.governorate,
        country: "EG",
        postal_code: "NA",
        shipping_method: "NA",
      },
      special_reference: context.reference ?? context.orderId,
      expiration: 3600,
      notification_url: `${siteUrl()}${PAYMOB.webhookPath}`,
      redirection_url: `${siteUrl()}${PAYMOB.responsePath}`,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(PAYMOB.requestTimeoutMs),
  });

  if (!response.ok) {
    throw new Error(PAYMENT_COPY.paymobRequestFailed);
  }

  const parsed = paymobIntentionResponseSchema.safeParse(await response.json());
  if (!parsed.success) {
    throw new Error(PAYMENT_COPY.paymobRequestFailed);
  }

  return {
    paymentKey: parsed.data.payment_keys[0].key,
    orderId: parsed.data.intention_order_id,
  };
}

export function buildPaymobIframeUrl(iframeId: string, paymentKey: string): string {
  const encodedIframe = encodeURIComponent(iframeId);
  const encodedToken = encodeURIComponent(paymentKey);
  return `${PAYMOB.baseUrl}${PAYMOB.iframePath}/${encodedIframe}?payment_token=${encodedToken}`;
}
