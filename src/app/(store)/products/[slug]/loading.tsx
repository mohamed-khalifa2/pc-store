import { ProductDetailSkeleton } from "@/features/products/components/ProductDetailSkeleton";

export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite" className="min-h-[60vh]">
      <ProductDetailSkeleton />
    </div>
  );
}
