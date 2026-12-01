import { OrderDetailSkeleton } from "@/features/orders/components/OrderDetailSkeleton";

export default function OrdersLoading() {
  return (
    <div aria-busy="true" aria-live="polite" className="min-h-[60vh]">
      <OrderDetailSkeleton />
    </div>
  );
}
