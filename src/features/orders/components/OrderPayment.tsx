import { Badge } from "@/components/ui/Badge";
import { RetryPayment } from "@/features/checkout/components/RetryPayment";
import { ORDER_COPY } from "@/features/orders/config/copy";
import {
  PAYMENT_PROVIDER_LABELS,
  PAYMENT_STATUS_LABELS,
  PAYMENT_PROVIDERS,
  type PaymentStatus,
} from "@/lib/constants";

type OrderPaymentProps = {
  provider: string | null;
  status: PaymentStatus;
  retry?: {
    orderId: string;
    orderNumber: string;
  } | null;
};

function providerLabel(provider: string | null): string {
  if (provider === PAYMENT_PROVIDERS.cod || provider === PAYMENT_PROVIDERS.paymob) {
    return PAYMENT_PROVIDER_LABELS[provider];
  }

  return ORDER_COPY.paymentUnknown;
}

export function OrderPayment({ provider, status, retry = null }: OrderPaymentProps) {
  return (
    <div className="border-surface-800 bg-surface-900/60 rounded-card border p-6 sm:p-8">
      <h2 className="text-lg font-black text-white">{ORDER_COPY.paymentTitle}</h2>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <p className="text-surface-200 text-sm font-bold">{providerLabel(provider)}</p>
        <Badge tone={status === "paid" ? "accent" : "neutral"}>
          {PAYMENT_STATUS_LABELS[status]}
        </Badge>
      </div>
      {retry ? <RetryPayment orderId={retry.orderId} orderNumber={retry.orderNumber} /> : null}
    </div>
  );
}
