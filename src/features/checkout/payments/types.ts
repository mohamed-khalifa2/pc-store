import type { PaymentProviderId } from "@/lib/constants";

export type PaymentBilling = {
  fullName: string;
  phone: string;
  governorate: string;
  city: string;
  address: string;
};

export type PaymentContext = {
  orderId: string;
  orderNumber: string;
  totalEgp: number;
  customerEmail: string | null;
  billing: PaymentBilling;
  /**
   * Merchant reference sent to the provider. Defaults to the order id.
   * Retries pass a unique value so a repeated intention is not rejected.
   */
  reference?: string;
};

export type PaymentResult =
  | { kind: "confirmation"; message: string }
  | { kind: "redirect"; url: string; providerOrderId?: string };

export type PaymentProvider = {
  id: PaymentProviderId;
  label: string;
  description: string;
  isAvailable: () => boolean;
  pay: (context: PaymentContext) => Promise<PaymentResult>;
};
