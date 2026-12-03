"use client";

import { useState, useTransition } from "react";

import { LoadingButton } from "@/components/ui/LoadingButton";
import { retryOrderPayment } from "@/features/checkout/actions/retry-order-payment";
import { PaymobIframe } from "@/features/checkout/components/PaymobIframe";
import { PAYMENT_COPY } from "@/features/checkout/config/payment-copy";

type RetryPaymentProps = {
  orderId: string;
  orderNumber: string;
};

export function RetryPayment({ orderId, orderNumber }: RetryPaymentProps) {
  const [pending, startTransition] = useTransition();
  const [paymentUrl, setPaymentUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleRetry() {
    setError(null);
    startTransition(async () => {
      const result = await retryOrderPayment(orderId);
      if (result.ok) {
        setPaymentUrl(result.paymentUrl);
        return;
      }
      setError(result.message);
    });
  }

  return (
    <div className="mt-5 space-y-3">
      <LoadingButton
        type="button"
        size="sm"
        loading={pending}
        loadingText={PAYMENT_COPY.retryPending}
        onClick={handleRetry}
      >
        {PAYMENT_COPY.retryAction}
      </LoadingButton>
      <p className="text-surface-400 text-xs">{PAYMENT_COPY.retryHint}</p>
      {error ? (
        <p role="alert" className="text-danger text-sm font-semibold">
          {error}
        </p>
      ) : null}
      {paymentUrl ? (
        <PaymobIframe url={paymentUrl} orderId={orderId} orderNumber={orderNumber} />
      ) : null}
    </div>
  );
}
