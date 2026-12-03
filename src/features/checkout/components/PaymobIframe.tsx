"use client";

import type { SyntheticEvent } from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { LinkButton } from "@/components/ui/LinkButton";
import { PAYMENT_COPY } from "@/features/checkout/config/payment-copy";
import { ROUTES } from "@/lib/constants";

type PaymobIframeProps = {
  url: string;
  orderId: string;
  orderNumber: string;
};

export function PaymobIframe({ url, orderId, orderNumber }: PaymobIframeProps) {
  const router = useRouter();
  const [loaded, setLoaded] = useState(false);

  function handleLoad(event: SyntheticEvent<HTMLIFrameElement>) {
    setLoaded(true);

    try {
      const path = event.currentTarget.contentWindow?.location.pathname;
      if (path?.startsWith(`${ROUTES.orders}/`)) {
        router.replace(path);
      }
    } catch {
      // Cross-origin while Paymob is still handling the payment. Nothing to do.
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={PAYMENT_COPY.iframeTitle}
      aria-busy={!loaded}
      className="bg-black-950/95 fixed inset-0 z-[80] flex flex-col backdrop-blur-xl"
    >
      <div className="border-surface-800 flex items-center justify-between gap-4 border-b px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <p className="text-accent text-[0.65rem] font-black tracking-[0.3em] uppercase">
            {PAYMENT_COPY.iframeEyebrow}
          </p>
          <p className="truncate font-mono text-sm font-bold text-white">{orderNumber}</p>
        </div>
        <LinkButton href={ROUTES.order(orderId)} variant="secondary" size="sm">
          {PAYMENT_COPY.viewOrder}
        </LinkButton>
      </div>
      <iframe
        src={url}
        title={PAYMENT_COPY.iframeTitle}
        onLoad={handleLoad}
        allow="payment"
        className="min-h-0 w-full flex-1 border-0 bg-white"
      />
      <p
        aria-live="polite"
        className="text-surface-400 border-surface-800 border-t px-4 py-3 text-center text-xs"
      >
        {PAYMENT_COPY.iframeHint}
      </p>
    </div>
  );
}
