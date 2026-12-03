import { PAYMENT_COPY } from "@/features/checkout/config/payment-copy";
import { PAYMENT_PROVIDERS } from "@/lib/constants";

export type PaymentOption = {
  id: (typeof PAYMENT_PROVIDERS)[keyof typeof PAYMENT_PROVIDERS];
  label: string;
  description: string;
  available: boolean;
};

export const PAYMENT_OPTIONS: readonly PaymentOption[] = [
  {
    id: PAYMENT_PROVIDERS.cod,
    label: "Cash on delivery",
    description: "Pay when your order arrives. No redirect needed.",
    available: true,
  },
  {
    id: PAYMENT_PROVIDERS.paymob,
    label: "Card payment",
    description: PAYMENT_COPY.paymobDescription,
    available: false,
  },
];
