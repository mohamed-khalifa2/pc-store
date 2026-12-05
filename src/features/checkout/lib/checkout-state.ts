import type { CheckoutFieldErrors, CheckoutFieldName } from "@/features/checkout/lib/field-errors";

export type CheckoutValues = Partial<Record<CheckoutFieldName, string>>;

export type CheckoutState = {
  ok: boolean;
  message: string | null;
  fieldErrors: CheckoutFieldErrors;
  values?: CheckoutValues;
  orderId?: string;
  orderNumber?: string;
  paymentUrl?: string;
};

export const initialCheckoutState: CheckoutState = {
  ok: false,
  message: null,
  fieldErrors: {},
};
