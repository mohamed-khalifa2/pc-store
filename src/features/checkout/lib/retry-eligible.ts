import { PAYMENT_PROVIDERS, PAYMENT_STATUS } from "@/lib/constants";

type RetryableOrder = {
  status: string;
  payment_provider: string | null;
  payment_status: string;
};

export function canRetryCardPayment(order: RetryableOrder): boolean {
  return (
    order.status === "pending" &&
    order.payment_provider === PAYMENT_PROVIDERS.paymob &&
    order.payment_status !== PAYMENT_STATUS.paid &&
    order.payment_status !== PAYMENT_STATUS.refunded
  );
}
