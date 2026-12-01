import { CheckoutSkeleton } from "@/features/checkout/components/CheckoutSkeleton";

export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite" className="min-h-[60vh]">
      <CheckoutSkeleton />
    </div>
  );
}
