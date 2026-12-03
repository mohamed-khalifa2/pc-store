import "server-only";

import { PAYMENT_COPY } from "@/features/checkout/config/payment-copy";
import {
  buildPaymobIframeUrl,
  createPaymobIntention,
} from "@/features/checkout/payments/paymob-client";
import { readPaymobConfig } from "@/features/checkout/payments/paymob-config";
import type { PaymentProvider } from "@/features/checkout/payments/types";
import { PAYMENT_PROVIDERS } from "@/lib/constants";

export const paymobProvider: PaymentProvider = {
  id: PAYMENT_PROVIDERS.paymob,
  label: "Card payment",
  description: PAYMENT_COPY.paymobDescription,
  isAvailable: () => readPaymobConfig() !== null,
  pay: async (context) => {
    const config = readPaymobConfig();
    if (!config) {
      throw new Error(PAYMENT_COPY.paymobMissingConfig);
    }

    const intention = await createPaymobIntention(config, context);

    return {
      kind: "redirect",
      url: buildPaymobIframeUrl(config.iframeId, intention.paymentKey),
      providerOrderId: String(intention.orderId),
    };
  },
};
