"use client";

import { useFormStatus } from "react-dom";

import { LoadingButton } from "@/components/ui/LoadingButton";
import { CHECKOUT_COPY } from "@/features/checkout/config/copy";

export function CheckoutSubmit({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();

  return (
    <LoadingButton
      type="submit"
      size="lg"
      className="min-h-14 w-full"
      disabled={disabled}
      loading={pending}
      loadingText={CHECKOUT_COPY.placeOrderPending}
    >
      {CHECKOUT_COPY.placeOrderSubmit}
    </LoadingButton>
  );
}
